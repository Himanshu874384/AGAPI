import { NextResponse } from "next/server";
import { z } from "zod";
import { requireAdminApi, writeAuditLog } from "@/lib/auth/admin-guard";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

const teamAddSchema = z.object({
  email: z.string().trim().email(),
  adminRole: z.enum(["operations_manager", "super_admin"]),
  department: z.string().trim().min(2).max(80).default("Operations"),
});

export async function POST(request: Request) {
  const guard = await requireAdminApi(true);
  if (!guard.ok) return guard.response;

  const body = await request.json().catch(() => ({}));
  const parsed = teamAddSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid team member details." }, { status: 400 });
  }

  const admin = createSupabaseAdminClient();
  const { data: user } = await admin
    .from("users")
    .select("id, email")
    .eq("email", parsed.data.email.toLowerCase())
    .maybeSingle();

  if (!user) {
    return NextResponse.json(
      { error: "User must register an account before being granted admin access." },
      { status: 404 }
    );
  }

  await admin
    .from("users")
    .update({ role: parsed.data.adminRole })
    .eq("id", user.id);

  await admin.from("admin_users").upsert(
    {
      user_id: user.id,
      admin_role: parsed.data.adminRole,
      department: parsed.data.department,
      is_active: true,
      created_by: guard.ctx.userId,
    },
    { onConflict: "user_id" }
  );

  await writeAuditLog({
    ctx: guard.ctx,
    action: "admin_team.granted",
    targetTable: "admin_users",
    targetId: user.id,
    metadata: { admin_role: parsed.data.adminRole },
  });

  return NextResponse.json({ ok: true }, { status: 201 });
}
