import type { Metadata } from "next";
import { SectionHeader } from "@/components/ui/section-header";
import { ProApplicationForm } from "@/components/pro/ProApplicationForm";
import { getSessionContext } from "@/lib/auth/session";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildPageMetadata({
  title: "Apply as a Care Partner",
  description:
    "Submit your application and credentials to join AGAPI's elder-care network in Kanpur.",
  path: "/pro/apply",
  noIndex: true,
});

export default async function ProApplyPage() {
  const session = await getSessionContext();
  const supabase = await createSupabaseServerClient();

  const { data: areas } = await supabase
    .from("service_areas")
    .select("locality_name, pin_code")
    .eq("is_active", true)
    .order("pin_code", { ascending: true });

  return (
    <div className="bg-[#F5F1E8] py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-10">
        <SectionHeader
          as="h1"
          eyebrow="Kanpur Care Partner Onboarding"
          title="Join AGAPI's Trusted Care Network"
          description="Apply as a nurse, physiotherapist, pathology collection partner, or elderly companion. Every application is verified by our team before approval."
        />

        <ProApplicationForm
          isAuthenticated={Boolean(session)}
          authUserId={session?.authUserId}
          defaultName={session?.fullName ?? ""}
          defaultEmail={session?.email ?? ""}
          defaultPhone={session?.phone ?? ""}
          kanpurAreas={areas ?? []}
        />
      </div>
    </div>
  );
}
