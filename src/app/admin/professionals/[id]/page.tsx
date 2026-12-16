import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AdminProReviewActions } from "@/components/admin/AdminProReviewActions";
import { requireAdminSession } from "@/lib/auth/session";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

export const dynamic = "force-dynamic";

export default async function AdminProfessionalDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  await requireAdminSession();
  const admin = createSupabaseAdminClient();

  const [{ data: pro }, { data: docs }] = await Promise.all([
    admin
      .from("care_professionals")
      .select("*, users(full_name, email, phone)")
      .eq("id", id)
      .maybeSingle(),
    admin
      .from("professional_documents")
      .select("*")
      .eq("professional_id", id)
      .order("created_at", { ascending: false }),
  ]);

  if (!pro) notFound();
  const u = Array.isArray(pro.users) ? pro.users[0] : pro.users;

  return (
    <div className="space-y-6">
      <Link
        href="/admin/professionals"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#565E59] hover:text-[#173D32]"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to Care Partners</span>
      </Link>

      <Card>
        <CardHeader className="flex flex-row items-start justify-between gap-3">
          <div>
            <CardTitle className="text-3xl">{u?.full_name}</CardTitle>
            <p className="text-sm text-[#565E59] tabular-nums">
              {u?.email} · {u?.phone}
            </p>
          </div>
          <Badge variant="sage">{pro.service_category}</Badge>
        </CardHeader>
        <CardContent className="space-y-2 text-sm text-[#565E59]">
          <p>
            <strong className="text-[#173D32]">Qualifications:</strong>{" "}
            {pro.qualifications}
          </p>
          <p>
            <strong className="text-[#173D32]">Experience:</strong>{" "}
            {pro.experience_years} years
          </p>
          {pro.registration_number && (
            <p>
              <strong className="text-[#173D32]">Registration No:</strong>{" "}
              {pro.registration_number}
            </p>
          )}
          <p className="tabular-nums">
            <strong className="text-[#173D32]">Kanpur Service PINs:</strong>{" "}
            {(pro.service_pin_codes ?? []).join(", ")}
          </p>
          {pro.bio && (
            <p>
              <strong className="text-[#173D32]">Bio:</strong> {pro.bio}
            </p>
          )}
        </CardContent>
      </Card>

      <AdminProReviewActions
        professionalId={pro.id}
        currentStatus={pro.verification_status}
        documents={docs ?? []}
      />
    </div>
  );
}
