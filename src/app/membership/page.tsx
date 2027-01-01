import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, MessageCircle, Phone } from "lucide-react";
import { FaqAccordion } from "@/components/public/FaqAccordion";
import { MembershipPlansShowcase } from "@/components/public/MembershipPlansShowcase";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { SectionHeader } from "@/components/ui/section-header";
import { BRAND } from "@/config/brand";
import { getLiveMembershipCatalog } from "@/lib/data/memberships";
import { publicEnv } from "@/lib/env";
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildPageMetadata,
  SITE_URL,
} from "@/lib/seo";
import { formatINR } from "@/lib/utils";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildPageMetadata({
  title: "Elder Care Membership Plans | AGAPI Companion & Assisted Care",
  absoluteTitle: "Elder Care Membership Plans | AGAPI Monthly Senior Care",
  description:
    "Compare AGAPI's monthly elder-care memberships (Companion ₹4,999, Assisted Care ₹8,499, Complete Care ₹13,499) with companionship, nursing visits, and family updates.",
  path: "/membership",
  keywords: [
    "Elder Care Membership Plans India",
    "AGAPI Companion",
    "AGAPI Assisted Care",
    "AGAPI Complete Care",
    "Monthly Elderly Care Plans Kanpur",
  ],
});

export default async function MembershipPage() {
  const catalog = await getLiveMembershipCatalog(false);
  const telHref = `tel:${publicEnv.supportPhone.replace(/[^\d+]/g, "")}`;
  const waHref = `https://wa.me/${publicEnv.whatsappNumber.replace(/\D/g, "")}`;

  const offerCatalogJsonLd = {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    name: "AGAPI Monthly Elder Care Membership Plans",
    url: `${SITE_URL}/membership`,
    itemListElement: catalog.plans.map((plan) => ({
      "@type": "Offer",
      name: plan.name,
      description: plan.description,
      priceCurrency: "INR",
      price: String(Math.round(plan.monthlyPricePaise / 100)),
      url: `${SITE_URL}/membership#${plan.slug}`,
    })),
  };

  const jsonLdScripts = [
    buildBreadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Membership Plans", path: "/membership" },
    ]),
    offerCatalogJsonLd,
    buildFaqJsonLd(catalog.faqs),
  ];

  return (
    <div className="bg-[#F5F1E8]">
      {jsonLdScripts.map((schema, idx) => (
        <script
          key={idx}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      {/* Hero */}
      <section className="border-b border-[#DDD7CA] bg-[#F5F1E8] py-12 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-5 text-center">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center justify-center gap-2 text-[13px] font-medium text-[#565E59]"
          >
            <Link href="/" className="hover:text-[#173D32]">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#173D32]">Membership Plans</span>
          </nav>

          <h1 className="font-heading text-[34px] sm:text-[44px] font-semibold text-[#173D32] leading-[1.15]">
            AGAPI Monthly Elder-Care Memberships
          </h1>

          <p className="text-[16px] text-[#565E59] leading-[1.65] max-w-2xl mx-auto">
            {catalog.settings.sectionSupportingText} Currently available for
            households in{" "}
            <Link
              href="/elder-care/kanpur"
              className="text-[#173D32] font-medium underline"
            >
              Kanpur, Uttar Pradesh
            </Link>{" "}
            as we expand across India.
          </p>
        </div>
      </section>

      {/* Plans Grid + Comparison Table + Every Visit Has a Purpose + 90-min FAQ */}
      <MembershipPlansShowcase catalog={catalog} mode="fullpage" />

      {/* Detailed Plan Breakdown Cards */}
      <section className="bg-[#FFFFFF] border-b border-[#DDD7CA] py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-8">
          <SectionHeader
            eyebrow="Detailed Breakdown"
            title="Inside Each Membership Plan"
            description="Review visit frequencies, durations, nursing arrangements, and coordinator touchpoints per plan."
          />

          <div className="space-y-6">
            {catalog.plans.map((plan) => (
              <Card
                key={plan.id || plan.slug}
                id={plan.slug}
                className={`scroll-mt-24 ${
                  plan.isPopular ? "border-2 border-[#B69A65]" : ""
                }`}
              >
                <CardContent className="p-6 sm:p-8 space-y-5">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-[#E8E3D9] pb-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2.5 flex-wrap">
                        <h2 className="font-heading text-[24px] font-semibold text-[#173D32]">
                          {plan.name}
                        </h2>
                        {(plan.isPopular || plan.badgeLabel) && (
                          <Badge variant={plan.isPopular ? "gold" : "sage"}>
                            {plan.badgeLabel || "MOST POPULAR"}
                          </Badge>
                        )}
                      </div>
                      <p className="text-[14px] text-[#565E59]">{plan.description}</p>
                    </div>
                    <div className="text-left sm:text-right shrink-0">
                      <p className="font-heading text-[28px] font-semibold text-[#173D32] tabular-nums">
                        {formatINR(plan.monthlyPricePaise)}
                        <span className="text-[14px] font-normal text-[#565E59]">
                          {plan.billingPeriodLabel}
                        </span>
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 text-[13px]">
                    <div className="rounded-md bg-[#F5F1E8]/70 p-3.5">
                      <p className="text-[#6E7671] font-medium">Companionship</p>
                      <p className="font-semibold text-[#173D32] mt-0.5 tabular-nums">
                        {plan.companionshipSessionsCount} ×{" "}
                        {plan.companionshipSessionMinutes}-min sessions
                      </p>
                    </div>
                    <div className="rounded-md bg-[#F5F1E8]/70 p-3.5">
                      <p className="text-[#6E7671] font-medium">Nursing Support</p>
                      <p className="font-semibold text-[#173D32] mt-0.5">
                        {plan.nursingSupportSummary ||
                          (plan.nursingVisitsCount > 0
                            ? `${plan.nursingVisitsCount} × ${plan.nursingVisitMinutes}-min visits`
                            : "Available separately")}
                      </p>
                    </div>
                    <div className="rounded-md bg-[#F5F1E8]/70 p-3.5">
                      <p className="text-[#6E7671] font-medium">Extended Shift</p>
                      <p className="font-semibold text-[#173D32] mt-0.5">
                        {plan.extendedShiftSummary || "Optional add-on"}
                      </p>
                    </div>
                    <div className="rounded-md bg-[#F5F1E8]/70 p-3.5">
                      <p className="text-[#6E7671] font-medium">Coordinator &amp; Updates</p>
                      <p className="font-semibold text-[#173D32] mt-0.5">
                        {plan.coordinatorVisitsCount} home visit ·{" "}
                        {plan.familyUpdatesSummary}
                      </p>
                    </div>
                  </div>

                  <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2 text-[14px] text-[#282D2A]">
                    {plan.includedItems.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check className="h-4 w-4 text-[#173D32] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-3 pt-1">
                    <Button variant="primary" size="md" asChild>
                      <Link
                        href={`/contact?plan=${encodeURIComponent(plan.name)}`}
                      >
                        <span>{plan.ctaLabel}</span>
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </Button>
                    <Button variant="outline" size="md" asChild>
                      <Link href="/book">Book a Single Visit Instead</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Eligibility, Limitations & Terms */}
      <section className="bg-[#DCE5DA]/45 border-b border-[#C6D3C3] py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-8">
          <SectionHeader
            eyebrow="Eligibility & Terms"
            title="Clear Scope, Limitations &amp; Plan Flexibility"
            description="Transparent rules so your family always knows how monthly visits, nursing support, and cancellations work."
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <Card className="bg-[#FFFFFF]">
              <CardContent className="p-6 space-y-3 text-[14px] text-[#565E59] leading-[1.6]">
                <h3 className="font-heading text-[18px] font-semibold text-[#173D32]">
                  Geographic Eligibility &amp; Scheduling
                </h3>
                <p>
                  Monthly AGAPI memberships are currently active for senior
                  households residing within serviceable PIN codes in{" "}
                  <Link
                    href="/elder-care/kanpur"
                    className="text-[#173D32] font-medium underline"
                  >
                    Kanpur, Uttar Pradesh
                  </Link>
                  . Preferred visit windows are confirmed manually by your
                  dedicated care coordinator.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-[#FFFFFF]">
              <CardContent className="p-6 space-y-3 text-[14px] text-[#565E59] leading-[1.6]">
                <h3 className="font-heading text-[18px] font-semibold text-[#173D32]">
                  Clinical Boundaries &amp; Longer Shifts
                </h3>
                <p>
                  Nursing procedures depend on clinical assessment, valid
                  written prescriptions where required, and nursing scope of
                  practice. Elders requiring continuous 24/7 bedside monitoring
                  need extended shift arrangements rather than 90-minute visits.
                  AGAPI does not offer doctor consultations.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-[#FFFFFF]">
              <CardContent className="p-6 space-y-3 text-[14px] text-[#565E59] leading-[1.6]">
                <h3 className="font-heading text-[18px] font-semibold text-[#173D32]">
                  Plan Switching &amp; Visit Rollover Policy
                </h3>
                <p>
                  Your family can adjust or upgrade membership tiers before each
                  monthly cycle as your parent&apos;s recovery evolves. Included
                  monthly visits are scheduled within the active cycle with
                  advance coordinator rescheduling.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-[#FFFFFF]">
              <CardContent className="p-6 space-y-3 text-[14px] text-[#565E59] leading-[1.6]">
                <h3 className="font-heading text-[18px] font-semibold text-[#173D32]">
                  Cancellations &amp; Platform Policies
                </h3>
                <p>
                  Review our{" "}
                  <Link
                    href="/refund-policy"
                    className="text-[#173D32] font-medium underline"
                  >
                    Cancellation &amp; Refund Policy
                  </Link>{" "}
                  and{" "}
                  <Link
                    href="/terms"
                    className="text-[#173D32] font-medium underline"
                  >
                    Terms &amp; Conditions
                  </Link>{" "}
                  anytime, or speak directly with our coordinator before enrolling.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Membership FAQs */}
      <section className="bg-[#F5F1E8] border-b border-[#DDD7CA] py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
          <SectionHeader
            eyebrow="Membership FAQs"
            title="Questions Families Ask About Memberships"
            description="Everything you need to know about visit schedules, nursing scope, and starting care for your parents."
          />
          <FaqAccordion items={catalog.faqs} />
        </div>
      </section>

      {/* Enquiry & Contact CTA */}
      <section className="bg-[#102E26] text-[#F5F1E8] py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#B69A65]">
            {BRAND.name} · {BRAND.tagline}
          </p>
          <h2 className="font-heading text-[28px] sm:text-[36px] font-semibold text-[#FFFFFF]">
            Let&apos;s Find the Right Care for Your Loved Ones.
          </h2>
          <p className="text-[15px] text-[#DCE5DA] max-w-xl mx-auto">
            Have questions about plan customization, Kanpur PIN codes, or parent
            onboarding? Reach our coordination team directly.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Button variant="accent" size="lg" asChild>
              <Link href="/contact">
                <span>Talk to AGAPI</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-[#F5F1E8]/40 text-[#F5F1E8] hover:bg-[#173D32] tabular-nums"
              asChild
            >
              <a href={telHref}>
                <Phone className="h-4 w-4" />
                <span>{publicEnv.supportPhone}</span>
              </a>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-[#F5F1E8]/40 text-[#F5F1E8] hover:bg-[#173D32]"
              asChild
            >
              <a href={waHref} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp Coordinator</span>
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
