import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import { FaqAccordion } from "@/components/public/FaqAccordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CORE_SERVICES, getServiceBySlug } from "@/config/services";
import {
  getLiveServiceAreas,
  getLiveServiceBySlug,
} from "@/lib/data/services";
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildPageMetadata,
  buildServiceJsonLd,
} from "@/lib/seo";
import { formatINR } from "@/lib/utils";

export const dynamic = "force-dynamic";

interface ServiceDetailPageProps {
  params: Promise<{ slug: string }>;
}

const SERVICE_SEO_META: Record<
  string,
  { absoluteTitle: string; title: string; h1: string; description: string; keywords: string[] }
> = {
  "nursing-at-home": {
    absoluteTitle: "Nursing at Home Pricing & Booking in Kanpur | AGAPI",
    title: "Nursing at Home in Kanpur",
    h1: "Nursing at Home — Pricing & Booking",
    description:
      "View home nursing visit & 12-hour shift pricing in Kanpur. Post-hospital nursing support, vitals & wound dressing by verified ANM/GNM nurses.",
    keywords: [
      "home nursing services in Kanpur",
      "nurse at home in Kanpur charges",
      "nursing shift pricing Kanpur",
    ],
  },
  "physiotherapy-at-home": {
    absoluteTitle: "Physiotherapy at Home Cost & Sessions in Kanpur | AGAPI",
    title: "Physiotherapy at Home in Kanpur",
    h1: "Physiotherapy at Home — Sessions & Pricing",
    description:
      "View single session & 5-session home physiotherapy pricing in Kanpur for seniors. BPT/MPT mobility, balance & post-surgery rehab at home.",
    keywords: [
      "physiotherapy at home in Kanpur",
      "home physiotherapist charges Kanpur",
      "senior physiotherapy sessions Kanpur",
    ],
  },
  "pathology-sample-collection": {
    absoluteTitle: "Pathology Sample Collection at Home in Kanpur | AGAPI",
    title: "Pathology Sample Collection at Home",
    h1: "Pathology Sample Collection at Home",
    description:
      "Schedule hygienic doorstep blood & pathology sample collection in Kanpur through authorized partner diagnostic laboratories with digital reports.",
    keywords: [
      "pathology sample collection at home",
      "pathology home sample collection in Kanpur",
      "home blood test elderly Kanpur",
    ],
  },
  "elderly-companionship": {
    absoluteTitle: "Elderly Companionship Pricing & Visits in Kanpur | AGAPI",
    title: "Elderly Companionship in Kanpur",
    h1: "Elderly Companionship — Sessions & Pricing",
    description:
      "View single & recurring elderly companionship session pricing in Kanpur. Respectful walks, reading, conversation & video call support at home.",
    keywords: [
      "elderly companionship in Kanpur",
      "elderly companion session cost",
      "companionship visits for parents Kanpur",
    ],
  },
};

const SERVICE_GUIDE_LINKS: Record<string, { label: string; href: string }> = {
  "nursing-at-home": {
    label: "Read our complete Home Nursing Care Guide",
    href: "/home-nursing",
  },
  "physiotherapy-at-home": {
    label: "Read our complete Home Physiotherapy Guide",
    href: "/physiotherapy-at-home",
  },
  "elderly-companionship": {
    label: "Read our complete Elderly Companionship Guide",
    href: "/elderly-companionship",
  },
  "pathology-sample-collection": {
    label: "Explore our Elder Care at Home overview",
    href: "/elder-care",
  },
};

export async function generateMetadata({
  params,
}: ServiceDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  const seo = SERVICE_SEO_META[slug];
  return buildPageMetadata({
    title: seo?.title ?? `${service.name} in Kanpur`,
    absoluteTitle: seo?.absoluteTitle,
    description:
      seo?.description ??
      `${service.shortDescription} Coordinated in Kanpur, Uttar Pradesh by AGAPI.`,
    path: `/services/${slug}`,
    image: service.imagePath,
    imageAlt: service.imageAlt,
    keywords: seo?.keywords,
  });
}

export default async function ServiceDetailPage({
  params,
}: ServiceDetailPageProps) {
  const { slug } = await params;
  const [service, liveAreas] = await Promise.all([
    getLiveServiceBySlug(slug),
    getLiveServiceAreas(),
  ]);

  if (!service) {
    notFound();
  }

  const seo = SERVICE_SEO_META[slug];
  const siblingServices = CORE_SERVICES.filter((s) => s.slug !== slug);
  const path = `/services/${service.slug}`;

  const jsonLdScripts = [
    buildBreadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
      { name: service.name, path },
    ]),
    buildServiceJsonLd(service, path),
    buildFaqJsonLd(service.faqs),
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

      {/* Breadcrumb & Hero */}
      <section className="border-b border-[#DDD7CA] bg-[#F5F1E8] py-12 sm:py-14">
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
            <span className="text-[#173D32]">{service.name}</span>
          </nav>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-5">
              <Badge
                variant={
                  service.categoryType === "non_clinical_companionship"
                    ? "gold"
                    : "sage"
                }
              >
                {service.categoryLabel}
              </Badge>
              <h1 className="font-heading text-[34px] sm:text-[42px] font-semibold leading-[1.15] text-[#173D32]">
                {seo?.h1 ?? service.name}
              </h1>
              <p className="text-[17px] font-medium text-[#282D2A]">
                {service.tagline}
              </p>
              <p className="text-[15px] text-[#565E59] leading-[1.65]">
                {service.shortDescription}
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <Button variant="primary" size="lg" asChild>
                  <Link href={`/book?service=${service.slug}`}>
                    <span>Book {service.shortTitle}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link href="/contact">Questions? Contact Us</Link>
                </Button>
              </div>
              {SERVICE_GUIDE_LINKS[service.slug] && (
                <p className="text-[13px] text-[#565E59]">
                  Comparing options for parents across India?{" "}
                  <Link
                    href={SERVICE_GUIDE_LINKS[service.slug].href}
                    className="font-medium text-[#173D32] underline hover:text-[#102E26]"
                  >
                    {SERVICE_GUIDE_LINKS[service.slug].label}
                  </Link>
                  .
                </p>
              )}
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-[#DDD7CA] bg-[#DCE5DA]/40 agapi-card-shadow">
                <Image
                  src={service.imagePath}
                  alt={service.imageAlt}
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

      {/* Who Needs It + What's Included */}
      <section className="bg-[#FFFFFF] py-14 border-b border-[#DDD7CA]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>
                <h2>Who This Service Supports</h2>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {service.whoNeedsIt.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2.5 text-[14px] text-[#282D2A]"
                >
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded bg-[#DCE5DA] text-[#173D32]">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span>{item}</span>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>
                <h2>Included Support &amp; Activities</h2>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {service.offerings.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2.5 text-[14px] text-[#282D2A]"
                >
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded bg-[#DCE5DA] text-[#173D32]">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span>{item}</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Pricing Tiers & Qualifications */}
      <section className="bg-[#DCE5DA]/45 border-b border-[#C6D3C3] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-5">
            <h2 className="font-heading text-[24px] sm:text-[28px] font-semibold text-[#173D32]">
              Duration Options &amp; Indicative Pricing
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {service.indicativeTiers.map((tier) => (
                <Card key={tier.tierName}>
                  <CardContent className="p-5 space-y-2">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#7A6336]">
                      {tier.durationLabel}
                    </p>
                    <h3 className="font-heading text-[17px] font-semibold text-[#173D32]">
                      {tier.tierName}
                    </h3>
                    <p className="text-[24px] font-semibold text-[#282D2A] tabular-nums">
                      {formatINR(tier.pricePaise)}
                    </p>
                    {tier.note && (
                      <p className="text-[12px] text-[#6E7671]">{tier.note}</p>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <Card>
              <CardHeader>
                <div className="flex items-center gap-2 text-[#173D32]">
                  <ShieldCheck className="h-5 w-5" />
                  <CardTitle>
                    <h2>Professional Standards</h2>
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-4 text-[14px] text-[#565E59] leading-[1.6]">
                <p>{service.qualificationsSummary}</p>
                {service.benefits.length > 0 && (
                  <ul className="space-y-2 border-t border-[#E8E3D9] pt-3">
                    {service.benefits.map((benefit) => (
                      <li
                        key={benefit}
                        className="flex items-start gap-2 text-[13px] text-[#282D2A]"
                      >
                        <Check className="h-4 w-4 text-[#173D32] shrink-0 mt-0.5" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                )}
                <div className="rounded-md border border-[#B69A65]/40 bg-[#F3EBDC] p-3.5 flex items-start gap-2.5 text-[13px] text-[#6E5629]">
                  <AlertTriangle className="h-4 w-4 mt-0.5 shrink-0" />
                  <span>{service.scopeDisclaimer}</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Current Operational Availability */}
      <section className="bg-[#FFFFFF] border-b border-[#DDD7CA] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-5">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-heading text-[22px] sm:text-[26px] font-semibold text-[#173D32]">
                Current Operational Availability: Kanpur, Uttar Pradesh
              </h2>
              <p className="text-[14px] text-[#565E59] mt-1">
                AGAPI is expanding across India and is currently live across these
                Kanpur PIN codes. Families in other Indian cities can express
                interest via our Book Care check.
              </p>
            </div>
            <Link
              href="/elder-care/kanpur"
              className="text-[13px] font-medium text-[#173D32] hover:underline shrink-0"
            >
              View Kanpur local details →
            </Link>
          </div>
          <div className="flex flex-wrap gap-2">
            {liveAreas.map((area) => (
              <span
                key={`${area.localityName}-${area.pinCode}`}
                className="inline-flex items-center gap-1.5 rounded-md border border-[#DDD7CA] bg-[#F5F1E8]/60 px-3 py-1.5 text-[13px] text-[#282D2A] tabular-nums"
              >
                <MapPin className="h-3.5 w-3.5 text-[#173D32]" />
                <span>{area.localityName}</span>
                <span className="text-[#6E7671]">({area.pinCode})</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Process & FAQs */}
      <section className="bg-[#F5F1E8] py-14 border-b border-[#DDD7CA]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-4">
            <h2 className="font-heading text-[24px] font-semibold text-[#173D32]">
              How Booking Works
            </h2>
            <ol className="space-y-3">
              {service.howItWorks.map((step, i) => (
                <li
                  key={step}
                  className="flex items-start gap-3 rounded-lg border border-[#DDD7CA] bg-[#FFFFFF] p-4 text-[14px] text-[#282D2A]"
                >
                  <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded bg-[#173D32] text-[12px] font-semibold text-[#FFFFFF] tabular-nums">
                    {i + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
            <Button
              variant="primary"
              size="lg"
              className="w-full sm:w-auto"
              asChild
            >
              <Link href={`/book?service=${service.slug}`}>
                <span>Request {service.name}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <h2 className="font-heading text-[24px] font-semibold text-[#173D32]">
              Frequently Asked Questions
            </h2>
            <FaqAccordion items={service.faqs} />
          </div>
        </div>
      </section>

      {/* Internal Cross-Links to Other Kanpur Services */}
      <section className="bg-[#FFFFFF] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="font-heading text-[22px] font-semibold text-[#173D32]">
              Explore Other AGAPI Care Services
            </h2>
            <Link
              href="/elder-care/kanpur"
              className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#173D32] hover:underline"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>View Current City: Kanpur</span>
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {siblingServices.map((sibling) => (
              <Link
                key={sibling.slug}
                href={`/services/${sibling.slug}`}
                className="rounded-lg border border-[#DDD7CA] bg-[#F5F1E8]/50 p-5 transition-colors hover:border-[#173D32]/50 space-y-1.5"
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#7A6336]">
                  {sibling.categoryLabel}
                </p>
                <h3 className="font-heading text-[16px] font-semibold text-[#173D32]">
                  {sibling.name}
                </h3>
                <p className="text-[13px] text-[#565E59] line-clamp-2">
                  {sibling.shortDescription}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
