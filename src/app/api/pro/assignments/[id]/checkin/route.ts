import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { z } from "zod";

const checkInOutSchema = z.object({
  action: z.enum(["check_in", "check_out"]),
  note: z.string().trim().max(500).optional(),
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
  const parsed = checkInOutSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid action." }, { status: 400 });
  }

  const admin = createSupabaseAdminClient();
  const { data: pro } = await admin
    .from("care_professionals")
    .select("id, verification_status")
    .eq("user_id", user.id)
    .maybeSingle();

  if (!pro || pro.verification_status !== "approved") {
    return NextResponse.json({ error: "Forbidden." }, { status: 403 });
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

  const nowIso = new Date().toISOString();

  if (parsed.data.action === "check_in") {
    const { data: existing } = await admin
      .from("check_in_check_out")
      .select("id")
      .eq("assignment_id", assignment.id)
      .maybeSingle();

    if (existing) {
      return NextResponse.json(
        { error: "Already checked in for this visit." },
        { status: 409 }
      );
    }

    await Promise.all([
      admin.from("check_in_check_out").insert({
        booking_id: assignment.booking_id,
        assignment_id: assignment.id,
        professional_id: pro.id,
        checked_in_at: nowIso,
        check_in_note: parsed.data.note || null,
      }),
      admin
        .from("booking_assignments")
        .update({ status: "accepted", responded_at: nowIso })
        .eq("id", assignment.id),
      admin
        .from("bookings")
        .update({ status: "in_progress" })
        .eq("id", assignment.booking_id),
      admin.from("booking_status_history").insert({
        booking_id: assignment.booking_id,
        from_status: "assigned",
        to_status: "in_progress",
        changed_by: user.id,
        note: "Care professional checked in at service location.",
      }),
    ]);

    return NextResponse.json({ ok: true, checkedInAt: nowIso });
  }

  // check_out
  const { data: logRow } = await admin
    .from("check_in_check_out")
    .select("id, checked_in_at, checked_out_at")
    .eq("assignment_id", assignment.id)
    .maybeSingle();

  if (!logRow || !logRow.checked_in_at) {
    return NextResponse.json(
      { error: "You must check in before checking out." },
      { status: 400 }
    );
  }
  if (logRow.checked_out_at) {
    return NextResponse.json(
      { error: "Already checked out for this visit." },
      { status: 409 }
    );
  }

  const durationMinutes = Math.max(
    1,
    Math.round(
      (new Date(nowIso).getTime() - new Date(logRow.checked_in_at).getTime()) /
        60000
    )
  );

  await Promise.all([
    admin
      .from("check_in_check_out")
      .update({
        checked_out_at: nowIso,
        check_out_note: parsed.data.note || null,
        duration_minutes_actual: durationMinutes,
      })
      .eq("id", logRow.id),
    admin
      .from("booking_assignments")
      .update({ status: "completed" })
      .eq("id", assignment.id),
    admin
      .from("bookings")
      .update({ status: "completed" })
      .eq("id", assignment.booking_id),
    admin.from("booking_status_history").insert({
      booking_id: assignment.booking_id,
      from_status: "in_progress",
      to_status: "completed",
      changed_by: user.id,
      note: `Care professional checked out (${durationMinutes} mins logged).`,
    }),
  ]);

  return NextResponse.json({
    ok: true,
    checkedOutAt: nowIso,
    durationMinutes,
  });
}
