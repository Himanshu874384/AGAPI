import Link from "next/link";
import { ArrowRight, Briefcase, Clock, ShieldAlert } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ProShell } from "@/components/pro/ProShell";
import { requireProfessionalSession } from "@/lib/auth/session";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function ProDashboardOverviewPage() {
  const session = await requireProfessionalSession();
  const pro = session.professionalProfile!;
  const supabase = await createSupabaseServerClient();

  const { data: assignments } = await supabase
    .from("booking_assignments")
    .select(
      "id, status, assigned_at, bookings(id, reference_id, preferred_date, preferred_time_slot, status, services(name), elderly_profiles(full_name), addresses(address_line_1, pin_code))"
    )
    .eq("professional_id", pro.id)
    .order("assigned_at", { ascending: false })
    .limit(6);

  const activeCount = (assignments ?? []).filter((a) =>
    ["assigned", "accepted"].includes(a.status)
  ).length;
  const completedCount = (assignments ?? []).filter(
    (a) => a.status === "completed"
  ).length;

  return (
    <ProShell
      fullName={session.fullName}
      verificationStatus={pro.verification_status}
    >
      <div>
        <h1 className="tracking-tight text-3xl font-semibold text-[#0d0c22]">
          Care Professional Dashboard
        </h1>
        <p className="text-sm text-[#524b63]">
          View assigned visits, log check-in/check-out, and send structured
          family updates.
        </p>
      </div>

      {pro.verification_status !== "approved" ? (
        <Card className="border-[#f9ccdd] bg-[#fcf3fb]">
          <CardContent className="p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-start gap-3 text-sm text-[#3a3546]">
              <ShieldAlert className="h-5 w-5 mt-0.5 shrink-0" />
              <div>
                <p className="font-semibold">
                  Pending Administrator Verification
                </p>
                <p>
                  Your application is currently{" "}
                  <strong>{pro.verification_status.replace("_", " ")}</strong>.
                  Assignments are enabled once an AGAPI administrator verifies
                  your credentials.
                </p>
              </div>
            </div>
            <Button variant="outline" size="sm" asChild>
              <Link href="/pro/status">Check Verification Status</Link>
            </Button>
          </CardContent>
        </Card>
      ) : (
        <>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Card>
              <CardContent className="p-5 flex items-center gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#faf9fb] text-[#0d0c22]">
                  <Briefcase className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs text-[#6e6d7a]">Active Assignments</p>
                  <p className="text-2xl font-bold text-[#0d0c22] tabular-nums">
                    {activeCount}
                  </p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-5 flex items-center gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#faf9fb] text-[#0d0c22]">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs text-[#6e6d7a]">Completed Visits</p>
                  <p className="text-2xl font-bold text-[#0d0c22] tabular-nums">
                    {completedCount}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-2xl">Recent Assignments</CardTitle>
              <Link
                href="/pro/assignments"
                className="text-xs font-semibold text-[#0d0c22] hover:underline"
              >
                All Assignments
              </Link>
            </CardHeader>
            <CardContent>
              {!assignments || assignments.length === 0 ? (
                <p className="text-sm text-[#6e6d7a]">
                  No bookings assigned to you yet. Keep your availability updated
                  in your profile.
                </p>
              ) : (
                <div className="divide-y divide-[#e7e7e9]">
                  {assignments.map((a) => {
                    const bk = Array.isArray(a.bookings)
                      ? a.bookings[0]
                      : a.bookings;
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
                    const addr = bk?.addresses
                      ? Array.isArray(bk.addresses)
                        ? bk.addresses[0]
                        : bk.addresses
                      : null;

                    return (
                      <div
                        key={a.id}
                        className="py-3.5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between"
                      >
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-[#0d0c22] text-sm">
                              {srv?.name}
                            </span>
                            <Badge variant="sage">{a.status}</Badge>
                          </div>
                          <p className="text-xs text-[#524b63] tabular-nums">
                            {bk?.reference_id} · {eld?.full_name} ·{" "}
                            {bk?.preferred_date} ({bk?.preferred_time_slot})
                          </p>
                          <p className="text-xs text-[#6e6d7a]">
                            {addr?.address_line_1}, {addr?.pin_code}
                          </p>
                        </div>
                        <Button variant="outline" size="sm" asChild>
                          <Link href={`/pro/assignments/${a.id}`}>
                            <span>Open Visit</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                        </Button>
                      </div>
                    );
                  })}
                </div>
              )}
            </CardContent>
          </Card>
        </>
      )}
    </ProShell>
  );
}
