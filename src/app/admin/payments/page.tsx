import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AdminRefundForm } from "@/components/admin/AdminRefundForm";
import { requireAdminSession } from "@/lib/auth/session";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { formatINR } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function AdminPaymentsPage() {
  await requireAdminSession();
  const admin = createSupabaseAdminClient();

  const [{ data: payments }, { data: refunds }] = await Promise.all([
    admin
      .from("payments")
      .select("*, bookings(reference_id, services(name))")
      .order("created_at", { ascending: false }),
    admin
      .from("refunds")
      .select("*, bookings(reference_id)")
      .order("created_at", { ascending: false }),
  ]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="tracking-tight text-3xl font-semibold text-[#173D32]">
          Payments &amp; Refunds Ledger
        </h1>
        <p className="text-sm text-[#565E59]">
          Monitor Razorpay payment captures, test-mode records, and customer
          refunds.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Payment Transactions</CardTitle>
        </CardHeader>
        <CardContent>
          {!payments || payments.length === 0 ? (
            <p className="text-sm text-[#6E7671]">No transactions yet.</p>
          ) : (
            <div className="divide-y divide-[#DDD7CA]">
              {payments.map((p) => {
                const bk = Array.isArray(p.bookings)
                  ? p.bookings[0]
                  : p.bookings;
                return (
                  <div
                    key={p.id}
                    className="py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-sm"
                  >
                    <div>
                      <p className="font-semibold text-[#173D32] tabular-nums">
                        {p.receipt_number} · Booking {bk?.reference_id}
                      </p>
                      <p className="text-xs text-[#565E59] tabular-nums">
                        Order: {p.razorpay_order_id} · Method:{" "}
                        {p.payment_method || "—"} {p.is_test_mode ? "(Test)" : ""}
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

          <AdminRefundForm
            capturedPayments={(payments ?? [])
              .filter((p) => p.status === "captured")
              .map((p) => {
                const bk = Array.isArray(p.bookings)
                  ? p.bookings[0]
                  : p.bookings;
                return {
                  id: p.id,
                  receipt_number: p.receipt_number,
                  amount_paise: p.amount_paise,
                  reference_id: bk?.reference_id ?? "",
                };
              })}
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Refund Records</CardTitle>
        </CardHeader>
        <CardContent>
          {!refunds || refunds.length === 0 ? (
            <p className="text-sm text-[#6E7671]">No refunds processed.</p>
          ) : (
            <div className="divide-y divide-[#DDD7CA]">
              {refunds.map((r) => {
                const bk = Array.isArray(r.bookings)
                  ? r.bookings[0]
                  : r.bookings;
                return (
                  <div
                    key={r.id}
                    className="py-3 flex items-center justify-between text-sm"
                  >
                    <div>
                      <p className="font-semibold text-[#173D32] tabular-nums">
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
            </div>
          )}

          <AdminRefundForm
            capturedPayments={(payments ?? [])
              .filter((p) => p.status === "captured")
              .map((p) => {
                const bk = Array.isArray(p.bookings)
                  ? p.bookings[0]
                  : p.bookings;
                return {
                  id: p.id,
                  receipt_number: p.receipt_number,
                  amount_paise: p.amount_paise,
                  reference_id: bk?.reference_id ?? "",
                };
              })}
          />
        </CardContent>
      </Card>
    </div>
  );
}
