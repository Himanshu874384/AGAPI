import { NextResponse } from "next/server";
import { z } from "zod";
import { requireAdminApi, writeAuditLog } from "@/lib/auth/admin-guard";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

const bookingActionSchema = z.discriminatedUnion("action", [
  z.object({
    action: z.literal("update_status"),
    status: z.enum(["under_review", "confirmed", "rejected", "cancelled", "completed"]),
    note: z.string().trim().max(500).optional(),
  }),
  z.object({
    action: z.literal("assign_professional"),
    professionalId: z.string().uuid(),
    note: z.string().trim().max(500).optional(),
  }),
]);

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const guard = await requireAdminApi();
  if (!guard.ok) return guard.response;

  const { id } = await context.params;
  const body = await request.json().catch(() => ({}));
  const parsed = bookingActionSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid booking action." },
      { status: 400 }
    );
  }

  const admin = createSupabaseAdminClient();
  const { data: booking } = await admin
    .from("bookings")
    .select("id, reference_id, status, customer_profiles!inner(user_id)")
    .eq("id", id)
    .maybeSingle();

  if (!booking) {
    return NextResponse.json({ error: "Booking not found." }, { status: 404 });
  }

  const custObj = Array.isArray(booking.customer_profiles)
    ? booking.customer_profiles[0]
    : booking.customer_profiles;

  if (parsed.data.action === "update_status") {
    await Promise.all([
      admin
        .from("bookings")
        .update({ status: parsed.data.status })
        .eq("id", booking.id),
      admin.from("booking_status_history").insert({
        booking_id: booking.id,
        from_status: booking.status,
        to_status: parsed.data.status,
        changed_by: guard.ctx.userId,
        note: parsed.data.note || `Updated by admin to ${parsed.data.status}.`,
      }),
    ]);

    if (custObj?.user_id) {
      await admin.from("notifications").insert({
        user_id: custObj.user_id,
        channel: "in_app",
        event_type: "booking_status_changed",
        title: `Booking ${booking.reference_id}: ${parsed.data.status.replace("_", " ")}`,
        body: parsed.data.note || `Your booking status is now ${parsed.data.status.replace("_", " ")}.`,
        metadata: { booking_id: booking.id },
        delivery_status: "sent",
      });
    }

    await writeAuditLog({
      ctx: guard.ctx,
      action: `booking.status.${parsed.data.status}`,
      targetTable: "bookings",
      targetId: booking.id,
      metadata: { from: booking.status, to: parsed.data.status },
    });

    return NextResponse.json({ ok: true });
  }

  // assign_professional — enforce professional is admin-approved!
  const { data: pro } = await admin
    .from("care_professionals")
    .select("id, user_id, verification_status")
    .eq("id", parsed.data.professionalId)
    .maybeSingle();

  if (!pro || pro.verification_status !== "approved") {
    return NextResponse.json(
      { error: "Only admin-approved care professionals can be assigned." },
      { status: 400 }
    );
  }

  // Mark previous active assignments as reassigned
  await admin
    .from("booking_assignments")
    .update({ status: "reassigned" })
    .eq("booking_id", booking.id)
    .in("status", ["assigned", "accepted"]);

  await Promise.all([
    admin.from("booking_assignments").insert({
      booking_id: booking.id,
      professional_id: pro.id,
      assigned_by: guard.ctx.adminId,
      status: "assigned",
      notes: parsed.data.note || null,
    }),
    admin
      .from("bookings")
      .update({ status: "assigned" })
      .eq("id", booking.id),
    admin.from("booking_status_history").insert({
      booking_id: booking.id,
      from_status: booking.status,
      to_status: "assigned",
      changed_by: guard.ctx.userId,
      note: "Verified care professional assigned by Kanpur coordinator.",
    }),
    admin.from("notifications").insert({
      user_id: pro.user_id,
      channel: "in_app",
      event_type: "booking_assigned",
      title: `New Assignment (${booking.reference_id})`,
      body: "You have been assigned a new visit in Kanpur. Please review and respond in your portal.",
      metadata: { booking_id: booking.id },
      delivery_status: "sent",
    }),
  ]);

  if (custObj?.user_id) {
    await admin.from("notifications").insert({
      user_id: custObj.user_id,
      channel: "in_app",
      event_type: "professional_assigned",
      title: `Care Professional Assigned (${booking.reference_id})`,
      body: "An AGAPI-verified care professional has been assigned to your booking.",
      metadata: { booking_id: booking.id },
      delivery_status: "sent",
    });
  }

  await writeAuditLog({
    ctx: guard.ctx,
    action: "booking.assigned",
    targetTable: "bookings",
    targetId: booking.id,
    metadata: { professional_id: pro.id },
  });

  return NextResponse.json({ ok: true });
}
