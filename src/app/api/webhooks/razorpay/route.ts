import { NextResponse } from "next/server";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { verifyRazorpayWebhookSignature } from "@/lib/payments/razorpay";

export async function POST(request: Request) {
  const rawBody = await request.text();
  const signature = request.headers.get("x-razorpay-signature") ?? "";

  if (!verifyRazorpayWebhookSignature(rawBody, signature)) {
    return NextResponse.json({ error: "Invalid webhook signature" }, { status: 400 });
  }

  try {
    const event = JSON.parse(rawBody) as {
      event?: string;
      payload?: {
        payment?: { entity?: { id: string; order_id: string; method?: string } };
      };
    };

    if (event.event === "payment.captured" && event.payload?.payment?.entity) {
      const entity = event.payload.payment.entity;
      const admin = createSupabaseAdminClient();
      const { data: payment } = await admin
        .from("payments")
        .select("id, booking_id")
        .eq("razorpay_order_id", entity.order_id)
        .maybeSingle();

      if (payment) {
        await Promise.all([
          admin
            .from("payments")
            .update({
              razorpay_payment_id: entity.id,
              payment_method: entity.method || "razorpay",
              status: "captured",
              paid_at: new Date().toISOString(),
            })
            .eq("id", payment.id),
          admin
            .from("bookings")
            .update({ payment_status: "paid" })
            .eq("id", payment.booking_id),
        ]);
      }
    }

    return NextResponse.json({ received: true });
  } catch {
    return NextResponse.json({ error: "Malformed webhook" }, { status: 400 });
  }
}
