import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CustomerSupportManager } from "@/components/dashboard/CustomerSupportManager";
import { requireAuthenticatedSession } from "@/lib/auth/session";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function CustomerSupportPage() {
  const session = await requireAuthenticatedSession();
  const supabase = await createSupabaseServerClient();

  const [{ data: bookings }, { data: complaints }] = session.customerProfileId
    ? await Promise.all([
        supabase
          .from("bookings")
          .select("id, reference_id")
          .eq("customer_id", session.customerProfileId)
          .order("created_at", { ascending: false }),
        supabase
          .from("complaints")
          .select("*")
          .eq("customer_id", session.customerProfileId)
          .order("created_at", { ascending: false }),
      ])
    : [{ data: [] }, { data: [] }];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="tracking-tight text-3xl font-semibold text-[#0d0c22]">
          Customer Support
        </h1>
        <p className="text-sm text-[#524b63]">
          Raise a booking issue, complaint, or cancellation support ticket.
        </p>
      </div>

      <CustomerSupportManager bookings={bookings ?? []} />

      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Your Support &amp; Complaint History</CardTitle>
        </CardHeader>
        <CardContent>
          {!complaints || complaints.length === 0 ? (
            <p className="text-sm text-[#6e6d7a]">No tickets logged yet.</p>
          ) : (
            <div className="space-y-3">
              {complaints.map((c) => (
                <div
                  key={c.id}
                  className="rounded-[12px] border border-[#e7e7e9] bg-[#faf9fb] p-4 space-y-1.5 text-sm"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-[#0d0c22]">
                      {c.category}
                    </span>
                    <Badge variant={c.status === "resolved" ? "success" : "warning"}>
                      {c.status}
                    </Badge>
                  </div>
                  <p className="text-[#0d0c22]">{c.description}</p>
                  {c.resolution_notes && (
                    <p className="text-xs text-[#0d0c22]">
                      Resolution: {c.resolution_notes}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
