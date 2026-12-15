import Link from "next/link";
import {
  ArrowRight,
  CalendarCheck,
  MessageSquareWarning,
  ShieldCheck,
  Users,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { requireAdminSession } from "@/lib/auth/session";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { formatINR } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function AdminOverviewPage() {
  await requireAdminSession();
  const admin = createSupabaseAdminClient();

  const [
    { count: pendingBookings },
    { count: pendingPros },
    { count: openComplaints },
    { count: customerCount },
    { data: recentBookings },
  ] = await Promise.all([
    admin
      .from("bookings")
      .select("id", { count: "exact", head: true })
      .in("status", ["requested", "under_review"]),
    admin
      .from("care_professionals")
      .select("id", { count: "exact", head: true })
      .in("verification_status", ["pending_review", "under_verification"]),
    admin
      .from("complaints")
      .select("id", { count: "exact", head: true })
      .in("status", ["open", "investigating"]),
    admin
      .from("customer_profiles")
      .select("id", { count: "exact", head: true }),
    admin
      .from("bookings")
      .select(
        "id, reference_id, preferred_date, status, quoted_amount_paise, services(name), elderly_profiles(full_name), addresses(pin_code)"
      )
      .order("created_at", { ascending: false })
      .limit(8),
  ]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="tracking-tight text-3xl font-semibold text-[#0d0c22]">
          Kanpur Operations Command Center
        </h1>
        <p className="text-sm text-[#524b63]">
          Confirm incoming booking requests, verify care partner documents, and
          monitor family care quality.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="p-5 flex items-center gap-3.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#fcf3fb] text-[#3a3546]">
              <CalendarCheck className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-[#6e6d7a]">Pending Bookings</p>
              <p className="text-2xl font-bold text-[#0d0c22] tabular-nums">
                {pendingBookings ?? 0}
              </p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5 flex items-center gap-3.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#faf9fb] text-[#0d0c22]">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-[#6e6d7a]">Pro Verifications</p>
              <p className="text-2xl font-bold text-[#0d0c22] tabular-nums">
                {pendingPros ?? 0}
              </p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5 flex items-center gap-3.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#fdedf3] text-[#0d0c22]">
              <MessageSquareWarning className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-[#6e6d7a]">Open Complaints</p>
              <p className="text-2xl font-bold text-[#0d0c22] tabular-nums">
                {openComplaints ?? 0}
              </p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5 flex items-center gap-3.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#faf9fb] text-[#0d0c22]">
              <Users className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-[#6e6d7a]">Registered Families</p>
              <p className="text-2xl font-bold text-[#0d0c22] tabular-nums">
                {customerCount ?? 0}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-2xl">Latest Booking Requests</CardTitle>
          <Link
            href="/admin/bookings"
            className="text-xs font-semibold text-[#0d0c22] hover:underline"
          >
            Manage All Bookings
          </Link>
        </CardHeader>
        <CardContent>
          {!recentBookings || recentBookings.length === 0 ? (
            <p className="text-sm text-[#6e6d7a]">No booking requests yet.</p>
          ) : (
            <div className="divide-y divide-[#e7e7e9]">
              {recentBookings.map((b) => {
                const srv = Array.isArray(b.services) ? b.services[0] : b.services;
                const eld = Array.isArray(b.elderly_profiles)
                  ? b.elderly_profiles[0]
                  : b.elderly_profiles;
                const addr = Array.isArray(b.addresses)
                  ? b.addresses[0]
                  : b.addresses;
                return (
                  <div
                    key={b.id}
                    className="py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-sm"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-[#0d0c22] tabular-nums">
                          {b.reference_id}
                        </span>
                        <Badge
                          variant={
                            b.status === "requested" ? "warning" : "sage"
                          }
                        >
                          {b.status.replace("_", " ")}
                        </Badge>
                      </div>
                      <p className="text-xs text-[#524b63] tabular-nums">
                        {srv?.name} · {eld?.full_name} · PIN {addr?.pin_code} ·{" "}
                        {b.preferred_date}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-semibold text-[#0d0c22] tabular-nums">
                        {formatINR(b.quoted_amount_paise)}
                      </span>
                      <Button variant="outline" size="sm" asChild>
                        <Link href={`/admin/bookings/${b.id}`}>
                          <span>Review</span>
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
    </div>
  );
}
