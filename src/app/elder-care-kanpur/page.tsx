import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, MapPin, ShieldCheck } from "lucide-react";
import { FaqAccordion } from "@/components/public/FaqAccordion";
import { KanpurPinChecker } from "@/components/public/KanpurPinChecker";
import { ServiceCard } from "@/components/public/ServiceCard";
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
  title: "Elder Care in Kanpur — Nursing & Senior Care | AGAPI",
  absoluteTitle: "Elder Care in Kanpur — Nursing & Senior Care | AGAPI",
  description:
    "Dependable elder care services in Kanpur for parents and families living afar. Home nursing, physiotherapy, partner lab tests, and senior companionship.",
  path: "/elder-care-kanpur",
  keywords: [
    "Elder Care Services in Kanpur",
    "Elderly Care Services in Kanpur",
    "Senior Citizen Care in Kanpur",
    "Home Care Services for Elderly in Kanpur",
    "Elderly Caretaker in Kanpur",
  ],
});

const KANPUR_SUPPORT_PILLARS = [
  {
    title: "For Parents Living Independently in Kanpur",
    body: "Senior citizens across Civil Lines, Swaroop Nagar, Kakadeo, Kalyanpur, Kidwai Nagar, and nearby localities receive respectful support right inside their own home—without hospital queues or unfamiliar institutional stays.",
  },
  {
    title: "For Working Children in Other Cities or Abroad",
    body: "Adult children living in Delhi NCR, Bengaluru, Mumbai, or overseas can manage separate profiles for both parents, request scheduled visits, and read timestamped post-visit updates from their dashboard.",
  },
  {
    title: "Manual Verification & Local Human Oversight",
    body: "Every booking request during our Kanpur launch is reviewed personally by our operations coordinator, and every nurse, physiotherapist, lab partner, and companion completes document verification before assignment.",
  },
] as const;

export default async function ElderCareKanpurPage() {
  const [liveServices, liveAreas] = await Promise.all([
    getLiveServicesWithPricing(),
    getLiveServiceAreas(),
  ]);

  const jsonLdScripts = [
    buildBreadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Elder Care in Kanpur", path: "/elder-care-kanpur" },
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
            className="flex items-center gap-2 text-[13px] font-medium text-[#565E59] mb-6"
          >
            <Link href="/" className="hover:text-[#173D32]">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#173D32]">Elder Care Services in Kanpur</span>
          </nav>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="flex items-center gap-2.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#7A6336]">
                <span className="h-px w-6 bg-[#B69A65]" aria-hidden="true" />
                <span>Kanpur Launch City · Uttar Pradesh</span>
              </div>
              <h1 className="font-heading text-[34px] sm:text-[42px] font-semibold text-[#173D32] leading-[1.15]">
                Elder Care Services in Kanpur for Families Near &amp; Far
              </h1>
              <p className="text-[16px] text-[#565E59] leading-[1.65]">
                {BRAND.coreMessage} AGAPI coordinates verified nursing at home,
                guided physiotherapy, authorized partner pathology sample
                collection, and respectful companionship across Kanpur.
              </p>
              <ul className="space-y-2 text-[14px] text-[#282D2A]">
                {[
                  "Active coverage across major Kanpur PIN codes and residential colonies",
                  "Clear INR pricing with personal slot confirmation before assignment",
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
            eyebrow="Available in Kanpur"
            title="Senior Citizen Care Services We Coordinate"
            description="Select any service below to view detailed inclusions, qualification standards, and current Kanpur launch pricing."
          />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {liveServices.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* How AGAPI Supports Elderly Parents & Remote Families */}
      <section className="bg-[#F5F1E8] border-b border-[#DDD7CA] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeader
            eyebrow="How We Support Families"
            title="Built for Kanpur Seniors & Working Children"
            description="Whether you live across town or overseas, AGAPI keeps your family informed before, during, and after every scheduled home visit."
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
              Kanpur Localities &amp; PIN Codes Covered
            </h2>
            <p className="text-[14px] text-[#565E59]">
              Check whether your parent&apos;s Kanpur PIN code is inside our
              active service zones below. If your area is not listed yet, reach
              out through our contact page so our operations team can review
              availability.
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
                <h2>How to Book Care in Kanpur</h2>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-[14px] text-[#565E59] leading-[1.6]">
              <p>
                1. Choose Nursing, Physiotherapy, Partner Lab Collection, or
                Elderly Companionship on our{" "}
                <Link href="/book" className="text-[#173D32] font-medium underline">
                  booking page
                </Link>
                .
              </p>
              <p>
                2. Enter your parent&apos;s details, mandatory emergency
                contact, Kanpur address, and preferred time slot.
              </p>
              <p>
                3. Our Kanpur coordinator reviews eligibility and confirms your
                booking before assigning an approved professional.
              </p>
              <p>
                4. Track arrival check-ins and post-visit summaries in your{" "}
                <Link
                  href="/family-care"
                  className="text-[#173D32] font-medium underline"
                >
                  Family Care workspace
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
                  <h2>How Families Can Contact AGAPI</h2>
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4 text-[14px] text-[#DCE5DA] leading-[1.6]">
              <p>
                Our Kanpur support team assists families with service selection,
                scheduling adjustments, care updates, and feedback.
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
                    Chat on WhatsApp (+91 87438 42271)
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
            title="Questions Families Ask Most"
            description="Clear answers on elder-care coordination in Kanpur."
          />
          <FaqAccordion items={GENERAL_FAQS} />
        </div>
      </section>
    </div>
  );
}
