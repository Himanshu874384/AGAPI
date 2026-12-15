import { EldersManager } from "@/components/dashboard/EldersManager";
import { requireAuthenticatedSession } from "@/lib/auth/session";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function DashboardEldersPage() {
  const session = await requireAuthenticatedSession();
  const supabase = await createSupabaseServerClient();

  const { data: elders } = session.customerProfileId
    ? await supabase
        .from("elderly_profiles")
        .select("*")
        .eq("customer_id", session.customerProfileId)
        .order("created_at", { ascending: false })
    : { data: [] };

  return <EldersManager initialElders={elders ?? []} />;
}
