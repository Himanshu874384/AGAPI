import type { Metadata } from "next";
import { SectionHeader } from "@/components/ui/section-header";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms & Conditions for Home Elder Care",
  description:
    "Review the service scope, booking confirmation terms, clinical boundaries, and platform governance governing home elder-care coordination on AGAPI.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <div className="bg-[#F5F1E8] py-14 sm:py-16">
      <article className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-8">
        <SectionHeader
          as="h1"
          align="left"
          eyebrow="Platform Governance"
          title="Terms & Conditions"
          description="Key service scope terms for families and care partners using AGAPI. Final legal terms should be reviewed by counsel before commercial launch."
        />

        <div className="space-y-6 rounded-lg border border-[#DDD7CA] bg-[#FFFFFF] p-6 sm:p-8 text-[14px] text-[#565E59] leading-[1.65] agapi-card-shadow">
          <section className="space-y-2">
            <h2 className="font-heading text-[18px] font-semibold text-[#173D32]">
              1. Scope of AGAPI Services
            </h2>
            <p>
              AGAPI coordinates Nursing at Home, Physiotherapy at Home, Pathology
              Sample Collection (through authorized partner laboratories), and
              non-clinical Elderly Companionship. AGAPI does not provide virtual
              or in-person doctor consultations, emergency ambulance dispatch, or
              guaranteed medical recovery outcomes.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading text-[18px] font-semibold text-[#173D32]">
              2. Booking Review &amp; Confirmation
            </h2>
            <p>
              All booking requests submitted on AGAPI are subject to Kanpur
              operations review, PIN code eligibility, clinical scope assessment
              (where applicable), and verified professional availability prior to
              confirmation.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading text-[18px] font-semibold text-[#173D32]">
              3. Emergency Care Notice
            </h2>
            <p>
              AGAPI is a scheduled home-care coordination service and is not an
              emergency medical service. In urgent or life-threatening
              situations, families must contact local emergency services or a
              hospital immediately.
            </p>
          </section>
        </div>
      </article>
    </div>
  );
}
