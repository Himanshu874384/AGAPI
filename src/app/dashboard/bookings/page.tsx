import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { requireAuthenticatedSession } from "@/lib/auth/session";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { formatINR } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function CustomerBookingsPage() {
  const session = await requireAuthenticatedSession();
  const supabase = await createSupabaseServerClient();

  const { data: bookings } = session.customerProfileId
    ? await supabase
        .from("bookings")
        .select(
          "id, reference_id, preferred_date, preferred_time_slot, status, payment_status, quoted_amount_paise, services(name), elderly_profiles(full_name), addresses(address_line_1, pin_code)"
        )
        .eq("customer_id", session.customerProfileId)
        .order("created_at", { ascending: false })
    : { data: [] };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="tracking-tight text-3xl font-semibold text-[#173D32]">
            My Bookings
          </h1>
          <p className="text-sm text-[#565E59]">
            Track upcoming, active, and completed elder-care bookings.
          </p>
        </div>
        <Button variant="primary" size="md" asChild>
          <Link href="/book">
            <Plus className="h-4 w-4" />
            <span>New Booking</span>
          </Link>
        </Button>
      </div>

      {!bookings || bookings.length === 0 ? (
        <Card>
          <CardContent className="p-8 text-center space-y-3">
            <p className="text-sm text-[#565E59]">No bookings found yet.</p>
            <Button variant="primary" size="sm" asChild>
              <Link href="/book">Request Your First Service</Link>
            </Button>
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
                <CardContent className="p-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="tracking-tight text-xl font-semibold text-[#173D32]">
                        {srv?.name}
                      </span>
                      <Badge variant="sage">{b.status.replace("_", " ")}</Badge>
                      <Badge
                        variant={
                          b.payment_status === "paid" ? "success" : "gold"
                        }
                      >
                        {b.payment_status}
                      </Badge>
                    </div>
                    <p className="text-xs text-[#565E59] tabular-nums">
                      Ref: <strong>{b.reference_id}</strong> · Parent:{" "}
                      {eld?.full_name} · {b.preferred_date} ({b.preferred_time_slot})
                    </p>
                    <p className="text-xs text-[#6E7671]">
                      {addr?.address_line_1}, Kanpur {addr?.pin_code}
                    </p>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-4">
                    <span className="text-base font-bold text-[#173D32] tabular-nums">
                      {formatINR(b.quoted_amount_paise)}
                    </span>
                    <Button variant="outline" size="sm" asChild>
                      <Link href={`/dashboard/bookings/${b.id}`}>
                        <span>View Details</span>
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
