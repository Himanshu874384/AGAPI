import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  FamilyUpdateIcon,
  KanpurPinIcon,
  VerifiedShieldIcon,
} from "@/components/brand/AgapiIcons";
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
  title: "About AGAPI | Elder Care Services Mission in Kanpur",
  absoluteTitle: "About AGAPI | Elder Care Services Mission in Kanpur",
  description:
    "Learn AGAPI's mission for dependable elder care in Kanpur: verified nurses, physiotherapists, lab partners, companions, and regular family updates.",
  path: "/about",
  keywords: ["About AGAPI", "Elder Care Services in Kanpur"],
});

const COMMITMENTS = [
  {
    icon: VerifiedShieldIcon,
    title: "Verified Service Standards",
    body: "Every care professional on AGAPI passes through administrator credential review before assignment—never auto-approved.",
  },
  {
    icon: FamilyUpdateIcon,
    title: "Family Involvement First",
    body: "Care supports the family rather than replacing it. Check-in records and structured post-visit updates keep adult children informed near or far.",
  },
  {
    icon: KanpurPinIcon,
    title: "Rooted in Kanpur Homes",
    body: "Elder care belongs in the dignity of a familiar living room—never designed like a rushed clinical queue or generic portal.",
  },
] as const;

export default function AboutPage() {
  const jsonLdScripts = [
    buildBreadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "About Us", path: "/about" },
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
              <span>About {BRAND.name}</span>
            </div>
            <h1 className="font-heading text-[34px] sm:text-[42px] font-semibold text-[#173D32] leading-[1.15]">
              {BRAND.tagline}
            </h1>
            <blockquote className="border-l-2 border-[#B69A65] pl-4 text-[17px] text-[#282D2A] leading-[1.6] italic">
              &ldquo;AGAPI was created with a simple belief: the people who
              cared for us throughout our lives deserve dependable care when
              they need it most.&rdquo;
            </blockquote>
            <p className="text-[15px] text-[#565E59] leading-[1.65]">
              Launching in Kanpur, Uttar Pradesh, AGAPI coordinates home
              nursing, physiotherapy, authorized partner lab sample collection,
              and non-clinical companionship—helping families support their
              parents with warmth and clarity.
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
            description="AGAPI focuses strictly on home elder-care coordination and does not offer doctor consultations or exaggerated promises."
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

      {/* Dark Evergreen Invitation */}
      <section className="bg-[#102E26] text-[#F5F1E8] py-16">
        <div className="mx-auto max-w-3xl px-4 text-center space-y-5">
          <h2 className="font-heading text-[28px] sm:text-[36px] font-semibold text-[#FFFFFF]">
            Explore How AGAPI Supports Families in Kanpur
          </h2>
          <p className="text-[15px] text-[#DCE5DA]">
            Review our core home-care services or connect with our coordination
            team to discuss your family&apos;s needs.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-1">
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
              <Link href="/contact">Contact AGAPI</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
