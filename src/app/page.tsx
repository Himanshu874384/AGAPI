import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check, MapPin } from "lucide-react";
import {
  FamilyUpdateIcon,
  KanpurPinIcon,
  TransparentRupeeIcon,
  VerifiedShieldIcon,
} from "@/components/brand/AgapiIcons";
import { PlatformHighlightsSlider } from "@/components/public/PlatformHighlightsSlider";
import { FaqAccordion } from "@/components/public/FaqAccordion";
import { ServiceAvailabilitySection } from "@/components/public/ServiceAvailabilitySection";
import { SampleTestimonialsSection } from "@/components/public/SampleTestimonialsSection";
import { FamilyCareCard, ServiceCard } from "@/components/public/ServiceCard";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { SectionHeader } from "@/components/ui/section-header";
import { BRAND } from "@/config/brand";
import { GENERAL_FAQS } from "@/config/faqs";
import {
  buildFaqJsonLd,
  buildLocalBusinessJsonLd,
  buildOrganizationJsonLd,
  buildPageMetadata,
  buildWebSiteJsonLd,
} from "@/lib/seo";
import {
  getLiveServiceAreas,
  getLiveServicesWithPricing,
} from "@/lib/data/services";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildPageMetadata({
  title: "AGAPI | Trusted Elder Care Services in India",
  absoluteTitle: "AGAPI | Trusted Elder Care Services in India",
  description:
    "AGAPI is building a trusted elder-care platform in India, connecting families with professional nursing, physiotherapy, diagnostic collection, and companionship services.",
  path: "/",
  keywords: [
    "Elder Care Services in India",
    "Home Care for Elderly Parents India",
    "Home Nursing Services India",
    "Physiotherapy at Home for Seniors",
    "Elderly Companionship Services India",
    "Elder Care Services in Kanpur",
  ],
});

const TRUST_PILLARS = [
  {
    icon: VerifiedShieldIcon,
    title: "Verified Care Professionals",
    description:
      "Every nurse, physiotherapist, lab partner, and companion passes administrator credential review prior to assignment.",
  },
  {
    icon: TransparentRupeeIcon,
    title: "Transparent INR Pricing",
    description:
      "Clear pricing tiers displayed upfront with human slot confirmation—never hidden fees or surprise charges.",
  },
  {
    icon: KanpurPinIcon,
    title: "City-Validated Coordination",
    description:
      "We only accept live bookings in cities where vetted teams operate (currently Kanpur, UP) as we expand across India.",
  },
  {
    icon: FamilyUpdateIcon,
    title: "Family Care Updates",
    description:
      "Timestamped check-in/check-out records and structured visit summaries keep adult children informed from any city or abroad.",
  },
] as const;

const CARE_GUIDE_LINKS = [
  {
    heading: "Nursing at Home",
    href: "/services/nursing-at-home",
    summary:
      "Qualified home nursing support for post-hospitalization recovery, vital signs monitoring, wound care, and prescribed medication administration.",
  },
  {
    heading: "Physiotherapy at Home",
    href: "/services/physiotherapy-at-home",
    summary:
      "Structured one-on-one home physiotherapy sessions focused on mobility, joint comfort, balance, and gentle age-appropriate rehabilitation.",
  },
  {
    heading: "Pathology Sample Collection",
    href: "/services/pathology-sample-collection",
    summary:
      "Calm, hygienic doorstep sample collection coordinated through authorized partner diagnostic laboratories with digital report notifications.",
  },
  {
    heading: "Elderly Companionship",
    href: "/services/elderly-companionship",
    summary:
      "Thoughtful non-clinical companionship—warm conversations, daily walks, reading, recreational activities, and help with family video calls.",
  },
] as const;

const HOW_IT_WORKS_STEPS = [
  {
    step: "01",
    title: "Check city availability",
    description:
      "Verify your parent's city or PIN code (currently active across Kanpur; more Indian cities launching soon).",
  },
  {
    step: "02",
    title: "Select care service",
    description:
      "Choose Nursing at Home, Physiotherapy, Partner Lab Collection, or Elderly Companionship.",
  },
  {
    step: "03",
    title: "Share parent details",
    description:
      "Add your parent's profile, local emergency contact, care notes, and preferred appointment slot.",
  },
  {
    step: "04",
    title: "Human coordination",
    description:
      "Our local operations coordinator confirms scheduling and assigns an admin-approved care partner.",
  },
  {
    step: "05",
    title: "Receive visit updates",
    description:
      "Follow check-in/check-out records and post-visit summaries from anywhere in India or abroad.",
  },
] as const;

export default async function HomePage() {
  const [liveServices, liveAreas] = await Promise.all([
    getLiveServicesWithPricing(),
    getLiveServiceAreas(),
  ]);

  const jsonLdScripts = [
    buildOrganizationJsonLd(),
    buildLocalBusinessJsonLd(liveServices),
    buildWebSiteJsonLd(),
    buildFaqJsonLd(GENERAL_FAQS),
  ];

  return (
    <>
      {jsonLdScripts.map((schema, idx) => (
        <script
          key={idx}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      {/* 1. HERO SECTION (India-Wide Positioning) */}
      <section className="bg-[#F5F1E8] border-b border-[#DDD7CA]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="flex items-center gap-2.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#7A6336]">
                <span className="h-px w-6 bg-[#B69A65]" aria-hidden="true" />
                <span>India-Wide Elder Care Platform · {BRAND.tagline}</span>
              </div>

              <h1 className="font-heading text-[34px] sm:text-[42px] lg:text-[46px] font-semibold leading-[1.15] text-[#173D32]">
                {BRAND.heroHeadline}
              </h1>

              <p className="text-[16px] text-[#565E59] leading-[1.65] max-w-xl">
                {BRAND.heroSupporting}
              </p>

              <ul className="space-y-2.5 pt-1 text-[14px] text-[#282D2A]">
                {[
                  "Built for Indian families coordinating parents' care from any city or abroad",
                  "Admin-verified nurses, physiotherapists, lab partners & companions",
                  "Currently serving Kanpur, Uttar Pradesh — expanding across India",
                ].map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded bg-[#DCE5DA] text-[#173D32]">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Button variant="primary" size="lg" asChild>
                  <Link href="/services">
                    <span>Explore Our Services</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <a href="#availability">Check Service Availability</a>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-2.5">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-[#DDD7CA] bg-[#DCE5DA]/40 agapi-card-shadow">
                <Image
                  src="/images/hero-family-care.jpg"
                  alt="Elderly Indian parents smiling comfortably at home with a compassionate caregiver"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 600px"
                  className="object-cover"
                />
              </div>
              <div className="flex items-center justify-between text-[12px] text-[#565E59]">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[#173D32]" />
                  <span>
                    Currently Serving: Kanpur, UP · Expanding across India
                  </span>
                </span>
                <Link
                  href="/elder-care/kanpur"
                  className="font-medium text-[#173D32] hover:underline"
                >
                  Kanpur guide →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. TRUST PILLARS */}
      <section className="bg-[#FFFFFF] border-b border-[#DDD7CA] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="font-heading text-[22px] sm:text-[26px] font-semibold text-[#173D32]">
              Why Families Across India Trust AGAPI
            </h2>
            <Link
              href="/about"
              className="text-[13px] font-medium text-[#173D32] hover:underline"
            >
              Read our mission →
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TRUST_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="flex items-start gap-3.5 rounded-lg border border-[#E8E3D9] bg-[#F5F1E8]/45 p-5"
                >
                  <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[#DCE5DA]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-heading text-[15px] font-semibold text-[#173D32]">
                      {pillar.title}
                    </h3>
                    <p className="text-[13px] text-[#565E59] leading-[1.55]">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. DEDICATED SERVICE AVAILABILITY SECTION */}
      <ServiceAvailabilitySection areas={liveAreas} />

      {/* 4. CORE SERVICES & FAMILY CARE CARDS (Platform-Wide Categories) */}
      <section className="bg-[#F5F1E8] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeader
              align="left"
              eyebrow="Core Care Categories"
              title="Dependable Home Care Across Five Pillars"
              description="Platform-wide service standards with transparent pricing, human oversight, and clear clinical boundaries—never offering doctor consultations."
            />
            <Button variant="outline" size="md" asChild>
              <Link href="/services">View All Services</Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {liveServices.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
            <FamilyCareCard />
            <div className="flex flex-col justify-between rounded-lg border border-[#C6D3C3] bg-[#DCE5DA]/60 p-6 space-y-5">
              <div className="space-y-3">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#173D32]">
                  Personalized Guidance
                </p>
                <h3 className="font-heading text-[22px] font-semibold text-[#173D32] leading-snug">
                  Not sure which care plan fits your parent&apos;s routine?
                </h3>
                <p className="text-[14px] text-[#282D2A] leading-[1.6]">
                  Tell our coordination team about your parent&apos;s mobility,
                  recovery stage, or daily companionship needs. We help
                  families structure dependable support.
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5 pt-2">
                <Button variant="primary" size="md" asChild>
                  <Link href="/contact">Speak With Our Team</Link>
                </Button>
                <Button variant="secondary" size="md" asChild>
                  <Link href="/book">Book Care</Link>
                </Button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 pt-4 md:grid-cols-2">
            {CARE_GUIDE_LINKS.map((item) => (
              <div
                key={item.href}
                className="rounded-lg border border-[#DDD7CA] bg-[#FFFFFF] p-6 space-y-2"
              >
                <h2 className="font-heading text-[18px] font-semibold text-[#173D32]">
                  <Link href={item.href} className="hover:underline">
                    {item.heading}
                  </Link>
                </h2>
                <p className="text-[14px] text-[#565E59] leading-[1.6]">
                  {item.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. INTERACTIVE FEATURE & PROCESS SHOWCASE */}
      <PlatformHighlightsSlider />

      {/* 6. HOW AGAPI WORKS */}
      <section className="bg-[#DCE5DA]/55 border-y border-[#C6D3C3] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeader
            eyebrow="Clear Process"
            title="How AGAPI Coordinates Every Visit"
            description="Five structured steps built for transparency and remote family peace of mind."
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {HOW_IT_WORKS_STEPS.map((item) => (
              <Card key={item.step} className="h-full">
                <CardContent className="p-5 space-y-3">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded bg-[#173D32] text-[12px] font-semibold text-[#FFFFFF] tabular-nums">
                    {item.step}
                  </span>
                  <h3 className="font-heading text-[16px] font-semibold text-[#173D32]">
                    {item.title}
                  </h3>
                  <p className="text-[13px] text-[#565E59] leading-[1.55]">
                    {item.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 7. DEV-ONLY TESTIMONIALS */}
      <SampleTestimonialsSection />

      {/* 8. FAQS */}
      <section className="bg-[#FFFFFF] border-t border-[#DDD7CA] py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
          <SectionHeader
            eyebrow="Common Questions"
            title="Frequently Asked Questions"
            description="Clear answers on platform scope, city availability, care partner vetting, and remote family updates."
          />

          <FaqAccordion items={GENERAL_FAQS} />

          <div className="text-center">
            <Button variant="outline" size="md" asChild>
              <Link href="/faq">View All Frequently Asked Questions</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* 9. CLOSING CTA BAND */}
      <section className="bg-[#F5F1E8] border-t border-[#DDD7CA] py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#7A6336]">
            {BRAND.name} · {BRAND.tagline}
          </p>
          <h2 className="font-heading text-[30px] sm:text-[38px] font-semibold text-[#173D32] leading-[1.18]">
            Give Your Loved Ones the Care They Deserve.
          </h2>
          <p className="text-[16px] text-[#565E59] max-w-xl mx-auto">
            Check service availability in your parent&apos;s city, start a care
            request, or speak directly with our family coordination team.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Button variant="primary" size="lg" asChild>
              <Link href="/book">
                <span>Book Care</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link href="/contact">Contact Care Team</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
