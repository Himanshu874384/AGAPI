import { NextResponse } from "next/server";
import { z } from "zod";
import { requireAdminApi, writeAuditLog } from "@/lib/auth/admin-guard";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

const ticketUpdateSchema = z.discriminatedUnion("type", [
  z.object({
    type: z.literal("complaint"),
    id: z.string().uuid(),
    status: z.enum(["open", "investigating", "resolved", "closed"]),
    resolutionNotes: z.string().trim().max(1000).optional(),
  }),
  z.object({
    type: z.literal("support"),
    id: z.string().uuid(),
    status: z.enum(["new", "in_progress", "resolved"]),
    resolutionNote: z.string().trim().max(1000).optional(),
  }),
]);

export async function PATCH(request: Request) {
  const guard = await requireAdminApi();
  if (!guard.ok) return guard.response;

  const body = await request.json().catch(() => ({}));
  const parsed = ticketUpdateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid update payload." }, { status: 400 });
  }

  const admin = createSupabaseAdminClient();
  if (parsed.data.type === "complaint") {
    await admin
      .from("complaints")
      .update({
        status: parsed.data.status,
        assigned_admin_id: guard.ctx.adminId,
        resolution_notes: parsed.data.resolutionNotes || null,
        resolved_at:
          parsed.data.status === "resolved" || parsed.data.status === "closed"
            ? new Date().toISOString()
            : null,
      })
      .eq("id", parsed.data.id);

    await writeAuditLog({
      ctx: guard.ctx,
      action: `complaint.${parsed.data.status}`,
      targetTable: "complaints",
      targetId: parsed.data.id,
    });
  } else {
    await admin
      .from("support_requests")
      .update({
        status: parsed.data.status,
        assigned_admin_id: guard.ctx.adminId,
        resolution_note: parsed.data.resolutionNote || null,
      })
      .eq("id", parsed.data.id);

    await writeAuditLog({
      ctx: guard.ctx,
      action: `support_request.${parsed.data.status}`,
      targetTable: "support_requests",
      targetId: parsed.data.id,
    });
  }

  return NextResponse.json({ ok: true });
}
