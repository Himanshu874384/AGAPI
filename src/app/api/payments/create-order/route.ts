import { NextResponse } from "next/server";
import { z } from "zod";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { createRazorpayClient, getRazorpayConfig } from "@/lib/payments/razorpay";

const createOrderSchema = z.object({
  bookingId: z.string().uuid(),
});

export async function POST(request: Request) {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const config = getRazorpayConfig();
  if (!config.isConfigured) {
    return NextResponse.json(
      {
        error:
          "Razorpay credentials are not configured yet. Configure NEXT_PUBLIC_RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET to enable UPI/Card checkout.",
      },
      { status: 503 }
    );
  }

  const body = await request.json().catch(() => ({}));
  const parsed = createOrderSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid booking ID." }, { status: 400 });
  }

  const admin = createSupabaseAdminClient();
  const { data: customer } = await admin
    .from("customer_profiles")
    .select("id")
    .eq("user_id", user.id)
    .single();
  if (!customer) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const { data: booking } = await admin
    .from("bookings")
    .select("id, reference_id, status, payment_status, quoted_amount_paise")
    .eq("id", parsed.data.bookingId)
    .eq("customer_id", customer.id)
    .maybeSingle();

  if (!booking) {
    return NextResponse.json({ error: "Booking not found." }, { status: 404 });
  }
  if (booking.payment_status === "paid") {
    return NextResponse.json({ error: "Booking is already paid." }, { status: 409 });
  }
  if (!["confirmed", "assigned", "in_progress", "completed"].includes(booking.status)) {
    return NextResponse.json(
      { error: "Payments open once our Kanpur coordinator confirms the booking." },
      { status: 400 }
    );
  }

  const receiptNumber = `RCP-${booking.reference_id}-${Date.now().toString().slice(-4)}`;
  const razorpay = createRazorpayClient();

  const order = await razorpay.orders.create({
    amount: booking.quoted_amount_paise,
    currency: "INR",
    receipt: receiptNumber,
    notes: {
      booking_id: booking.id,
      reference_id: booking.reference_id,
    },
  });

  await admin.from("payments").insert({
    booking_id: booking.id,
    customer_id: customer.id,
    gateway: "razorpay",
    razorpay_order_id: order.id,
    amount_paise: booking.quoted_amount_paise,
    currency: "INR",
    status: "created",
    is_test_mode: config.isTestMode,
    receipt_number: receiptNumber,
  });

  return NextResponse.json({
    orderId: order.id,
    amountPaise: booking.quoted_amount_paise,
    currency: "INR",
    keyId: config.keyId,
    isTestMode: config.isTestMode,
    receiptNumber,
    referenceId: booking.reference_id,
  });
}
