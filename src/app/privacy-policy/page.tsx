import type { Metadata } from "next";
import { SectionHeader } from "@/components/ui/section-header";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How AGAPI collects, protects, and minimizes personal and elder-care data.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-[#ffffff] py-14 sm:py-16">
      <article className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-8">
        <SectionHeader
          align="left"
          eyebrow="Trust & Data Protection"
          title="Privacy Policy"
          description="Structured for transparency, data minimization, and explicit family consent. Final legal wording should be reviewed by counsel prior to commercial launch."
        />

        <div className="space-y-6 rounded-[16px] border border-[#e7e7e9] bg-[#ffffff] p-6 sm:p-8 text-[14px] text-[#524b63] leading-[22px]">
          <section className="space-y-2">
            <h2 className="text-[18px] font-bold text-[#0d0c22]">
              1. Information We Collect
            </h2>
            <p>
              AGAPI collects only the details required to coordinate elder-care
              visits safely: family account contact details, elderly recipient
              names, age, Kanpur service address, mandatory emergency contacts,
              service instructions, and optional uploaded prescriptions for
              pathology or prescribed nursing support.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-[18px] font-bold text-[#0d0c22]">
              2. Access Controls &amp; Data Minimization
            </h2>
            <p>
              Care professionals only view booking and contact details required
              for bookings actively assigned to them by AGAPI operations.
              Verification documents and service attachments are stored in
              private, access-controlled storage buckets.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-[18px] font-bold text-[#0d0c22]">
              3. Consent &amp; Indian Data Protection Alignment
            </h2>
            <p>
              Explicit consent records are logged when registering an account,
              adding an elderly family member&apos;s profile, or requesting a
              service, supporting alignment with India&apos;s Digital Personal
              Data Protection (DPDP) principles.
            </p>
          </section>
        </div>
      </article>
    </div>
  );
}
