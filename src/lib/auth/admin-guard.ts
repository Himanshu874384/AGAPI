import "server-only";
import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

export interface AdminApiContext {
  userId: string;
  adminId: string;
  adminRole: "operations_manager" | "super_admin";
}

export async function requireAdminApi(
  requireSuperAdmin = false
): Promise<
  { ok: true; ctx: AdminApiContext } | { ok: false; response: NextResponse }
> {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return {
      ok: false,
      response: NextResponse.json({ error: "Unauthorized" }, { status: 401 }),
    };
  }

  const admin = createSupabaseAdminClient();
  const { data: adminRow } = await admin
    .from("admin_users")
    .select("id, admin_role, is_active")
    .eq("user_id", user.id)
    .eq("is_active", true)
    .maybeSingle();

  if (!adminRow) {
    return {
      ok: false,
      response: NextResponse.json({ error: "Forbidden" }, { status: 403 }),
    };
  }

  if (requireSuperAdmin && adminRow.admin_role !== "super_admin") {
    return {
      ok: false,
      response: NextResponse.json(
        { error: "Super Admin privileges required." },
        { status: 403 }
      ),
    };
  }

  return {
    ok: true,
    ctx: {
      userId: user.id,
      adminId: adminRow.id,
      adminRole: adminRow.admin_role,
    },
  };
}

export async function writeAuditLog(params: {
  ctx: AdminApiContext;
  action: string;
  targetTable: string;
  targetId: string;
  metadata?: Record<string, unknown>;
}) {
  const admin = createSupabaseAdminClient();
  await admin.from("audit_logs").insert({
    actor_user_id: params.ctx.userId,
    actor_role: params.ctx.adminRole,
    action: params.action,
    target_table: params.targetTable,
    target_id: params.targetId,
    metadata: params.metadata ?? {},
  });
}
