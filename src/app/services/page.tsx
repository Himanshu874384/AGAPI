import type { Metadata } from "next";
import Link from "next/link";
import { Info } from "lucide-react";
import { PromoBanner } from "@/components/layout/PromoBanner";
import { KanpurPinChecker } from "@/components/public/KanpurPinChecker";
import { ServicesCatalogClient } from "@/components/public/ServicesCatalogClient";
import { Button } from "@/components/ui/button";
import {
  getLiveServiceAreas,
  getLiveServicesWithPricing,
} from "@/lib/data/services";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Explore Elder Care Services in Kanpur",
  description:
    "Explore Nursing at Home, Physiotherapy at Home, Pathology Sample Collection via authorized partner labs, and Elderly Companionship in Kanpur, Uttar Pradesh.",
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
    <div className="bg-[#ffffff]">
      <PromoBanner />

      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-[40px] py-10 space-y-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-1.5">
            <h1 className="text-[24px] font-bold leading-[29px] text-[#0d0c22]">
              Explore Services
            </h1>
            <p className="text-[14px] text-[#524b63]">
              Coordinated home elder care in Kanpur—nursing, physiotherapy,
              partner lab collection, and companionship.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 rounded-full bg-[#faf9fb] border border-[#e7e7e9] px-4 py-2 text-[12px] text-[#524b63]">
            <Info className="h-3.5 w-3.5 text-[#ea4c89] shrink-0" />
            <span>No virtual or in-person doctor consultations</span>
          </div>
        </div>

        <ServicesCatalogClient initialQuery={q ?? ""} services={liveServices} />

        <KanpurPinChecker areas={liveAreas} />

        <div className="rounded-[24px] bg-[#faf9fb] border border-[#e7e7e9] p-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <h2 className="text-[20px] font-bold text-[#0d0c22]">
              Need help choosing the right care plan?
            </h2>
            <p className="text-[14px] text-[#524b63]">
              Speak with our Kanpur coordination team to structure visits for
              your parents.
            </p>
          </div>
          <Button variant="primary" size="lg" asChild>
            <Link href="/contact">Contact Care Team</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
