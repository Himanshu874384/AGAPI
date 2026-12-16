import Link from "next/link";
import { CheckCircle2, Clock, ShieldAlert } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ProShell } from "@/components/pro/ProShell";
import { requireProfessionalSession } from "@/lib/auth/session";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { VerificationStatus } from "@/types/domain";

export const dynamic = "force-dynamic";

export default async function ProVerificationStatusPage() {
  const session = await requireProfessionalSession();
  const supabase = await createSupabaseServerClient();

  const pro = session.professionalProfile!;
  const [{ data: proDetail }, { data: docs }] = await Promise.all([
    supabase
      .from("care_professionals")
      .select("verification_status, rejection_reason, verified_at")
      .eq("id", pro.id)
      .single(),
    supabase
      .from("professional_documents")
      .select("id, document_type, file_name, verification_status, rejection_reason, created_at")
      .eq("professional_id", pro.id)
      .order("created_at", { ascending: false }),
  ]);

  const status = (proDetail?.verification_status ??
    pro.verification_status) as VerificationStatus;

  return (
    <ProShell fullName={session.fullName} verificationStatus={status}>
      <h1 className="tracking-tight text-3xl font-semibold text-[#173D32]">
        Verification &amp; Onboarding Status
      </h1>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between gap-2">
            <CardTitle className="text-2xl">Application Review</CardTitle>
            <Badge
              variant={
                status === "approved"
                  ? "success"
                  : status === "rejected" || status === "suspended"
                    ? "error"
                    : "warning"
              }
            >
              {status.replace("_", " ")}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4 text-sm text-[#565E59]">
          {status === "approved" ? (
            <div className="flex items-start gap-2.5 text-[#173D32]">
              <CheckCircle2 className="h-5 w-5 shrink-0" />
              <p>
                Your profile is verified and approved. You can now receive and
                manage booking assignments in Kanpur.
              </p>
            </div>
          ) : status === "rejected" || status === "suspended" ? (
            <div className="flex items-start gap-2.5 text-[#173D32]">
              <ShieldAlert className="h-5 w-5 shrink-0" />
              <div>
                <p className="font-semibold">
                  Application status: {status.replace("_", " ")}
                </p>
                {proDetail?.rejection_reason && (
                  <p className="mt-1">{proDetail.rejection_reason}</p>
                )}
              </div>
            </div>
          ) : (
            <div className="flex items-start gap-2.5 text-[#102E26]">
              <Clock className="h-5 w-5 shrink-0" />
              <p>
                Your identity and qualification documents are currently under
                administrator review. Operational assignment features unlock once
                approved.
              </p>
            </div>
          )}

          <Button variant="outline" size="sm" asChild>
            <Link href="/pro/apply">Upload Additional Documents / Update</Link>
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Submitted Documents</CardTitle>
        </CardHeader>
        <CardContent>
          {!docs || docs.length === 0 ? (
            <p className="text-sm text-[#6E7671]">No documents uploaded yet.</p>
          ) : (
            <div className="divide-y divide-[#DDD7CA]">
              {docs.map((doc) => (
                <div
                  key={doc.id}
                  className="py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-sm"
                >
                  <div>
                    <p className="font-medium text-[#173D32]">
                      {doc.document_type} — {doc.file_name}
                    </p>
                    {doc.rejection_reason && (
                      <p className="text-xs text-[#173D32]">
                        Note: {doc.rejection_reason}
                      </p>
                    )}
                  </div>
                  <Badge
                    variant={
                      doc.verification_status === "verified"
                        ? "success"
                        : doc.verification_status === "rejected"
                          ? "error"
                          : "warning"
                    }
                  >
                    {doc.verification_status}
                  </Badge>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </ProShell>
  );
}
