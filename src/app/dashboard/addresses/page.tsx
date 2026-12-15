import { AddressesManager } from "@/components/dashboard/AddressesManager";
import { requireAuthenticatedSession } from "@/lib/auth/session";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function DashboardAddressesPage() {
  const session = await requireAuthenticatedSession();
  const supabase = await createSupabaseServerClient();

  const [{ data: addresses }, { data: areas }] = await Promise.all([
    session.customerProfileId
      ? supabase
          .from("addresses")
          .select("*")
          .eq("customer_id", session.customerProfileId)
          .order("created_at", { ascending: false })
      : Promise.resolve({ data: [] }),
    supabase
      .from("service_areas")
      .select("pin_code, locality_name")
      .eq("is_active", true),
  ]);

  return (
    <AddressesManager
      initialAddresses={addresses ?? []}
      activePins={areas ?? []}
    />
  );
}
