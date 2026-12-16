import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AdminPricingTable } from "@/components/admin/AdminPricingTable";
import { requireAdminSession } from "@/lib/auth/session";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

export const dynamic = "force-dynamic";

export default async function AdminServicesPricingPage() {
  await requireAdminSession();
  const admin = createSupabaseAdminClient();

  const { data: tiers } = await admin
    .from("service_pricing")
    .select("id, tier_name, duration_minutes, price_paise, is_active, services(name)")
    .order("created_at", { ascending: true });

  const formatted = (tiers ?? []).map((t) => {
    const srv = Array.isArray(t.services) ? t.services[0] : t.services;
    return {
      id: t.id,
      tier_name: t.tier_name,
      duration_minutes: t.duration_minutes,
      price_paise: t.price_paise,
      is_active: t.is_active,
      serviceName: srv?.name || "Service",
    };
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="tracking-tight text-3xl font-semibold text-[#173D32]">
          Services &amp; Configurable Pricing
        </h1>
        <p className="text-sm text-[#565E59]">
          Adjust INR pricing tiers dynamically for Kanpur without redeploying code.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Active Pricing Tiers (₹ INR)</CardTitle>
        </CardHeader>
        <CardContent>
          <AdminPricingTable rows={formatted} />
        </CardContent>
      </Card>
    </div>
  );
}
