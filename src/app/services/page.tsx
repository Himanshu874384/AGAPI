import type { Metadata } from "next";
import Link from "next/link";
import { Info } from "lucide-react";
import { KanpurPinChecker } from "@/components/public/KanpurPinChecker";
import { ServicesCatalogClient } from "@/components/public/ServicesCatalogClient";
import { Button } from "@/components/ui/button";
import { SectionHeader } from "@/components/ui/section-header";
import {
  getLiveServiceAreas,
  getLiveServicesWithPricing,
} from "@/lib/data/services";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Elder Care Services in Kanpur",
  description:
    "Explore Nursing at Home, Physiotherapy at Home, Pathology Sample Collection via authorized partner labs, Elderly Companionship, and Family Care in Kanpur.",
};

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

  return (
    <div className="bg-[#F5F1E8] py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            align="left"
            eyebrow="Services in Kanpur"
            title="Coordinated Home Elder Care"
            description="Every AGAPI service is clearly scoped, delivered by admin-verified care partners, and documented with family updates."
          />

          <div className="inline-flex items-center gap-2.5 rounded-md border border-[#C6D3C3] bg-[#DCE5DA]/70 px-4 py-2.5 text-[13px] text-[#173D32] shrink-0">
            <Info className="h-4 w-4 shrink-0" />
            <span>
              AGAPI does not offer virtual or in-person doctor consultations.
            </span>
          </div>
        </div>

        <ServicesCatalogClient initialQuery={q ?? ""} services={liveServices} />

        <KanpurPinChecker areas={liveAreas} />

        <div className="rounded-lg bg-[#102E26] text-[#F5F1E8] p-8 sm:p-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1.5 max-w-xl">
            <h2 className="font-heading text-[24px] sm:text-[28px] font-semibold text-[#FFFFFF]">
              Not sure which service fits your parent&apos;s routine?
            </h2>
            <p className="text-[14px] text-[#DCE5DA]">
              Share your requirements with our Kanpur team and we will help
              structure the right care schedule.
            </p>
          </div>
          <Button variant="accent" size="lg" asChild>
            <Link href="/contact">Speak With Our Team</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
