import { AdminServiceAreasManager } from "@/components/admin/AdminServiceAreasManager";
import { requireAdminSession } from "@/lib/auth/session";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

export const dynamic = "force-dynamic";

export default async function AdminServiceAreasPage() {
  await requireAdminSession();
  const admin = createSupabaseAdminClient();

  const { data: areas } = await admin
    .from("service_areas")
    .select("*")
    .order("city", { ascending: true })
    .order("pin_code", { ascending: true });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="tracking-tight text-3xl font-semibold text-[#0d0c22]">
          Service Areas &amp; City Coverage
        </h1>
        <p className="text-sm text-[#524b63]">
          Manage active Kanpur PIN codes and onboard additional Indian cities
          without rebuilding the platform.
        </p>
      </div>

      <AdminServiceAreasManager initialAreas={areas ?? []} />
    </div>
  );
}
