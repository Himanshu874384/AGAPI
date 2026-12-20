import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Info } from "lucide-react";
import { ServiceAvailabilitySection } from "@/components/public/ServiceAvailabilitySection";
import { ServicesCatalogClient } from "@/components/public/ServicesCatalogClient";
import { Button } from "@/components/ui/button";
import { SectionHeader } from "@/components/ui/section-header";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import {
  getLiveServiceAreas,
  getLiveServicesWithPricing,
} from "@/lib/data/services";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildPageMetadata({
  title: "Home Elder Care Services | Nursing, Physio & Companionship",
  absoluteTitle: "Elder Care Services | AGAPI — Home Nursing, Physio & More",
  description:
    "Explore AGAPI's elder-care service categories: Nursing at Home, Physiotherapy at Home, Pathology Sample Collection via partner labs, and Elderly Companionship.",
  path: "/services",
  keywords: [
    "Home Elder Care Services India",
    "Nursing at Home",
    "Physiotherapy at Home",
    "Pathology Sample Collection at Home",
    "Elderly Companionship",
  ],
});

export default async function ServicesOverviewPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const [{ q }, liveServices, liveAreas] = await Promise.all([
    searchParams,
    getLiveServicesWithPricing(),
    getLiveServiceAreas(),
  ]);

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
  ]);

  return (
    <div className="bg-[#F5F1E8] py-12 sm:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10 pb-14">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            as="h1"
            align="left"
            eyebrow="Platform Services"
            title="Coordinated Elder Care Services at Home"
            description="Standardized care categories built for families across India—delivered by admin-verified professionals with structured family updates (currently operational in Kanpur, UP)."
          />

          <div className="inline-flex items-center gap-2.5 rounded-md border border-[#C6D3C3] bg-[#DCE5DA]/70 px-4 py-2.5 text-[13px] text-[#173D32] shrink-0">
            <Info className="h-4 w-4 shrink-0" />
            <span>
              AGAPI does not offer virtual or in-person doctor consultations.
            </span>
          </div>
        </div>

        <ServicesCatalogClient initialQuery={q ?? ""} services={liveServices} />
      </div>

      <ServiceAvailabilitySection areas={liveAreas} />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-12">
        <div className="rounded-lg bg-[#102E26] text-[#F5F1E8] p-8 sm:p-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1.5 max-w-xl">
            <h2 className="font-heading text-[24px] sm:text-[28px] font-semibold text-[#FFFFFF]">
              Not sure which service fits your parent&apos;s routine?
            </h2>
            <p className="text-[14px] text-[#DCE5DA]">
              Share your requirements with our team and check city readiness
              or structure the right care schedule.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button variant="accent" size="lg" asChild>
              <Link href="/contact">Speak With Our Team</Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-[#F5F1E8]/40 text-[#F5F1E8] hover:bg-[#173D32]"
              asChild
            >
              <Link href="/elder-care/kanpur">
                <span>Kanpur Service Details</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
