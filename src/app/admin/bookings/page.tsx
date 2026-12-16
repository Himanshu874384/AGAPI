import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { requireAdminSession } from "@/lib/auth/session";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { formatINR } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function AdminBookingsPage() {
  await requireAdminSession();
  const admin = createSupabaseAdminClient();

  const { data: bookings } = await admin
    .from("bookings")
    .select(
      "id, reference_id, preferred_date, preferred_time_slot, status, payment_status, quoted_amount_paise, services(name), elderly_profiles(full_name), addresses(city, pin_code)"
    )
    .order("created_at", { ascending: false });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="tracking-tight text-3xl font-semibold text-[#173D32]">
          All Booking Requests
        </h1>
        <p className="text-sm text-[#565E59]">
          Review requests, confirm Kanpur availability, and assign verified care
          professionals.
        </p>
      </div>

      {!bookings || bookings.length === 0 ? (
        <Card>
          <CardContent className="p-8 text-center text-sm text-[#6E7671]">
            No bookings in the system yet.
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {bookings.map((b) => {
            const srv = Array.isArray(b.services) ? b.services[0] : b.services;
            const eld = Array.isArray(b.elderly_profiles)
              ? b.elderly_profiles[0]
              : b.elderly_profiles;
            const addr = Array.isArray(b.addresses)
              ? b.addresses[0]
              : b.addresses;
            return (
              <Card key={b.id}>
                <CardContent className="p-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-semibold text-[#173D32] tabular-nums">
                        {b.reference_id}
                      </span>
                      <Badge
                        variant={b.status === "requested" ? "warning" : "sage"}
                      >
                        {b.status.replace("_", " ")}
                      </Badge>
                      <Badge
                        variant={
                          b.payment_status === "paid" ? "success" : "gold"
                        }
                      >
                        {b.payment_status}
                      </Badge>
                    </div>
                    <p className="text-xs text-[#565E59] tabular-nums">
                      {srv?.name} · {eld?.full_name} · {addr?.city}{" "}
                      {addr?.pin_code} · {b.preferred_date} ({b.preferred_time_slot})
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="font-bold text-[#173D32] tabular-nums">
                      {formatINR(b.quoted_amount_paise)}
                    </span>
                    <Button variant="primary" size="sm" asChild>
                      <Link href={`/admin/bookings/${b.id}`}>
                        <span>Manage</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
