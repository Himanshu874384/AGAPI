import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { z } from "zod";

const complaintSchema = z.object({
  bookingId: z.string().uuid().optional().or(z.literal("")),
  category: z.string().trim().min(2).max(80),
  severity: z.enum(["low", "medium", "high", "urgent"]).default("medium"),
  description: z.string().trim().min(10).max(2000),
});

export async function POST(request: Request) {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await request.json().catch(() => ({}));
  const parsed = complaintSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid complaint details." },
      { status: 400 }
    );
  }

  const admin = createSupabaseAdminClient();
  const { data: customer } = await admin
    .from("customer_profiles")
    .select("id")
    .eq("user_id", user.id)
    .single();
  if (!customer) return NextResponse.json({ error: "Not found" }, { status: 404 });

  if (parsed.data.bookingId) {
    const { data: ownsBooking } = await admin
      .from("bookings")
      .select("id")
      .eq("id", parsed.data.bookingId)
      .eq("customer_id", customer.id)
      .maybeSingle();
    if (!ownsBooking) {
      return NextResponse.json({ error: "Forbidden booking reference." }, { status: 403 });
    }
  }

  const { data: complaint, error } = await admin
    .from("complaints")
    .insert({
      customer_id: customer.id,
      booking_id: parsed.data.bookingId || null,
      category: parsed.data.category,
      severity: parsed.data.severity,
      description: parsed.data.description,
      status: "open",
    })
    .select("id")
    .single();

  if (error) {
    return NextResponse.json({ error: "Unable to submit complaint." }, { status: 500 });
  }

  return NextResponse.json({ ok: true, id: complaint.id }, { status: 201 });
}
