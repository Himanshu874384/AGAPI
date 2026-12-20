import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, MapPin, ShieldCheck } from "lucide-react";
import { FaqAccordion } from "@/components/public/FaqAccordion";
import { KanpurPinChecker } from "@/components/public/KanpurPinChecker";
import { ServiceCard } from "@/components/public/ServiceCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SectionHeader } from "@/components/ui/section-header";
import { BRAND } from "@/config/brand";
import { GENERAL_FAQS } from "@/config/faqs";
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildLocalBusinessJsonLd,
  buildPageMetadata,
} from "@/lib/seo";
import {
  getLiveServiceAreas,
  getLiveServicesWithPricing,
} from "@/lib/data/services";
import { publicEnv } from "@/lib/env";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildPageMetadata({
  title: "Elder Care Services in Kanpur | AGAPI Operational City",
  absoluteTitle: "Elder Care Services in Kanpur | AGAPI — Nursing & Senior Care",
  description:
    "AGAPI's currently operational launch city: Elder Care Services in Kanpur including Nursing at Home, Physiotherapy at Home, Partner Pathology & Elderly Companionship.",
  path: "/elder-care/kanpur",
  keywords: [
    "Elder Care Services in Kanpur",
    "Nursing at Home in Kanpur",
    "Physiotherapy at Home in Kanpur",
    "Senior Citizen Care in Kanpur",
    "Elderly Companionship in Kanpur",
  ],
});

const KANPUR_SUPPORT_PILLARS = [
  {
    title: "For Parents Living Independently in Kanpur",
    body: "Senior citizens across Civil Lines, Swaroop Nagar, Kakadeo, Kalyanpur, Kidwai Nagar, and nearby localities receive respectful support inside their own home—without rushed clinic queues.",
  },
  {
    title: "For Working Children Across India or Abroad",
    body: "Adult children living in Delhi NCR, Bengaluru, Mumbai, or overseas can manage separate profiles for both parents, schedule visits, and read timestamped care updates remotely.",
  },
  {
    title: "Verified Professionals & Human Oversight",
    body: "Every booking in Kanpur is personally reviewed by our operations coordinator, and every nurse, physiotherapist, lab partner, and companion passes credential verification first.",
  },
] as const;

export default async function ElderCareKanpurCityPage() {
  const [liveServices, liveAreas] = await Promise.all([
    getLiveServicesWithPricing(),
    getLiveServiceAreas(),
  ]);

  const jsonLdScripts = [
    buildBreadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Elder Care Services in Kanpur", path: "/elder-care/kanpur" },
    ]),
    buildLocalBusinessJsonLd(liveServices),
    buildFaqJsonLd(GENERAL_FAQS),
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
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-[13px] font-medium text-[#565E59] mb-6"
          >
            <Link href="/" className="hover:text-[#173D32]">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/services" className="hover:text-[#173D32]">
              Services
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#173D32]">Kanpur, Uttar Pradesh</span>
          </nav>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="flex flex-wrap items-center gap-2.5">
                <Badge variant="success">Status: Currently Serving</Badge>
                <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#7A6336]">
                  Kanpur, Uttar Pradesh · Launch City
                </span>
              </div>
              <h1 className="font-heading text-[34px] sm:text-[42px] font-semibold text-[#173D32] leading-[1.15]">
                Elder Care Services in Kanpur for Senior Citizens &amp; Families
              </h1>
              <p className="text-[16px] text-[#565E59] leading-[1.65]">
                As part of AGAPI&apos;s India-wide elder-care platform,{" "}
                <strong className="font-medium text-[#282D2A]">
                  Kanpur, Uttar Pradesh is our currently operational city
                </strong>
                . Families can book Nursing at Home in Kanpur, Physiotherapy at
                Home in Kanpur, partner lab Pathology Sample Collection, and
                Elderly Companionship in Kanpur today.
              </p>
              <ul className="space-y-2 text-[14px] text-[#282D2A]">
                {[
                  "Active coverage across Kanpur PIN codes (208001–208027)",
                  "Clear INR pricing with human slot confirmation before assignment",
                  "Focused strictly on home care (no virtual or in-person doctor consults)",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded bg-[#DCE5DA] text-[#173D32]">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-3 pt-2">
                <Button variant="primary" size="lg" asChild>
                  <Link href="/book">
                    <span>Book Care in Kanpur</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link href="/contact">Contact Kanpur Team</Link>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-[#DDD7CA] bg-[#DCE5DA]/40 agapi-card-shadow">
                <Image
                  src="/images/hero-family-care.jpg"
                  alt="Senior citizen couple in Kanpur smiling at home with an attentive caregiver"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 600px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Available in Kanpur */}
      <section className="bg-[#FFFFFF] border-b border-[#DDD7CA] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeader
            eyebrow="Operational in Kanpur"
            title="Senior Citizen Care in Kanpur"
            description="Select any core service below to view detailed inclusions, qualification standards, and current launch pricing in Kanpur."
          />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {liveServices.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* How AGAPI Supports Parents & Families */}
      <section className="bg-[#F5F1E8] border-b border-[#DDD7CA] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeader
            eyebrow="How We Support Families"
            title="Nursing, Physiotherapy &amp; Elderly Companionship in Kanpur"
            description="Built for families across India coordinating reliable care for parents residing in Kanpur."
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {KANPUR_SUPPORT_PILLARS.map((pillar) => (
              <Card key={pillar.title}>
                <CardHeader>
                  <CardTitle>
                    <h3 className="text-[18px]">{pillar.title}</h3>
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-[14px] text-[#565E59] leading-[1.6]">
                  {pillar.body}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Kanpur Service Areas & PIN Checker */}
      <section className="bg-[#DCE5DA]/50 border-b border-[#C6D3C3] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-2 max-w-2xl">
            <h2 className="font-heading text-[26px] sm:text-[32px] font-semibold text-[#173D32]">
              Active Operational Service Areas in Kanpur
            </h2>
            <p className="text-[14px] text-[#565E59]">
              Kanpur, Uttar Pradesh is currently AGAPI&apos;s active launch city.
              Verify your parent&apos;s Kanpur PIN code below or reach out if
              their colony is outside these zones.
            </p>
          </div>

          <KanpurPinChecker areas={liveAreas} />

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {liveAreas.map((area) => (
              <div
                key={`${area.localityName}-${area.pinCode}`}
                className="flex items-center gap-2 rounded-md border border-[#C6D3C3] bg-[#FFFFFF] px-3.5 py-2.5 text-[13px] text-[#282D2A]"
              >
                <MapPin className="h-3.5 w-3.5 text-[#173D32] shrink-0" />
                <div className="min-w-0">
                  <p className="font-medium truncate">{area.localityName}</p>
                  <p className="text-[11px] text-[#6E7671] tabular-nums">
                    PIN {area.pinCode}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Process & How to Contact AGAPI */}
      <section className="bg-[#FFFFFF] border-b border-[#DDD7CA] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-8 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>
                <h2>How to Book Elder Care in Kanpur</h2>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-[14px] text-[#565E59] leading-[1.6]">
              <p>
                1. Click{" "}
                <Link href="/book" className="text-[#173D32] font-medium underline">
                  Book Care
                </Link>{" "}
                and confirm Kanpur or your parent&apos;s 6-digit Kanpur PIN code.
              </p>
              <p>
                2. Choose Nursing at Home, Physiotherapy, Partner Lab
                Collection, or Elderly Companionship and add your parent&apos;s
                mandatory local emergency contact.
              </p>
              <p>
                3. Our Kanpur coordinator reviews the request and confirms
                scheduling before assigning an approved care professional.
              </p>
              <p>
                4. Track arrival check-ins and post-visit summaries from anywhere
                via your{" "}
                <Link
                  href="/family-care"
                  className="text-[#173D32] font-medium underline"
                >
                  Family Care dashboard
                </Link>
                .
              </p>
            </CardContent>
          </Card>

          <Card className="bg-[#102E26] text-[#F5F1E8] border-[#102E26]">
            <CardHeader>
              <div className="flex items-center gap-2 text-[#B69A65]">
                <ShieldCheck className="h-5 w-5" />
                <CardTitle className="text-[#FFFFFF]">
                  <h2>Contact AGAPI Coordination Team</h2>
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4 text-[14px] text-[#DCE5DA] leading-[1.6]">
              <p>
                Serving families across India coordinating care in Kanpur (
                {BRAND.tagline}).
              </p>
              {publicEnv.supportEmail && (
                <p>
                  Email:{" "}
                  <a
                    href={`mailto:${publicEnv.supportEmail}`}
                    className="text-[#FFFFFF] underline"
                  >
                    {publicEnv.supportEmail}
                  </a>
                </p>
              )}
              {publicEnv.supportPhone && (
                <p className="tabular-nums">
                  Phone:{" "}
                  <a
                    href={`tel:${publicEnv.supportPhone.replace(/[^\d+]/g, "")}`}
                    className="text-[#FFFFFF] underline"
                  >
                    {publicEnv.supportPhone}
                  </a>
                </p>
              )}
              {publicEnv.whatsappNumber && (
                <p>
                  WhatsApp:{" "}
                  <a
                    href={`https://wa.me/${publicEnv.whatsappNumber.replace(/\D/g, "")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#FFFFFF] underline"
                  >
                    Chat on WhatsApp ({publicEnv.supportPhone})
                  </a>
                </p>
              )}
              <div className="flex flex-wrap gap-3 pt-2">
                <Button variant="accent" size="md" asChild>
                  <Link href="/contact">Send an Inquiry</Link>
                </Button>
                <Button
                  variant="outline"
                  size="md"
                  className="border-[#F5F1E8]/40 text-[#F5F1E8] hover:bg-[#173D32]"
                  asChild
                >
                  <Link href="/how-it-works">Full Process Guide</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Kanpur FAQs */}
      <section className="bg-[#F5F1E8] py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
          <SectionHeader
            eyebrow="Kanpur Care FAQs"
            title="Frequently Asked Questions"
            description="Clear answers on AGAPI's active elder-care operations in Kanpur."
          />
          <FaqAccordion items={GENERAL_FAQS} />
        </div>
      </section>
    </div>
  );
}
