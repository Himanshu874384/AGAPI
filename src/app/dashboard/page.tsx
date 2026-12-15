import Link from "next/link";
import { ArrowRight, BellRing, CalendarCheck, Plus, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { requireAuthenticatedSession } from "@/lib/auth/session";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { formatINR } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function CustomerDashboardOverviewPage() {
  const session = await requireAuthenticatedSession();
  const supabase = await createSupabaseServerClient();

  const customerId = session.customerProfileId;

  const [{ count: elderCount }, { data: bookings }, { data: updates }] =
    customerId
      ? await Promise.all([
          supabase
            .from("elderly_profiles")
            .select("id", { count: "exact", head: true })
            .eq("customer_id", customerId),
          supabase
            .from("bookings")
            .select(
              "id, reference_id, preferred_date, preferred_time_slot, status, quoted_amount_paise, services(name), elderly_profiles(full_name)"
            )
            .eq("customer_id", customerId)
            .order("created_at", { ascending: false })
            .limit(5),
          supabase
            .from("service_updates")
            .select(
              "id, booking_id, completion_status, observations, created_at, bookings!inner(reference_id, customer_id, elderly_profiles(full_name))"
            )
            .eq("is_visible_to_family", true)
            .eq("bookings.customer_id", customerId)
            .order("created_at", { ascending: false })
            .limit(4),
        ])
      : [{ count: 0 }, { data: [] }, { data: [] }];

  const upcomingCount = (bookings ?? []).filter((b) =>
    ["requested", "under_review", "confirmed", "assigned", "in_progress"].includes(
      b.status
    )
  ).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="tracking-tight text-3xl font-semibold text-[#0d0c22]">
            Family Care Dashboard
          </h1>
          <p className="text-sm text-[#524b63]">
            Manage your parents&apos; profiles, Kanpur service bookings, and visit
            updates in one place.
          </p>
        </div>
        <Button variant="primary" size="md" asChild>
          <Link href="/book">
            <Plus className="h-4 w-4" />
            <span>Book a Service</span>
          </Link>
        </Button>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Card>
          <CardContent className="p-5 flex items-center gap-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#faf9fb] text-[#0d0c22]">
              <Users className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-[#6e6d7a]">Elderly Profiles</p>
              <p className="text-2xl font-bold text-[#0d0c22] tabular-nums">
                {elderCount ?? 0}
              </p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5 flex items-center gap-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#fcf3fb] text-[#3a3546]">
              <CalendarCheck className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-[#6e6d7a]">Active / Upcoming</p>
              <p className="text-2xl font-bold text-[#0d0c22] tabular-nums">
                {upcomingCount}
              </p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5 flex items-center gap-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#faf9fb] text-[#0d0c22]">
              <BellRing className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-[#6e6d7a]">Recent Care Updates</p>
              <p className="text-2xl font-bold text-[#0d0c22] tabular-nums">
                {updates?.length ?? 0}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Bookings */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-2xl">Recent Bookings</CardTitle>
          <Link
            href="/dashboard/bookings"
            className="text-xs font-semibold text-[#0d0c22] hover:underline"
          >
            View All
          </Link>
        </CardHeader>
        <CardContent>
          {!bookings || bookings.length === 0 ? (
            <div className="rounded-[12px] border border-dashed border-[#e7e7e9] bg-[#faf9fb] p-6 text-center space-y-3">
              <p className="text-sm text-[#524b63]">
                You haven&apos;t requested a service yet. Add your parent&apos;s
                profile or start a booking request.
              </p>
              <div className="flex justify-center gap-2">
                <Button variant="outline" size="sm" asChild>
                  <Link href="/dashboard/elders">Add Parent Profile</Link>
                </Button>
                <Button variant="primary" size="sm" asChild>
                  <Link href="/book">Request Service</Link>
                </Button>
              </div>
            </div>
          ) : (
            <div className="divide-y divide-[#e7e7e9]">
              {bookings.map((b) => {
                const srv = Array.isArray(b.services) ? b.services[0] : b.services;
                const eld = Array.isArray(b.elderly_profiles)
                  ? b.elderly_profiles[0]
                  : b.elderly_profiles;
                return (
                  <div
                    key={b.id}
                    className="py-3.5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-[#0d0c22] text-sm">
                          {srv?.name}
                        </span>
                        <Badge variant="sage">{b.status.replace("_", " ")}</Badge>
                      </div>
                      <p className="text-xs text-[#524b63] mt-0.5 tabular-nums">
                        {b.reference_id} · For {eld?.full_name} · {b.preferred_date}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-semibold text-[#0d0c22] tabular-nums">
                        {formatINR(b.quoted_amount_paise)}
                      </span>
                      <Button variant="ghost" size="sm" asChild>
                        <Link href={`/dashboard/bookings/${b.id}`}>
                          Details
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Latest Care Updates */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-2xl">Latest Family Care Updates</CardTitle>
          <Link
            href="/dashboard/updates"
            className="text-xs font-semibold text-[#0d0c22] hover:underline"
          >
            All Updates
          </Link>
        </CardHeader>
        <CardContent>
          {!updates || updates.length === 0 ? (
            <p className="text-sm text-[#6e6d7a]">
              Post-visit updates, check-in/check-out records, and observations
              from assigned care professionals will appear here after visits.
            </p>
          ) : (
            <div className="space-y-3">
              {updates.map((upd) => {
                const bk = Array.isArray(upd.bookings)
                  ? upd.bookings[0]
                  : upd.bookings;
                const eld = bk?.elderly_profiles
                  ? Array.isArray(bk.elderly_profiles)
                    ? bk.elderly_profiles[0]
                    : bk.elderly_profiles
                  : null;
                return (
                  <Link
                    key={upd.id}
                    href={`/dashboard/bookings/${upd.booking_id}`}
                    className="block rounded-[12px] border border-[#e7e7e9] bg-[#faf9fb] p-4 hover:border-[#0d0c22]/40"
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-xs font-semibold text-[#0d0c22] tabular-nums">
                        {bk?.reference_id} · {eld?.full_name}
                      </span>
                      <Badge variant="success">{upd.completion_status}</Badge>
                    </div>
                    <p className="text-sm text-[#0d0c22] line-clamp-2">
                      {upd.observations}
                    </p>
                  </Link>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
