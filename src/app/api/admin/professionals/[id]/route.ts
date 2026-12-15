import { NextResponse } from "next/server";
import { z } from "zod";
import { requireAdminApi, writeAuditLog } from "@/lib/auth/admin-guard";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

const proReviewSchema = z.discriminatedUnion("action", [
  z.object({
    action: z.literal("review_professional"),
    verificationStatus: z.enum([
      "under_verification",
      "approved",
      "rejected",
      "suspended",
    ]),
    rejectionReason: z.string().trim().max(500).optional(),
  }),
  z.object({
    action: z.literal("review_document"),
    documentId: z.string().uuid(),
    verificationStatus: z.enum(["verified", "rejected"]),
    rejectionReason: z.string().trim().max(500).optional(),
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
  const parsed = proReviewSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid verification action." }, { status: 400 });
  }

  const admin = createSupabaseAdminClient();
  const { data: pro } = await admin
    .from("care_professionals")
    .select("id, user_id, verification_status")
    .eq("id", id)
    .maybeSingle();

  if (!pro) {
    return NextResponse.json({ error: "Professional not found." }, { status: 404 });
  }

  if (parsed.data.action === "review_document") {
    await admin
      .from("professional_documents")
      .update({
        verification_status: parsed.data.verificationStatus,
        rejection_reason: parsed.data.rejectionReason || null,
        reviewed_by: guard.ctx.adminId,
        reviewed_at: new Date().toISOString(),
      })
      .eq("id", parsed.data.documentId)
      .eq("professional_id", pro.id);

    await writeAuditLog({
      ctx: guard.ctx,
      action: `professional_document.${parsed.data.verificationStatus}`,
      targetTable: "professional_documents",
      targetId: parsed.data.documentId,
      metadata: { professional_id: pro.id },
    });

    return NextResponse.json({ ok: true });
  }

  const isApproved = parsed.data.verificationStatus === "approved";
  await admin
    .from("care_professionals")
    .update({
      verification_status: parsed.data.verificationStatus,
      rejection_reason: parsed.data.rejectionReason || null,
      verified_by: isApproved ? guard.ctx.adminId : null,
      verified_at: isApproved ? new Date().toISOString() : null,
      is_available: isApproved,
    })
    .eq("id", pro.id);

  await admin.from("notifications").insert({
    user_id: pro.user_id,
    channel: "in_app",
    event_type: "pro_verification_updated",
    title: `Application Status: ${parsed.data.verificationStatus.replace("_", " ")}`,
    body: isApproved
      ? "Congratulations! Your AGAPI Care Partner profile has been verified and approved for Kanpur assignments."
      : parsed.data.rejectionReason || "Your Care Partner verification status was updated by AGAPI operations.",
    delivery_status: "sent",
  });

  await writeAuditLog({
    ctx: guard.ctx,
    action: `care_professional.${parsed.data.verificationStatus}`,
    targetTable: "care_professionals",
    targetId: pro.id,
    metadata: { from: pro.verification_status, to: parsed.data.verificationStatus },
  });

  return NextResponse.json({ ok: true });
}
