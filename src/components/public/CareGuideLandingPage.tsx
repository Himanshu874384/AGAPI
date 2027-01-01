import Image from "next/image";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Check,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import { FaqAccordion } from "@/components/public/FaqAccordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { CareGuideDefinition } from "@/config/careGuides";
import {
  absoluteUrl,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  SITE_URL,
} from "@/lib/seo";
import { publicEnv } from "@/lib/env";

interface CareGuideLandingPageProps {
  guide: CareGuideDefinition;
}

export function CareGuideLandingPage({ guide }: CareGuideLandingPageProps) {
  const telephone = `+${publicEnv.supportPhone
    .replace(/\D/g, "")
    .replace(/^91/, "91-")}`;

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${absoluteUrl(guide.path)}#service`,
    name: guide.h1,
    description: guide.metaDescription,
    url: absoluteUrl(guide.path),
    image: `${SITE_URL}${guide.imagePath}`,
    provider: {
      "@type": "Organization",
      name: "Agapi",
      url: `${SITE_URL}/`,
      telephone,
    },
    areaServed: [
      {
        "@type": "City",
        name: "Kanpur",
        addressRegion: "UP",
        addressCountry: "IN",
      },
    ],
  };

  const jsonLdScripts = [
    buildBreadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
      { name: guide.eyebrow, path: guide.path },
    ]),
    serviceJsonLd,
    buildFaqJsonLd(guide.faqs),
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
      <section className="border-b border-[#DDD7CA] bg-[#F5F1E8] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-2 text-[13px] font-medium text-[#565E59]"
          >
            <Link href="/" className="hover:text-[#173D32]">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/services" className="hover:text-[#173D32]">
              Services
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#173D32]">{guide.eyebrow}</span>
          </nav>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="flex flex-wrap items-center gap-2.5">
                <Badge variant="sage">{guide.eyebrow}</Badge>
                <span className="text-[12px] font-medium text-[#565E59]">
                  Active in{" "}
                  <Link
                    href="/elder-care/kanpur"
                    className="font-semibold text-[#173D32] underline"
                  >
                    Kanpur, UP
                  </Link>{" "}
                  · Expanding in India
                </span>
              </div>

              <h1 className="font-heading text-[32px] sm:text-[42px] font-semibold leading-[1.15] text-[#173D32]">
                {guide.h1}
              </h1>

              <p className="text-[16px] text-[#565E59] leading-[1.65]">
                {guide.introParagraph}
              </p>

              <div className="flex flex-wrap gap-3 pt-1">
                <Button variant="primary" size="lg" asChild>
                  <Link href={guide.bookingHref}>
                    <span>{guide.bookingLabel}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link href={guide.serviceCatalogHref}>
                    View Pricing &amp; Details
                  </Link>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-[#DDD7CA] bg-[#DCE5DA]/40 agapi-card-shadow">
                <Image
                  src={guide.imagePath}
                  alt={guide.imageAlt}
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

      {/* Detailed Explanation */}
      <section className="bg-[#FFFFFF] py-14 border-b border-[#DDD7CA]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-5">
          <h2 className="font-heading text-[26px] sm:text-[30px] font-semibold text-[#173D32]">
            {guide.detailedExplanationTitle}
          </h2>
          <div className="space-y-4 text-[15px] text-[#565E59] leading-[1.75]">
            {guide.detailedExplanation.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </div>
      </section>

      {/* Who Needs It & What the Professional Does */}
      <section className="bg-[#F5F1E8] py-14 border-b border-[#DDD7CA]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Card className="bg-[#FFFFFF]">
            <CardHeader>
              <CardTitle>
                <h2 className="text-[20px]">Who Benefits From This Support</h2>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {guide.whoNeedsIt.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2.5 text-[14px] text-[#282D2A] leading-relaxed"
                >
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded bg-[#DCE5DA] text-[#173D32]">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span>{item}</span>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="bg-[#FFFFFF]">
            <CardHeader>
              <CardTitle>
                <h2 className="text-[20px]">What the Professional Actually Does</h2>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {guide.whatProfessionalDoes.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2.5 text-[14px] text-[#282D2A] leading-relaxed"
                >
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded bg-[#DCE5DA] text-[#173D32]">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span>{item}</span>
                </div>
              ))}
              <div className="mt-4 rounded-md border border-[#E5CFA2] bg-[#FAF4E8] p-3.5 text-[13px] text-[#6E5322] flex items-start gap-2.5">
                <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
                <span>{guide.scopeBoundaryNote}</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Benefits & How AGAPI Arranges */}
      <section className="bg-[#FFFFFF] py-14 border-b border-[#DDD7CA]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="space-y-6">
            <h2 className="font-heading text-[26px] font-semibold text-[#173D32]">
              Why Families Choose AGAPI
            </h2>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {guide.benefits.map((b) => (
                <Card key={b.title} className="bg-[#F5F1E8]/60">
                  <CardContent className="p-6 space-y-2">
                    <ShieldCheck className="h-5 w-5 text-[#173D32]" />
                    <h3 className="font-heading text-[16px] font-semibold text-[#173D32]">
                      {b.title}
                    </h3>
                    <p className="text-[13px] text-[#565E59] leading-[1.6]">
                      {b.detail}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="font-heading text-[26px] font-semibold text-[#173D32]">
              How AGAPI Arranges This Service
            </h2>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {guide.howAgapiArranges.map((s) => (
                <Card key={s.step}>
                  <CardContent className="p-5 space-y-2.5">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded bg-[#173D32] text-[12px] font-semibold text-[#FFFFFF] tabular-nums">
                      {s.step}
                    </span>
                    <h3 className="font-heading text-[15px] font-semibold text-[#173D32]">
                      {s.title}
                    </h3>
                    <p className="text-[13px] text-[#565E59] leading-[1.6]">
                      {s.detail}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Availability & Related Guides */}
      <section className="bg-[#DCE5DA]/45 py-12 border-b border-[#C6D3C3]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-6 lg:grid-cols-12 items-center">
          <div className="lg:col-span-7 space-y-2.5">
            <div className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#173D32]">
              <MapPin className="h-4 w-4" />
              <span>Service Availability &amp; Expansion</span>
            </div>
            <h2 className="font-heading text-[22px] font-semibold text-[#173D32]">
              Currently Operational in Kanpur · Building Across India
            </h2>
            <p className="text-[14px] text-[#565E59] leading-[1.6]">
              Actual bookings are currently open across serviceable PIN codes in{" "}
              <Link
                href="/elder-care/kanpur"
                className="font-medium text-[#173D32] underline"
              >
                Kanpur, Uttar Pradesh
              </Link>
              . Families in other Indian cities can check{" "}
              <Link
                href="/locations"
                className="font-medium text-[#173D32] underline"
              >
                Expansion Locations
              </Link>{" "}
              and register interest for priority notification.
            </p>
          </div>
          <div className="lg:col-span-5 rounded-lg border border-[#DDD7CA] bg-[#FFFFFF] p-5 space-y-3">
            <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#7A6336]">
              Helpful Next Steps
            </p>
            <ul className="space-y-2 text-[13px]">
              {guide.relatedLinks.map((lnk) => (
                <li key={lnk.href}>
                  <Link
                    href={lnk.href}
                    className="inline-flex items-center gap-1.5 font-medium text-[#173D32] hover:underline"
                  >
                    <ArrowRight className="h-3.5 w-3.5" />
                    <span>{lnk.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="bg-[#FFFFFF] py-14 border-b border-[#DDD7CA]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
          <h2 className="font-heading text-[26px] font-semibold text-[#173D32] text-center">
            Frequently Asked Questions
          </h2>
          <FaqAccordion items={guide.faqs} />
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#173D32] py-14 text-[#F5F1E8]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <h2 className="font-heading text-[26px] sm:text-[32px] font-semibold text-[#FFFFFF]">
            Ready to Arrange Dependable Home Care?
          </h2>
          <p className="text-[15px] text-[#DCE5DA] max-w-xl mx-auto leading-[1.6]">
            Confirm availability at your parent&apos;s address or speak with an
            AGAPI coordinator to plan the right schedule.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Button variant="accent" size="lg" asChild>
              <Link href={guide.bookingHref}>
                <span>{guide.bookingLabel}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-[#F5F1E8]/40 bg-transparent text-[#FFFFFF] hover:bg-[#102E26]"
              asChild
            >
              <Link href="/contact">Contact Coordinator</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
