import { ProfileForm } from "@/components/dashboard/ProfileForm";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { requireAuthenticatedSession } from "@/lib/auth/session";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function CustomerProfilePage() {
  const session = await requireAuthenticatedSession();
  const supabase = await createSupabaseServerClient();

  const [{ data: customerProfile }, { data: notifications }] = await Promise.all([
    supabase
      .from("customer_profiles")
      .select("city_of_residence")
      .eq("user_id", session.authUserId)
      .maybeSingle(),
    supabase
      .from("notifications")
      .select("id, title, body, created_at")
      .eq("user_id", session.authUserId)
      .order("created_at", { ascending: false })
      .limit(10),
  ]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="tracking-tight text-3xl font-semibold text-[#173D32]">
          My Profile &amp; Notifications
        </h1>
      </div>

      <ProfileForm
        initialName={session.fullName}
        email={session.email}
        initialPhone={session.phone ?? ""}
        initialCity={customerProfile?.city_of_residence ?? ""}
      />

      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Recent Notifications</CardTitle>
        </CardHeader>
        <CardContent>
          {!notifications || notifications.length === 0 ? (
            <p className="text-sm text-[#6E7671]">No notifications yet.</p>
          ) : (
            <div className="space-y-3">
              {notifications.map((n) => (
                <div
                  key={n.id}
                  className="rounded-lg border border-[#DDD7CA] bg-[#F5F1E8] p-4 space-y-1 text-sm"
                >
                  <div className="flex justify-between gap-2">
                    <span className="font-semibold text-[#173D32]">
                      {n.title}
                    </span>
                    <span className="text-xs text-[#6E7671] tabular-nums">
                      {new Date(n.created_at).toLocaleString("en-IN", {
                        timeZone: "Asia/Kolkata",
                      })}
                    </span>
                  </div>
                  <p className="text-[#565E59]">{n.body}</p>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
