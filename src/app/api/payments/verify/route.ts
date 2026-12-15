import { NextResponse } from "next/server";
import { z } from "zod";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { verifyRazorpayPaymentSignature } from "@/lib/payments/razorpay";
import { dispatchNotification } from "@/lib/notifications/dispatch";

const verifySchema = z.object({
  razorpay_order_id: z.string().min(5),
  razorpay_payment_id: z.string().min(5),
  razorpay_signature: z.string().min(10),
  method: z.string().optional(),
});

export async function POST(request: Request) {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await request.json().catch(() => ({}));
  const parsed = verifySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid payment signature payload." }, { status: 400 });
  }

  const isValid = verifyRazorpayPaymentSignature(
    parsed.data.razorpay_order_id,
    parsed.data.razorpay_payment_id,
    parsed.data.razorpay_signature
  );

  if (!isValid) {
    return NextResponse.json(
      { error: "Payment signature verification failed." },
      { status: 400 }
    );
  }

  const admin = createSupabaseAdminClient();
  const { data: payment } = await admin
    .from("payments")
    .select("id, booking_id, receipt_number, bookings(reference_id)")
    .eq("razorpay_order_id", parsed.data.razorpay_order_id)
    .maybeSingle();

  if (!payment) {
    return NextResponse.json({ error: "Payment order not found." }, { status: 404 });
  }

  const nowIso = new Date().toISOString();
  await Promise.all([
    admin
      .from("payments")
      .update({
        razorpay_payment_id: parsed.data.razorpay_payment_id,
        payment_method: parsed.data.method || "razorpay",
        status: "captured",
        paid_at: nowIso,
      })
      .eq("id", payment.id),
    admin
      .from("bookings")
      .update({ payment_status: "paid" })
      .eq("id", payment.booking_id),
  ]);

  const bk = Array.isArray(payment.bookings)
    ? payment.bookings[0]
    : payment.bookings;

  await dispatchNotification({
    userId: user.id,
    email: user.email,
    eventType: "payment_captured",
    title: `Payment Receipt ${payment.receipt_number}`,
    body: `Payment for booking ${bk?.reference_id ?? ""} has been verified.`,
    metadata: { booking_id: payment.booking_id, payment_id: payment.id },
  });

  return NextResponse.json({ ok: true });
}
