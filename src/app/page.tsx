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
import { KanpurPinChecker } from "@/components/public/KanpurPinChecker";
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
  title: "Elder Care Services in Kanpur",
  absoluteTitle: "Elder Care Services in Kanpur | AGAPI Senior Citizen Care",
  description:
    "Trusted elder care & senior citizen care services in Kanpur. AGAPI coordinates home nursing, physiotherapy, lab sample collection, and companionship.",
  path: "/",
  keywords: [
    "Elder Care Services in Kanpur",
    "Elderly Care Services in Kanpur",
    "Senior Citizen Care in Kanpur",
    "Home Care Services for Elderly in Kanpur",
    "Nursing Services at Home in Kanpur",
    "Physiotherapy at Home in Kanpur",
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
      "Clear Kanpur launch pricing tiers shown upfront—with zero hidden booking fees.",
  },
  {
    icon: KanpurPinIcon,
    title: "Human Kanpur Coordination",
    description:
      "Our local team reviews each booking personally to confirm timing and care expectations.",
  },
  {
    icon: FamilyUpdateIcon,
    title: "Family Care Updates",
    description:
      "Timestamped check-in/check-out records and visit observations shared directly in your dashboard.",
  },
] as const;

const CARE_GUIDE_LINKS = [
  {
    heading: "Home Nursing for Senior Citizens",
    href: "/services/nursing-at-home",
    summary:
      "Post-hospitalization nursing care, vital signs tracking, wound dressing, and prescribed medication support in Kanpur homes.",
  },
  {
    heading: "Physiotherapy at Home in Kanpur",
    href: "/services/physiotherapy-at-home",
    summary:
      "Guided mobility sessions, joint stiffness relief, balance training, and post-surgical rehabilitation inside familiar surroundings.",
  },
  {
    heading: "Pathology Sample Collection at Home",
    href: "/services/pathology-sample-collection",
    summary:
      "Doorstep sample collection coordinated strictly through authorized partner diagnostic laboratories with digital report delivery.",
  },
  {
    heading: "Compassionate Companionship for Elderly Parents",
    href: "/services/elderly-companionship",
    summary:
      "Warm non-clinical company—conversations, walks, reading, recreational activities, and help staying connected with family.",
  },
] as const;

const HOW_IT_WORKS_STEPS = [
  {
    step: "01",
    title: "Select the service",
    description:
      "Choose Home Nursing, Physiotherapy, Partner Lab Collection, or Elderly Companionship.",
  },
  {
    step: "02",
    title: "Share requirements",
    description:
      "Add your parent's profile, emergency contact, care instructions, and Kanpur address.",
  },
  {
    step: "03",
    title: "Choose appointment",
    description:
      "Select a preferred date and time window tailored to your parent's comfort.",
  },
  {
    step: "04",
    title: "AGAPI coordinates",
    description:
      "Our Kanpur coordinator confirms availability and assigns an admin-approved professional.",
  },
  {
    step: "05",
    title: "Receive updates",
    description:
      "Track attendance logs and post-visit summaries from anywhere in India or abroad.",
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

      {/* 1. HERO SECTION */}
      <section className="bg-[#F5F1E8] border-b border-[#DDD7CA]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="flex items-center gap-2.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#7A6336]">
                <span className="h-px w-6 bg-[#B69A65]" aria-hidden="true" />
                <span>Kanpur, Uttar Pradesh · {BRAND.tagline}</span>
              </div>

              <h1 className="font-heading text-[34px] sm:text-[42px] lg:text-[46px] font-semibold leading-[1.15] text-[#173D32]">
                Elder Care &amp; Senior Citizen Care Services in Kanpur
              </h1>

              <p className="text-[16px] text-[#565E59] leading-[1.65] max-w-xl">
                <strong className="font-medium text-[#282D2A]">
                  {BRAND.heroHeadline}
                </strong>{" "}
                {BRAND.heroSupporting}
              </p>

              <ul className="space-y-2.5 pt-1 text-[14px] text-[#282D2A]">
                {[
                  "Admin-verified home nurses, physiotherapists, lab partners & companions",
                  "Structured family updates & timestamped visit accountability",
                  "Coordinated in Kanpur homes (AGAPI does not offer doctor consults)",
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
                  <Link href="/book">
                    <span>Book a Service</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link href="/elder-care-kanpur">Explore Care in Kanpur</Link>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-2.5">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-[#DDD7CA] bg-[#DCE5DA]/40 agapi-card-shadow">
                <Image
                  src="/images/hero-family-care.jpg"
                  alt="Elderly Indian couple smiling warmly in their Kanpur home living room with an attentive caregiver"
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
                    Serving 14 Kanpur localities · {BRAND.tagline}
                  </span>
                </span>
                <Link
                  href="/services"
                  className="font-medium text-[#173D32] hover:underline"
                >
                  Explore all services →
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
              Why Families Across Kanpur Trust AGAPI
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

      {/* 3. CORE SERVICES & FAMILY CARE CARDS */}
      <section className="bg-[#F5F1E8] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeader
              align="left"
              eyebrow="Our Services in Kanpur"
              title="Premium Elder Care Services"
              description="Clear clinical boundaries, upfront Kanpur INR pricing, and dependable senior citizen care inside your parent's home."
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
                  Tell our Kanpur coordination team about your parent&apos;s
                  mobility, recovery stage, or daily companionship needs. We
                  will help structure the right visit schedule.
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5 pt-2">
                <Button variant="primary" size="md" asChild>
                  <Link href="/contact">Speak With Our Team</Link>
                </Button>
                <Button variant="secondary" size="md" asChild>
                  <Link href="/elder-care-kanpur">Kanpur Care Guide</Link>
                </Button>
              </div>
            </div>
          </div>

          {/* Dedicated Semantic H2 Summaries for Crawlers & Skimming Families */}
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

      {/* 4. INTERACTIVE FEATURE & PROCESS SHOWCASE */}
      <PlatformHighlightsSlider />

      {/* 5. HOW AGAPI WORKS */}
      <section className="bg-[#DCE5DA]/55 border-y border-[#C6D3C3] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeader
            eyebrow="Clear Process"
            title="How AGAPI Coordinates Every Visit"
            description="Five structured steps from your request to the update you receive after the visit."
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

      {/* 6. KANPUR PIN CHECKER */}
      <section className="bg-[#F5F1E8] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-5">
          <KanpurPinChecker areas={liveAreas} />
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between text-[13px] text-[#565E59] px-1">
            <p>
              Active Kanpur coverage:{" "}
              <span className="text-[#282D2A] font-medium">
                {liveAreas.map((a) => a.localityName).join(", ")}
              </span>
            </p>
            <Link
              href="/elder-care-kanpur"
              className="font-medium text-[#173D32] hover:underline shrink-0"
            >
              View full Kanpur PIN directory →
            </Link>
          </div>
        </div>
      </section>

      {/* 7. DEV-ONLY TESTIMONIALS (Strictly hidden in production) */}
      <SampleTestimonialsSection />

      {/* 8. FAQS */}
      <section className="bg-[#FFFFFF] border-t border-[#DDD7CA] py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
          <SectionHeader
            eyebrow="Common Questions"
            title="Frequently Asked Questions About Elder Care in Kanpur"
            description="Straightforward answers about service scope, Kanpur coordination, and care partner verification."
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
            Start a care request in minutes or speak with our Kanpur coordination
            team to plan dependable support for your parents.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Button variant="primary" size="lg" asChild>
              <Link href="/book">
                <span>Book a Service</span>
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
