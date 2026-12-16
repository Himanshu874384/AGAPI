import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AvailabilityToggle } from "@/components/pro/AvailabilityToggle";
import { ProShell } from "@/components/pro/ProShell";
import { requireProfessionalSession } from "@/lib/auth/session";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function ProProfilePage() {
  const session = await requireProfessionalSession();
  const pro = session.professionalProfile!;
  const supabase = await createSupabaseServerClient();

  const { data: detail } = await supabase
    .from("care_professionals")
    .select("*")
    .eq("id", pro.id)
    .single();

  return (
    <ProShell
      fullName={session.fullName}
      verificationStatus={pro.verification_status}
    >
      <h1 className="tracking-tight text-3xl font-semibold text-[#173D32]">
        Care Partner Profile
      </h1>

      <AvailabilityToggle
        initialAvailable={Boolean(detail?.is_available)}
        isApproved={pro.verification_status === "approved"}
      />

      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Credentials &amp; Coverage</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm text-[#565E59]">
          <p>
            <strong className="text-[#173D32]">Category:</strong>{" "}
            {detail?.service_category}
          </p>
          <p>
            <strong className="text-[#173D32]">Qualifications:</strong>{" "}
            {detail?.qualifications}
          </p>
          <p>
            <strong className="text-[#173D32]">Experience:</strong>{" "}
            {detail?.experience_years} years
          </p>
          {detail?.registration_number && (
            <p>
              <strong className="text-[#173D32]">Registration No:</strong>{" "}
              {detail.registration_number}
            </p>
          )}
          <p className="tabular-nums">
            <strong className="text-[#173D32]">Service PIN Codes:</strong>{" "}
            {(detail?.service_pin_codes ?? []).join(", ")}
          </p>
          {detail?.bank_account_last4 && (
            <p className="tabular-nums">
              <strong className="text-[#173D32]">Payout Bank Ref:</strong>{" "}
              ••••{detail.bank_account_last4} ({detail.bank_ifsc})
            </p>
          )}
        </CardContent>
      </Card>
    </ProShell>
  );
}
