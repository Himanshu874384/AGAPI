import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { requireAdminSession } from "@/lib/auth/session";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

export const dynamic = "force-dynamic";

export default async function AdminCustomersPage() {
  await requireAdminSession();
  const admin = createSupabaseAdminClient();

  const { data: customers } = await admin
    .from("customer_profiles")
    .select(
      "id, city_of_residence, users(full_name, email, phone), elderly_profiles(id, full_name, age, relationship_to_customer, emergency_contact_name, emergency_contact_phone)"
    )
    .order("created_at", { ascending: false });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="tracking-tight text-3xl font-semibold text-[#0d0c22]">
          Customers &amp; Elderly Family Profiles
        </h1>
        <p className="text-sm text-[#524b63]">
          Registered family accounts and the elderly recipients under their care.
        </p>
      </div>

      {!customers || customers.length === 0 ? (
        <Card>
          <CardContent className="p-8 text-center text-sm text-[#6e6d7a]">
            No customer profiles registered yet.
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {customers.map((c) => {
            const u = Array.isArray(c.users) ? c.users[0] : c.users;
            const elders = Array.isArray(c.elderly_profiles)
              ? c.elderly_profiles
              : [];
            return (
              <Card key={c.id}>
                <CardHeader>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <CardTitle className="text-2xl">{u?.full_name}</CardTitle>
                    {c.city_of_residence && (
                      <Badge variant="sage">Lives in {c.city_of_residence}</Badge>
                    )}
                  </div>
                  <p className="text-xs text-[#524b63] tabular-nums">
                    {u?.email} · {u?.phone || "No phone"}
                  </p>
                </CardHeader>
                <CardContent>
                  {elders.length === 0 ? (
                    <p className="text-xs text-[#6e6d7a]">
                      No elderly profiles added yet.
                    </p>
                  ) : (
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {elders.map((e) => (
                        <div
                          key={e.id}
                          className="rounded-lg border border-[#e7e7e9] bg-[#faf9fb] p-3 text-xs"
                        >
                          <p className="font-semibold text-[#0d0c22]">
                            {e.full_name} ({e.age} yrs · {e.relationship_to_customer})
                          </p>
                          <p className="text-[#524b63] tabular-nums mt-0.5">
                            Emergency: {e.emergency_contact_name} (
                            {e.emergency_contact_phone})
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
