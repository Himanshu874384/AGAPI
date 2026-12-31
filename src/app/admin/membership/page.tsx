import { AdminMembershipManager } from "@/components/admin/AdminMembershipManager";
import { requireAdminSession } from "@/lib/auth/session";
import { getLiveMembershipCatalog } from "@/lib/data/memberships";

export const dynamic = "force-dynamic";

export default async function AdminMembershipPage() {
  await requireAdminSession();
  const catalog = await getLiveMembershipCatalog(true);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="tracking-tight text-3xl font-semibold text-[#173D32]">
          Membership Plans &amp; Homepage Content
        </h1>
        <p className="text-sm text-[#565E59]">
          Control membership pricing, included visits, comparison matrix, popular
          badges, and homepage copy in real time.
        </p>
      </div>

      <AdminMembershipManager initialCatalog={catalog} />
    </div>
  );
}
