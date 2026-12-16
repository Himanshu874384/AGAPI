import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AdminTeamForm } from "@/components/admin/AdminTeamForm";
import { requireAdminSession } from "@/lib/auth/session";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

export const dynamic = "force-dynamic";

export default async function AdminTeamPage() {
  const session = await requireAdminSession();
  const admin = createSupabaseAdminClient();

  const { data: team } = await admin
    .from("admin_users")
    .select("id, admin_role, department, is_active, users(full_name, email)")
    .order("created_at", { ascending: true });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="tracking-tight text-3xl font-semibold text-[#173D32]">
          Operations Team &amp; RBAC
        </h1>
        <p className="text-sm text-[#565E59]">
          View active administrators and operations coordinators. Role grants are
          restricted to Super Admins.
        </p>
      </div>

      <AdminTeamForm
        isSuperAdmin={session.adminProfile?.admin_role === "super_admin"}
      />

      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Active Admin Roster</CardTitle>
        </CardHeader>
        <CardContent className="divide-y divide-[#DDD7CA]">
          {(team ?? []).map((member) => {
            const u = Array.isArray(member.users)
              ? member.users[0]
              : member.users;
            return (
              <div
                key={member.id}
                className="py-3 flex items-center justify-between text-sm"
              >
                <div>
                  <p className="font-semibold text-[#173D32]">{u?.full_name}</p>
                  <p className="text-xs text-[#565E59]">
                    {u?.email} · {member.department}
                  </p>
                </div>
                <Badge
                  variant={
                    member.admin_role === "super_admin" ? "gold" : "forest"
                  }
                >
                  {member.admin_role.replace("_", " ")}
                </Badge>
              </div>
            );
          })}
        </CardContent>
      </Card>
    </div>
  );
}
