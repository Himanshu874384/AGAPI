import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ProShell } from "@/components/pro/ProShell";
import { requireProfessionalSession } from "@/lib/auth/session";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function ProAssignmentsListPage() {
  const session = await requireProfessionalSession();
  const pro = session.professionalProfile!;
  const supabase = await createSupabaseServerClient();

  const { data: assignments } = await supabase
    .from("booking_assignments")
    .select(
      "id, status, assigned_at, bookings(id, reference_id, preferred_date, preferred_time_slot, status, services(name), elderly_profiles(full_name), addresses(address_line_1, pin_code))"
    )
    .eq("professional_id", pro.id)
    .order("assigned_at", { ascending: false });

  return (
    <ProShell
      fullName={session.fullName}
      verificationStatus={pro.verification_status}
    >
      <div>
        <h1 className="tracking-tight text-3xl font-semibold text-[#0d0c22]">
          Assigned Bookings
        </h1>
        <p className="text-sm text-[#524b63]">
          Accept appointments, record visit check-in/out, and post family care
          updates.
        </p>
      </div>

      {!assignments || assignments.length === 0 ? (
        <Card>
          <CardContent className="p-8 text-center text-sm text-[#6e6d7a]">
            No assignments found yet.
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {assignments.map((a) => {
            const bk = Array.isArray(a.bookings) ? a.bookings[0] : a.bookings;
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
              <Card key={a.id}>
                <CardContent className="p-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="tracking-tight text-xl font-semibold text-[#0d0c22]">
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

                  <Button variant="primary" size="sm" asChild>
                    <Link href={`/pro/assignments/${a.id}`}>
                      <span>Manage Visit</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </ProShell>
  );
}
