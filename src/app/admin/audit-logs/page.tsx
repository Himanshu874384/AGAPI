import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { requireAdminSession } from "@/lib/auth/session";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

export const dynamic = "force-dynamic";

export default async function AdminAuditLogsPage() {
  await requireAdminSession();
  const admin = createSupabaseAdminClient();

  const { data: logs } = await admin
    .from("audit_logs")
    .select("*, users(full_name, email)")
    .order("created_at", { ascending: false })
    .limit(100);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="tracking-tight text-3xl font-semibold text-[#173D32]">
          Immutable Audit Logs
        </h1>
        <p className="text-sm text-[#565E59]">
          Accountability trail for sensitive administrative actions across AGAPI.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Recent Admin Actions</CardTitle>
        </CardHeader>
        <CardContent>
          {!logs || logs.length === 0 ? (
            <p className="text-sm text-[#6E7671]">No audit events logged yet.</p>
          ) : (
            <div className="divide-y divide-[#DDD7CA] text-xs">
              {logs.map((log) => {
                const actor = Array.isArray(log.users)
                  ? log.users[0]
                  : log.users;
                return (
                  <div
                    key={log.id}
                    className="py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <Badge variant="forest">{log.action}</Badge>
                        <span className="font-medium text-[#173D32]">
                          {actor?.full_name || "System"} ({log.actor_role})
                        </span>
                      </div>
                      <p className="text-[#6E7671] mt-0.5 tabular-nums">
                        {log.target_table} · {log.target_id}
                      </p>
                    </div>
                    <span className="text-[#6E7671] tabular-nums">
                      {new Date(log.created_at).toLocaleString("en-IN", {
                        timeZone: "Asia/Kolkata",
                      })}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
