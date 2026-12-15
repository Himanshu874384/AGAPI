import { AdminComplaintsManager } from "@/components/admin/AdminComplaintsManager";
import { requireAdminSession } from "@/lib/auth/session";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

export const dynamic = "force-dynamic";

export default async function AdminComplaintsPage() {
  await requireAdminSession();
  const admin = createSupabaseAdminClient();

  const [{ data: complaints }, { data: supportRequests }] = await Promise.all([
    admin
      .from("complaints")
      .select("*")
      .order("created_at", { ascending: false }),
    admin
      .from("support_requests")
      .select("*")
      .order("created_at", { ascending: false }),
  ]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="tracking-tight text-3xl font-semibold text-[#0d0c22]">
          Complaints &amp; Support Queue
        </h1>
        <p className="text-sm text-[#524b63]">
          Track and resolve family complaints, cancellation queries, and contact
          inquiries.
        </p>
      </div>

      <AdminComplaintsManager
        complaints={complaints ?? []}
        supportRequests={supportRequests ?? []}
      />
    </div>
  );
}
