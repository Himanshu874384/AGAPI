import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { requireAuthenticatedSession } from "@/lib/auth/session";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { publicEnv } from "@/lib/env";
import { formatINR } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function CustomerPaymentsPage() {
  const session = await requireAuthenticatedSession();
  const supabase = await createSupabaseServerClient();

  const [{ data: payments }, { data: refunds }] = session.customerProfileId
    ? await Promise.all([
        supabase
          .from("payments")
          .select("*, bookings(reference_id, services(name))")
          .eq("customer_id", session.customerProfileId)
          .order("created_at", { ascending: false }),
        supabase
          .from("refunds")
          .select("*, bookings!inner(reference_id, customer_id)")
          .eq("bookings.customer_id", session.customerProfileId)
          .order("created_at", { ascending: false }),
      ])
    : [{ data: [] }, { data: [] }];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="tracking-tight text-3xl font-semibold text-[#173D32]">
            Payments &amp; Receipts
          </h1>
          <p className="text-sm text-[#565E59]">
            View booking payment statuses, INR receipts, and refund updates.
          </p>
        </div>
        {publicEnv.isPaymentTestMode && (
          <Badge variant="warning">Gateway Test Mode Active</Badge>
        )}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Transaction History</CardTitle>
        </CardHeader>
        <CardContent>
          {!payments || payments.length === 0 ? (
            <p className="text-sm text-[#6E7671]">
              No payment transactions recorded yet. Payments can be completed
              once your booking request is reviewed and confirmed.
            </p>
          ) : (
            <div className="divide-y divide-[#DDD7CA]">
              {payments.map((p) => {
                const bk = Array.isArray(p.bookings)
                  ? p.bookings[0]
                  : p.bookings;
                const srv = bk?.services
                  ? Array.isArray(bk.services)
                    ? bk.services[0]
                    : bk.services
                  : null;
                return (
                  <div
                    key={p.id}
                    className="py-3.5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between text-sm"
                  >
                    <div>
                      <p className="font-semibold text-[#173D32] tabular-nums">
                        {p.receipt_number} · {srv?.name}
                      </p>
                      <p className="text-xs text-[#565E59] tabular-nums">
                        Booking:{" "}
                        <Link
                          href={`/dashboard/bookings/${p.booking_id}`}
                          className="underline"
                        >
                          {bk?.reference_id}
                        </Link>{" "}
                        · Method: {p.payment_method || "Razorpay"}{" "}
                        {p.is_test_mode ? "(Test Mode)" : ""}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge
                        variant={p.status === "captured" ? "success" : "gold"}
                      >
                        {p.status}
                      </Badge>
                      <span className="font-bold text-[#173D32] tabular-nums">
                        {formatINR(p.amount_paise)}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>

      {refunds && refunds.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Refund Tracking</CardTitle>
          </CardHeader>
          <CardContent className="divide-y divide-[#DDD7CA]">
            {refunds.map((r) => {
              const bk = Array.isArray(r.bookings) ? r.bookings[0] : r.bookings;
              return (
                <div
                  key={r.id}
                  className="py-3 flex items-center justify-between text-sm"
                >
                  <div>
                    <p className="font-medium text-[#173D32] tabular-nums">
                      Booking {bk?.reference_id}
                    </p>
                    <p className="text-xs text-[#565E59]">{r.reason}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge variant="info">{r.status}</Badge>
                    <span className="font-bold text-[#173D32] tabular-nums">
                      {formatINR(r.amount_paise)}
                    </span>
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
