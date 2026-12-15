import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  ShieldCheck,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FaqAccordion } from "@/components/public/FaqAccordion";
import { CORE_SERVICES, getServiceBySlug } from "@/config/services";
import { formatINR } from "@/lib/utils";

interface ServiceDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return CORE_SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: ServiceDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  return {
    title: `${service.name} in Kanpur`,
    description: `${service.shortDescription} Coordinated in Kanpur, Uttar Pradesh by AGAPI.`,
  };
}

export default async function ServiceDetailPage({
  params,
}: ServiceDetailPageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  return (
    <div className="bg-[#ffffff]">
      {/* Breadcrumb & Hero */}
      <section className="border-b border-[#e7e7e9] py-10 sm:py-14">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-[72px]">
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#524b63] hover:text-[#0d0c22] mb-8"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Explore Services</span>
          </Link>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-5">
              <Badge
                variant={
                  service.categoryType === "non_clinical_companionship"
                    ? "pro-plus"
                    : "pro"
                }
              >
                {service.categoryLabel}
              </Badge>
              <h1 className="text-[34px] sm:text-[46px] font-semibold leading-[1.14] text-[#0d0c22]">
                {service.name}
              </h1>
              <p className="text-[18px] font-semibold text-[#3a3546]">
                {service.tagline}
              </p>
              <p className="text-[16px] text-[#524b63] leading-[22px]">
                {service.shortDescription}
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <Button variant="primary" size="lg" asChild>
                  <Link href={`/book?service=${service.slug}`}>
                    Book {service.shortTitle}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link href="/contact">Questions? Contact Us</Link>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[16px] bg-[#ecebf0]">
                <Image
                  src={service.imagePath}
                  alt={service.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Who Needs It + What's Included */}
      <section className="py-14">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-[72px] grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Who This Service Supports</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {service.whoNeedsIt.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2.5 text-[14px] text-[#0d0c22]"
                >
                  <span className="mt-0.5 inline-flex h-[21px] w-[23px] shrink-0 items-center justify-center rounded-full bg-[#fdedf3] text-[#ea4c89]">
                    <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                  </span>
                  <span>{item}</span>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Included Support &amp; Activities</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {service.offerings.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2.5 text-[14px] text-[#0d0c22]"
                >
                  <span className="mt-0.5 inline-flex h-[21px] w-[23px] shrink-0 items-center justify-center rounded-full bg-[#fdedf3] text-[#ea4c89]">
                    <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                  </span>
                  <span>{item}</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Pricing Tiers & Qualifications */}
      <section className="border-y border-[#e7e7e9] bg-[#faf9fb] py-14">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-[72px] grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-5">
            <h2 className="text-[24px] font-bold text-[#0d0c22]">
              Duration Options &amp; Indicative Pricing (Kanpur)
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {service.indicativeTiers.map((tier) => (
                <Card key={tier.tierName}>
                  <CardContent className="p-5 space-y-2">
                    <p className="text-[11px] font-bold uppercase tracking-[0.5px] text-[#7b7194]">
                      {tier.durationLabel}
                    </p>
                    <h3 className="text-[16px] font-bold text-[#0d0c22]">
                      {tier.tierName}
                    </h3>
                    <p className="text-[24px] font-bold text-[#0d0c22] tabular-nums">
                      {formatINR(tier.pricePaise)}
                    </p>
                    {tier.note && (
                      <p className="text-[12px] text-[#6e6d7a]">{tier.note}</p>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <Card>
              <CardHeader>
                <div className="flex items-center gap-2 text-[#0d0c22]">
                  <ShieldCheck className="h-5 w-5 text-[#ea4c89]" />
                  <CardTitle>Professional Standards</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-4 text-[14px] text-[#524b63] leading-[20px]">
                <p>{service.qualificationsSummary}</p>
                <div className="rounded-[8px] border border-[#f9ccdd] bg-[#fdedf3] p-3.5 flex items-start gap-2.5 text-[13px] text-[#0d0c22]">
                  <AlertTriangle className="h-4 w-4 mt-0.5 text-[#ea4c89] shrink-0" />
                  <span>{service.scopeDisclaimer}</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Booking Process & FAQs */}
      <section className="py-14">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-[72px] grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-4">
            <h2 className="text-[24px] font-bold text-[#0d0c22]">
              How Booking Works
            </h2>
            <ol className="space-y-3">
              {service.howItWorks.map((step, i) => (
                <li
                  key={step}
                  className="flex items-start gap-3 rounded-[12px] border border-[#e7e7e9] bg-[#ffffff] p-4 text-[14px] text-[#0d0c22]"
                >
                  <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0d0c22] text-[11px] font-bold text-[#ffffff] tabular-nums">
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
                Request {service.name}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <h2 className="text-[24px] font-bold text-[#0d0c22]">
              Frequently Asked Questions
            </h2>
            <FaqAccordion items={service.faqs} />
          </div>
        </div>
      </section>
    </div>
  );
}
