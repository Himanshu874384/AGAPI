import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ProShell } from "@/components/pro/ProShell";
import { requireProfessionalSession } from "@/lib/auth/session";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { formatINR } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function ProEarningsPage() {
  const session = await requireProfessionalSession();
  const pro = session.professionalProfile!;
  const supabase = await createSupabaseServerClient();

  const { data: completed } = await supabase
    .from("booking_assignments")
    .select(
      "id, assigned_at, bookings(reference_id, preferred_date, quoted_amount_paise, services(name))"
    )
    .eq("professional_id", pro.id)
    .eq("status", "completed")
    .order("assigned_at", { ascending: false });

  const grossPaise = (completed ?? []).reduce((sum, item) => {
    const bk = Array.isArray(item.bookings) ? item.bookings[0] : item.bookings;
    return sum + (bk?.quoted_amount_paise ?? 0);
  }, 0);

  return (
    <ProShell
      fullName={session.fullName}
      verificationStatus={pro.verification_status}
    >
      <div>
        <h1 className="tracking-tight text-3xl font-semibold text-[#173D32]">
          Completed Visits &amp; Payout Log
        </h1>
        <p className="text-sm text-[#565E59]">
          Summary of completed visits tracked for partner settlements.
        </p>
      </div>

      <Card>
        <CardContent className="p-6">
          <p className="text-xs text-[#6E7671]">Gross Visit Value (Completed)</p>
          <p className="text-3xl font-bold text-[#173D32] tabular-nums mt-1">
            {formatINR(grossPaise)}
          </p>
          <p className="text-xs text-[#6E7671] mt-1">
            Final partner payouts follow your AGAPI Care Partner agreement.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Completed Visits</CardTitle>
        </CardHeader>
        <CardContent>
          {!completed || completed.length === 0 ? (
            <p className="text-sm text-[#6E7671]">No completed visits yet.</p>
          ) : (
            <div className="divide-y divide-[#DDD7CA]">
              {completed.map((row) => {
                const bk = Array.isArray(row.bookings)
                  ? row.bookings[0]
                  : row.bookings;
                const srv = bk?.services
                  ? Array.isArray(bk.services)
                    ? bk.services[0]
                    : bk.services
                  : null;
                return (
                  <div
                    key={row.id}
                    className="py-3 flex items-center justify-between text-sm"
                  >
                    <div>
                      <p className="font-semibold text-[#173D32] tabular-nums">
                        {bk?.reference_id} · {srv?.name}
                      </p>
                      <p className="text-xs text-[#565E59] tabular-nums">
                        Date: {bk?.preferred_date}
                      </p>
                    </div>
                    <span className="font-bold text-[#173D32] tabular-nums">
                      {formatINR(bk?.quoted_amount_paise ?? 0)}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </ProShell>
  );
}
