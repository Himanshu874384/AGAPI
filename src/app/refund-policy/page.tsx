import type { Metadata } from "next";
import { SectionHeader } from "@/components/ui/section-header";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Refund & Cancellation Policy | Bookings",
  description:
    "Understand cancellation windows, rescheduling options, pre-confirmation full refunds, and transparent payment history tracking on AGAPI.",
  path: "/refund-policy",
});

export default function RefundPolicyPage() {
  return (
    <div className="bg-[#F5F1E8] py-14 sm:py-16">
      <article className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-8">
        <SectionHeader
          as="h1"
          align="left"
          eyebrow="Fair & Clear Policies"
          title="Refund & Cancellation Policy"
          description="Clear guidelines for rescheduling, cancellations, and refund tracking."
        />

        <div className="space-y-6 rounded-lg border border-[#DDD7CA] bg-[#FFFFFF] p-6 sm:p-8 text-[14px] text-[#565E59] leading-[1.65] agapi-card-shadow">
          <section className="space-y-2">
            <h2 className="font-heading text-[18px] font-semibold text-[#173D32]">
              1. Requests Not Yet Confirmed
            </h2>
            <p>
              Booking requests cancelled prior to operational confirmation or
              professional assignment incur zero cancellation charges. Any
              pre-paid amount is eligible for a full refund.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading text-[18px] font-semibold text-[#173D32]">
              2. Rescheduling &amp; Cancellations After Confirmation
            </h2>
            <p>
              Families may request rescheduling or cancellation through their
              dashboard or the Contact &amp; Support page. Refunds for approved
              cancellations are tracked transparently in your Payment History and
              returned to the original payment method per payment gateway
              timelines.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading text-[18px] font-semibold text-[#173D32]">
              3. Service Unavailability
            </h2>
            <p>
              If AGAPI is unable to confirm or fulfill a paid booking in your
              parent&apos;s Kanpur PIN code, the full paid amount is refunded.
            </p>
          </section>
        </div>
      </article>
    </div>
  );
}
