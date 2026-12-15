import { NextResponse } from "next/server";
import { z } from "zod";
import { requireAdminApi, writeAuditLog } from "@/lib/auth/admin-guard";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { createRazorpayClient, getRazorpayConfig } from "@/lib/payments/razorpay";

const refundSchema = z.object({
  paymentId: z.string().uuid(),
  amountPaise: z.coerce.number().int().positive(),
  reason: z.string().trim().min(5).max(500),
});

export async function POST(request: Request) {
  const guard = await requireAdminApi();
  if (!guard.ok) return guard.response;

  const body = await request.json().catch(() => ({}));
  const parsed = refundSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid refund details." }, { status: 400 });
  }

  const admin = createSupabaseAdminClient();
  const { data: payment } = await admin
    .from("payments")
    .select("id, booking_id, razorpay_payment_id, amount_paise, status")
    .eq("id", parsed.data.paymentId)
    .maybeSingle();

  if (!payment || payment.status !== "captured") {
    return NextResponse.json(
      { error: "Only captured payments can be refunded." },
      { status: 400 }
    );
  }
  if (parsed.data.amountPaise > payment.amount_paise) {
    return NextResponse.json(
      { error: "Refund amount cannot exceed captured amount." },
      { status: 400 }
    );
  }

  const config = getRazorpayConfig();
  if (!config.isConfigured || !payment.razorpay_payment_id) {
    return NextResponse.json(
      {
        error:
          "Razorpay gateway refund cannot be dispatched without configured Razorpay credentials.",
      },
      { status: 503 }
    );
  }

  const razorpay = createRazorpayClient();
  const rzRefund = await razorpay.payments.refund(payment.razorpay_payment_id, {
    amount: parsed.data.amountPaise,
    notes: { reason: parsed.data.reason },
  });

  const isFullRefund = parsed.data.amountPaise === payment.amount_paise;

  const { data: refundRow } = await admin
    .from("refunds")
    .insert({
      payment_id: payment.id,
      booking_id: payment.booking_id,
      razorpay_refund_id: rzRefund.id,
      amount_paise: parsed.data.amountPaise,
      reason: parsed.data.reason,
      status: "processed",
      processed_by: guard.ctx.adminId,
      processed_at: new Date().toISOString(),
    })
    .select("id")
    .single();

  await admin
    .from("bookings")
    .update({
      payment_status: isFullRefund ? "refunded" : "partially_refunded",
    })
    .eq("id", payment.booking_id);

  if (isFullRefund) {
    await admin
      .from("payments")
      .update({ status: "refunded" })
      .eq("id", payment.id);
  }

  await writeAuditLog({
    ctx: guard.ctx,
    action: "refund.processed",
    targetTable: "refunds",
    targetId: refundRow?.id ?? payment.id,
    metadata: { amount_paise: parsed.data.amountPaise, rz_refund_id: rzRefund.id },
  });

  return NextResponse.json({ ok: true, razorpayRefundId: rzRefund.id });
}
