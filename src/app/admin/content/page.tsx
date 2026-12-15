import { AdminFaqManager } from "@/components/admin/AdminFaqManager";
import { requireAdminSession } from "@/lib/auth/session";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

export const dynamic = "force-dynamic";

export default async function AdminContentPage() {
  await requireAdminSession();
  const admin = createSupabaseAdminClient();

  const { data: faqs } = await admin
    .from("site_faqs")
    .select("*")
    .order("display_order", { ascending: true })
    .order("created_at", { ascending: false });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="tracking-tight text-3xl font-semibold text-[#0d0c22]">
          Website Content &amp; FAQs
        </h1>
        <p className="text-sm text-[#524b63]">
          Manage published frequently asked questions stored in PostgreSQL.
        </p>
      </div>

      <AdminFaqManager faqs={faqs ?? []} />
    </div>
  );
}
