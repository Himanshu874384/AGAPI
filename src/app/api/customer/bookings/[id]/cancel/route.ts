import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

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
  const reason = typeof body.reason === "string" && body.reason.trim()
    ? body.reason.trim().slice(0, 500)
    : "Cancelled by customer";

  const admin = createSupabaseAdminClient();
  const { data: customer } = await admin
    .from("customer_profiles")
    .select("id")
    .eq("user_id", user.id)
    .single();
  if (!customer) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const { data: booking } = await admin
    .from("bookings")
    .select("id, status, reference_id")
    .eq("id", id)
    .eq("customer_id", customer.id)
    .maybeSingle();

  if (!booking) {
    return NextResponse.json({ error: "Booking not found." }, { status: 404 });
  }

  if (["completed", "cancelled", "rejected"].includes(booking.status)) {
    return NextResponse.json(
      { error: "This booking can no longer be cancelled." },
      { status: 400 }
    );
  }

  await admin
    .from("bookings")
    .update({ status: "cancelled", cancellation_reason: reason })
    .eq("id", booking.id);

  await admin.from("booking_status_history").insert({
    booking_id: booking.id,
    from_status: booking.status,
    to_status: "cancelled",
    changed_by: user.id,
    note: reason,
  });

  return NextResponse.json({ ok: true });
}
