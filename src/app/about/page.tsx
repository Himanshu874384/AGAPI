import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  FamilyUpdateIcon,
  KanpurPinIcon,
  VerifiedShieldIcon,
} from "@/components/brand/AgapiIcons";
import { PlatformHighlightsSlider } from "@/components/public/PlatformHighlightsSlider";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { SectionHeader } from "@/components/ui/section-header";
import { BRAND } from "@/config/brand";
import {
  buildBreadcrumbJsonLd,
  buildOrganizationJsonLd,
  buildPageMetadata,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "About AGAPI | Elder Care Platform for Indian Families",
  absoluteTitle: "About AGAPI | Elder Care Platform for Indian Families",
  description:
    "AGAPI is building a trusted elder-care platform across India starting in Kanpur, connecting families with verified nurses, physiotherapists, lab partners, and companions.",
  path: "/about",
  keywords: ["About AGAPI", "Elder Care Platform India", "Senior Care India"],
});

const COMMITMENTS = [
  {
    icon: VerifiedShieldIcon,
    title: "Our Mission",
    body: "Connect families across India with admin-verified care professionals, transparent scheduling, and structured updates so parents never feel left without dependable support.",
  },
  {
    icon: FamilyUpdateIcon,
    title: "Our Care Philosophy",
    body: "Elder care belongs in the dignity of home. We keep clinical nursing and non-clinical companionship clearly defined, supporting the family rather than replacing it.",
  },
  {
    icon: KanpurPinIcon,
    title: "Our National Vision",
    body: "Starting operations in Kanpur, Uttar Pradesh, we verify every local care partner before assignment and expand responsibly city by city across India.",
  },
] as const;

export default function AboutPage() {
  const jsonLdScripts = [
    buildBreadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "About AGAPI", path: "/about" },
    ]),
    buildOrganizationJsonLd(),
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
      {/* Story Intro */}
      <section className="border-b border-[#DDD7CA] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6 space-y-5">
            <div className="flex items-center gap-2.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#7A6336]">
              <span className="h-px w-6 bg-[#B69A65]" aria-hidden="true" />
              <span>About {BRAND.name} · Across India</span>
            </div>
            <h1 className="font-heading text-[34px] sm:text-[42px] font-semibold text-[#173D32] leading-[1.15]">
              Building Dependable Elder Care Across India
            </h1>
            <blockquote className="border-l-2 border-[#B69A65] pl-4 text-[17px] text-[#282D2A] leading-[1.6] italic">
              &ldquo;AGAPI was built around a simple belief: the people who
              cared for us deserve dependable care as they grow older.&rdquo;
            </blockquote>
            <p className="text-[15px] text-[#565E59] leading-[1.65]">
              We are building a trusted elder-care platform that connects
              families with verified care professionals and dependable support
              systems. Our vision is to make quality elder care more accessible,
              transparent, and accountable across India.
            </p>
            <p className="text-[15px] text-[#565E59] leading-[1.65]">
              Starting in Kanpur, Uttar Pradesh, we are building the foundation
              for a wider network of compassionate care—helping families near
              and far coordinate home nursing, physiotherapy, partner lab
              collection, and elderly companionship with clarity.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-[#DDD7CA] bg-[#DCE5DA]/40 agapi-card-shadow">
              <Image
                src="/images/hero-family-care.jpg"
                alt="Elderly Indian parents smiling comfortably at home with a caring companion"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 600px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Commitments */}
      <section className="bg-[#FFFFFF] border-b border-[#DDD7CA] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeader
            eyebrow="Our Commitment"
            title="Built Around Trust, Clarity, and Respect"
            description="AGAPI focuses strictly on home elder-care coordination and does not offer virtual or in-person doctor consultations."
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {COMMITMENTS.map((item) => {
              const Icon = item.icon;
              return (
                <Card key={item.title}>
                  <CardContent className="p-6 space-y-3">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-[#DCE5DA]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h2 className="font-heading text-[18px] font-semibold text-[#173D32]">
                      {item.title}
                    </h2>
                    <p className="text-[14px] text-[#565E59] leading-[1.6]">
                      {item.body}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Platform Accountability Showcase */}
      <PlatformHighlightsSlider />

      {/* Dark Evergreen Invitation */}
      <section className="bg-[#102E26] text-[#F5F1E8] py-16">
        <div className="mx-auto max-w-3xl px-4 text-center space-y-5">
          <h2 className="font-heading text-[28px] sm:text-[36px] font-semibold text-[#FFFFFF]">
            Explore Our Services or Check City Availability
          </h2>
          <p className="text-[15px] text-[#DCE5DA]">
            Currently serving families in Kanpur, Uttar Pradesh, with more
            Indian cities coming soon.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Button variant="accent" size="lg" asChild>
              <Link href="/services">
                <span>Explore Services</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-[#F5F1E8]/40 text-[#F5F1E8] hover:bg-[#173D32]"
              asChild
            >
              <Link href="/elder-care/kanpur">Kanpur Service Details</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
