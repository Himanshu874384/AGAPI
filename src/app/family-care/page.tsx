import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BellRing, Check, ShieldCheck, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SectionHeader } from "@/components/ui/section-header";
import { BRAND } from "@/config/brand";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Family Care Coordination Across India | AGAPI",
  absoluteTitle: "Family Care Coordination for Parents in India | AGAPI",
  description:
    "Manage separate care profiles, emergency contacts, bookings, and post-visit family updates for aging parents from anywhere in India or abroad.",
  path: "/family-care",
  image: "/images/service-companionship.jpg",
  imageAlt: "Elderly Indian mother sharing tea and conversation on a sunlit verandah",
  keywords: [
    "Care Services for Elderly Parents",
    "Remote Elder Care India",
    "Family Elder Care Platform",
  ],
});

const FAMILY_PILLARS = [
  {
    icon: Users,
    title: "Separate Profiles for Both Parents",
    description:
      "Maintain distinct profiles for your mother and father—including age, mobility notes, daily preferences, and mandatory local emergency contacts.",
  },
  {
    icon: ShieldCheck,
    title: "Verified Care Partner Visibility",
    description:
      "Once our local operations coordinator confirms your booking and assigns an approved professional, you see their verified qualifications right inside your dashboard.",
  },
  {
    icon: BellRing,
    title: "Check-In Logs & Care Updates",
    description:
      "Review check-in and check-out timestamps along with structured post-visit observations and follow-up notes after every visit.",
  },
] as const;

export default function FamilyCarePage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Family Care", path: "/family-care" },
  ]);

  return (
    <div className="bg-[#F5F1E8]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {/* Hero */}
      <section className="border-b border-[#DDD7CA] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6 space-y-5">
            <div className="flex items-center gap-2.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#7A6336]">
              <span className="h-px w-6 bg-[#B69A65]" aria-hidden="true" />
              <span>Family Care Coordination</span>
            </div>
            <h1 className="font-heading text-[34px] sm:text-[42px] font-semibold text-[#173D32] leading-[1.15]">
              Distance Should Never Mean a Lack of Care.
            </h1>
            <p className="text-[16px] text-[#565E59] leading-[1.65]">
              {BRAND.coreMessage} Whether you work in another Indian metro or
              live overseas, AGAPI gives you one dependable workspace to
              coordinate care for your parents (currently live in Kanpur, UP as
              we expand across India).
            </p>
            <ul className="space-y-2.5 text-[14px] text-[#282D2A]">
              {[
                "Book Nursing, Physiotherapy, Lab Collection, or Companionship",
                "Manage residential addresses with active city & PIN verification",
                "Track payments, receipts, and post-visit care summaries",
              ].map((line) => (
                <li key={line} className="flex items-center gap-2.5">
                  <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded bg-[#DCE5DA] text-[#173D32]">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span>{line}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3 pt-2">
              <Button variant="primary" size="lg" asChild>
                <Link href="/register">
                  <span>Create Family Account</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="/dashboard">Open Family Dashboard</Link>
              </Button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-[#DDD7CA] bg-[#DCE5DA]/40 agapi-card-shadow">
              <Image
                src="/images/service-companionship.jpg"
                alt="Elderly Indian mother sharing tea and conversation on a sunlit verandah"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 600px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3 Pillars */}
      <section className="bg-[#FFFFFF] py-16 border-b border-[#DDD7CA]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeader
            eyebrow="Built for Families"
            title="Clarity and Accountability at Every Step"
            description="Every feature in your Family Dashboard is designed to reduce worry and keep family communication structured."
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {FAMILY_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <Card key={pillar.title}>
                  <CardHeader>
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-[#DCE5DA] text-[#173D32] mb-2">
                      <Icon className="h-5 w-5" />
                    </div>
                    <CardTitle>{pillar.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="text-[14px] text-[#565E59] leading-[1.6]">
                    {pillar.description}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Dark Evergreen CTA */}
      <section className="bg-[#102E26] text-[#F5F1E8] py-16">
        <div className="mx-auto max-w-4xl px-4 text-center space-y-5">
          <h2 className="font-heading text-[28px] sm:text-[36px] font-semibold text-[#FFFFFF]">
            Ready to Set Up Your Parents&apos; Care Profiles?
          </h2>
          <p className="text-[15px] text-[#DCE5DA] max-w-xl mx-auto">
            Create your family account in under two minutes or check active
            city availability before booking care.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-1">
            <Button variant="accent" size="lg" asChild>
              <Link href="/book">Request a Service</Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-[#F5F1E8]/40 text-[#F5F1E8] hover:bg-[#173D32]"
              asChild
            >
              <Link href="/services">Compare All Services</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
