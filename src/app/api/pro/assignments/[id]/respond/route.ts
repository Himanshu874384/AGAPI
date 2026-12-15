import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { z } from "zod";

const respondSchema = z.object({
  decision: z.enum(["accepted", "declined"]),
  notes: z.string().trim().max(500).optional(),
});

export async function POST(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await request.json().catch(() => ({}));
  const parsed = respondSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid decision." }, { status: 400 });
  }

  const admin = createSupabaseAdminClient();
  const { data: pro } = await admin
    .from("care_professionals")
    .select("id, verification_status")
    .eq("user_id", user.id)
    .maybeSingle();

  if (!pro || pro.verification_status !== "approved") {
    return NextResponse.json(
      { error: "Only admin-approved care professionals can respond to assignments." },
      { status: 403 }
    );
  }

  const { data: assignment } = await admin
    .from("booking_assignments")
    .select("id, booking_id, status")
    .eq("id", id)
    .eq("professional_id", pro.id)
    .maybeSingle();

  if (!assignment) {
    return NextResponse.json({ error: "Assignment not found." }, { status: 404 });
  }

  await admin
    .from("booking_assignments")
    .update({
      status: parsed.data.decision,
      responded_at: new Date().toISOString(),
      notes: parsed.data.notes || null,
    })
    .eq("id", assignment.id);

  await admin.from("booking_status_history").insert({
    booking_id: assignment.booking_id,
    from_status: "assigned",
    to_status: parsed.data.decision === "accepted" ? "assigned" : "confirmed",
    changed_by: user.id,
    note:
      parsed.data.decision === "accepted"
        ? "Care professional accepted the assignment."
        : `Care professional declined assignment${parsed.data.notes ? `: ${parsed.data.notes}` : "."}`,
  });

  if (parsed.data.decision === "declined") {
    await admin
      .from("bookings")
      .update({ status: "confirmed" })
      .eq("id", assignment.booking_id);
  }

  return NextResponse.json({ ok: true });
}
