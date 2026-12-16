import Link from "next/link";
import { ArrowRight, ClipboardCheck, HeartHandshake, ShieldCheck } from "lucide-react";
import {
  FamilyUpdateIcon,
  KanpurPinIcon,
  TransparentRupeeIcon,
  VerifiedShieldIcon,
} from "@/components/brand/AgapiIcons";
import { PromoBanner } from "@/components/layout/PromoBanner";
import { HomeHeroAndDiscovery } from "@/components/public/HomeHeroAndDiscovery";
import { PlatformHighlightsSlider } from "@/components/public/PlatformHighlightsSlider";
import { FaqAccordion } from "@/components/public/FaqAccordion";
import { KanpurPinChecker } from "@/components/public/KanpurPinChecker";
import { SampleTestimonialsSection } from "@/components/public/SampleTestimonialsSection";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { SectionHeader } from "@/components/ui/section-header";
import { BRAND } from "@/config/brand";
import { GENERAL_FAQS } from "@/config/faqs";
import { publicEnv } from "@/lib/env";
import {
  getLiveServiceAreas,
  getLiveServicesWithPricing,
} from "@/lib/data/services";

export const dynamic = "force-dynamic";

const TRUST_PILLARS = [
  {
    icon: VerifiedShieldIcon,
    title: "Verified Care Professionals",
    description:
      "Every nurse, physiotherapist, lab partner, and companion undergoes admin document review before assignment.",
  },
  {
    icon: TransparentRupeeIcon,
    title: "Transparent INR Pricing",
    description:
      "Clear Kanpur launch pricing tiers shown upfront—no opaque markups or surprise fees.",
  },
  {
    icon: KanpurPinIcon,
    title: "Dedicated Kanpur Support",
    description:
      "Real Kanpur human coordination confirming every slot and aligning parent preferences before visits.",
  },
  {
    icon: FamilyUpdateIcon,
    title: "Family Care Updates",
    description:
      "Timestamped check-in/check-out logs and visit observations delivered to your family dashboard.",
  },
] as const;

const HOW_IT_WORKS_STEPS = [
  {
    step: "01",
    title: "Select the service",
    description:
      "Choose Home Nursing, Physiotherapy, Partner Lab Sample Collection, or Elderly Companionship.",
  },
  {
    step: "02",
    title: "Share requirements",
    description:
      "Add your parent's profile, emergency contact, care notes, and Kanpur residential address.",
  },
  {
    step: "03",
    title: "Pick preferred slot",
    description:
      "Choose a convenient date and morning, afternoon, or shift window around your parent's routine.",
  },
  {
    step: "04",
    title: "AGAPI coordinates",
    description:
      "Our Kanpur operations team reviews the request, confirms availability, and assigns a verified partner.",
  },
  {
    step: "05",
    title: "Receive updates",
    description:
      "Track check-in/out records and read post-visit care summaries from any city or country.",
  },
] as const;

const WHY_AGAPI = [
  {
    icon: ShieldCheck,
    title: "Admin-Verified Care Partners",
    description:
      "Applicants are never auto-approved; identity and qualification documents are checked before assignment.",
  },
  {
    icon: ClipboardCheck,
    title: "Manual Kanpur Confirmation",
    description:
      "Every launch booking is reviewed personally so schedules and expectations match smoothly.",
  },
  {
    icon: HeartHandshake,
    title: "Built for Distant Families",
    description:
      "Manage separate profiles for both parents from anywhere in India or abroad in one calm workspace.",
  },
] as const;

export default async function HomePage() {
  const [liveServices, liveAreas] = await Promise.all([
    getLiveServicesWithPricing(),
    getLiveServiceAreas(),
  ]);

  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: BRAND.name,
    url: publicEnv.siteUrl,
    description: BRAND.heroSupporting,
    areaServed: {
      "@type": "City",
      name: "Kanpur",
      containedInPlace: { "@type": "State", name: "Uttar Pradesh" },
    },
    slogan: BRAND.tagline,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />

      <PromoBanner />

      <HomeHeroAndDiscovery services={liveServices} serviceAreas={liveAreas} />

      {/* TRUST STRIP (Theme-Aligned Dual-Tone Vector Icons) */}
      <section className="border-t border-[#e7e7e9] bg-[#ffffff] py-14">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-[72px]">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {TRUST_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-[12px] border border-[#e7e7e9] bg-[#faf9fb] p-5 space-y-2.5"
                >
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#fdedf3]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h2 className="text-[16px] font-bold leading-[17px] text-[#0d0c22]">
                    {pillar.title}
                  </h2>
                  <p className="text-[14px] text-[#524b63] leading-[20px]">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* PLATFORM HIGHLIGHTS INTERACTIVE SLIDESHOW */}
      <PlatformHighlightsSlider />

      {/* KANPUR PIN CHECKER */}
      <section className="bg-[#ffffff] py-14 border-t border-[#e7e7e9]">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-[72px]">
          <KanpurPinChecker areas={liveAreas} />
        </div>
      </section>

      {/* HOW AGAPI WORKS */}
      <section
        id="how-it-works"
        className="border-t border-[#e7e7e9] bg-[#faf9fb] py-16"
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-[72px] space-y-10">
          <SectionHeader
            eyebrow="5-Step Coordination"
            title="How AGAPI Works"
            description="Every booking follows a calm, transparent sequence from request to family update."
          />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {HOW_IT_WORKS_STEPS.map((item) => (
              <Card key={item.step} className="bg-[#ffffff] h-full">
                <CardContent className="p-5 space-y-3">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#0d0c22] text-[12px] font-bold text-[#ffffff] tabular-nums">
                    {item.step}
                  </span>
                  <h3 className="text-[16px] font-bold text-[#0d0c22]">
                    {item.title}
                  </h3>
                  <p className="text-[14px] text-[#524b63] leading-[20px]">
                    {item.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAMILY-FIRST & WHY AGAPI */}
      <section className="border-t border-[#e7e7e9] bg-[#ffffff] py-16">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-[72px] space-y-12">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-4">
              <Badge variant="pro-plus">Distance &amp; Care</Badge>
              <h2 className="text-[28px] sm:text-[36px] font-semibold leading-[1.18] text-[#0d0c22]">
                Distance Should Never Mean a Lack of Care.
              </h2>
              <p className="text-[16px] text-[#524b63] leading-[22px]">
                {BRAND.coreMessage} Manage separate profiles for both parents,
                track check-in/check-out attendance, and read verified visit
                observations from anywhere.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <Button variant="primary" size="lg" asChild>
                  <Link href="/book">
                    Start a Care Request
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link href="/about">Our Story</Link>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 gap-4 sm:grid-cols-3 lg:grid-cols-1">
              {WHY_AGAPI.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex items-start gap-3.5 rounded-[12px] border border-[#e7e7e9] bg-[#ffffff] p-4"
                  >
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#fdedf3] text-[#ea4c89]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div>
                      <h3 className="text-[15px] font-bold text-[#0d0c22]">
                        {item.title}
                      </h3>
                      <p className="text-[13px] text-[#524b63] mt-0.5 leading-[19px]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* DEV-ONLY SAMPLE TESTIMONIALS */}
      <SampleTestimonialsSection />

      {/* FAQ SECTION */}
      <section className="border-t border-[#e7e7e9] bg-[#faf9fb] py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
          <SectionHeader
            eyebrow="Common Questions"
            title="Clarity Before You Book"
            description="Transparent answers about service scope, Kanpur coordination, and care partner verification."
          />

          <FaqAccordion items={GENERAL_FAQS} />

          <div className="text-center">
            <Button variant="outline" size="md" asChild>
              <Link href="/faq">View All FAQs</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* FINAL CTA BAND */}
      <section className="bg-[#ffffff] py-16">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-[72px]">
          <div className="rounded-[32px] bg-[#fdedf3] px-6 py-16 text-center space-y-5">
            <p className="text-[12px] font-bold uppercase tracking-[1px] text-[#3a3546]">
              {BRAND.name} · {BRAND.tagline}
            </p>
            <h2 className="text-[32px] sm:text-[42px] font-semibold leading-[1.15] text-[#000000]">
              Give Your Loved Ones the Care They Deserve.
            </h2>
            <p className="text-[16px] text-[#524b63] max-w-xl mx-auto">
              Request home nursing, physiotherapy, partner lab collection, or
              elderly companionship in Kanpur.
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <Button variant="primary" size="lg" asChild>
                <Link href="/book">
                  Book a Service
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="/contact">Contact Support</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
