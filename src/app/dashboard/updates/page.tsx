import Link from "next/link";
import { BellRing } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { requireAuthenticatedSession } from "@/lib/auth/session";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function CustomerCareUpdatesPage() {
  const session = await requireAuthenticatedSession();
  const supabase = await createSupabaseServerClient();

  const { data: updates } = session.customerProfileId
    ? await supabase
        .from("service_updates")
        .select(
          "id, booking_id, completion_status, observations, follow_up_recommendations, created_at, bookings!inner(reference_id, customer_id, services(name), elderly_profiles(full_name))"
        )
        .eq("is_visible_to_family", true)
        .eq("bookings.customer_id", session.customerProfileId)
        .order("created_at", { ascending: false })
    : { data: [] };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="tracking-tight text-3xl font-semibold text-[#173D32]">
          Family Care Updates
        </h1>
        <p className="text-sm text-[#565E59]">
          Verified post-visit observations and activity summaries for your
          parents.
        </p>
      </div>

      {!updates || updates.length === 0 ? (
        <Card>
          <CardContent className="p-8 text-center space-y-2">
            <BellRing className="h-8 w-8 text-[#565E59] mx-auto" />
            <p className="text-sm text-[#565E59]">
              No family care updates have been posted yet.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {updates.map((upd) => {
            const bk = Array.isArray(upd.bookings)
              ? upd.bookings[0]
              : upd.bookings;
            const srv = bk?.services
              ? Array.isArray(bk.services)
                ? bk.services[0]
                : bk.services
              : null;
            const eld = bk?.elderly_profiles
              ? Array.isArray(bk.elderly_profiles)
                ? bk.elderly_profiles[0]
                : bk.elderly_profiles
              : null;

            return (
              <Card key={upd.id}>
                <CardContent className="p-5 space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Link
                      href={`/dashboard/bookings/${upd.booking_id}`}
                      className="font-semibold text-[#173D32] hover:underline text-sm tabular-nums"
                    >
                      {srv?.name} · {eld?.full_name} ({bk?.reference_id})
                    </Link>
                    <div className="flex items-center gap-2">
                      <Badge variant="success">{upd.completion_status}</Badge>
                      <span className="text-xs text-[#6E7671] tabular-nums">
                        {new Date(upd.created_at).toLocaleString("en-IN", {
                          timeZone: "Asia/Kolkata",
                        })}
                      </span>
                    </div>
                  </div>
                  <p className="text-sm text-[#173D32] leading-relaxed">
                    {upd.observations}
                  </p>
                  {upd.follow_up_recommendations && (
                    <p className="text-xs text-[#565E59] bg-[#F5F1E8] rounded-lg p-3 border border-[#DDD7CA]">
                      <strong>Follow-up Note:</strong>{" "}
                      {upd.follow_up_recommendations}
                    </p>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
