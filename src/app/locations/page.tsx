import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock, MapPin } from "lucide-react";
import { ServiceAvailabilitySection } from "@/components/public/ServiceAvailabilitySection";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { SectionHeader } from "@/components/ui/section-header";
import {
  COMMON_INDIAN_EXPANSION_CITIES,
  OPERATIONAL_CITIES,
} from "@/config/cities";
import { getLiveServiceAreas } from "@/lib/data/services";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildPageMetadata({
  title: "AGAPI Service Locations Across India | Kanpur Active",
  absoluteTitle: "AGAPI Elder Care Locations Across India | Kanpur Operational",
  description:
    "Explore where AGAPI elder-care services are currently operational (Kanpur, UP) and see upcoming expansion cities across India.",
  path: "/locations",
  keywords: [
    "AGAPI service locations India",
    "elder care services in Kanpur",
    "elder care platform expansion India",
  ],
});

export default async function LocationsHubPage() {
  const liveAreas = await getLiveServiceAreas();

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Locations", path: "/locations" },
  ]);

  return (
    <div className="bg-[#F5F1E8]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {/* Intro */}
      <section className="border-b border-[#DDD7CA] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <SectionHeader
            as="h1"
            align="left"
            eyebrow="Service Locations"
            title="Building Trusted Elder Care Across India"
            description="AGAPI is built as a scalable national platform. Rather than launching unverified services everywhere overnight, we launch city by city only after local provider verification and coordinator oversight are ready."
          />
        </div>
      </section>

      {/* Active Cities vs Planned Expansion */}
      <section className="bg-[#FFFFFF] py-14 border-b border-[#DDD7CA]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="space-y-4">
            <h2 className="font-heading text-[24px] font-semibold text-[#173D32]">
              Currently Operational Cities
            </h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {OPERATIONAL_CITIES.map((city) => (
                <Card key={city.id} className="border-[#173D32]/30 bg-[#F5F1E8]/40">
                  <CardContent className="p-6 sm:p-8 space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <MapPin className="h-5 w-5 text-[#173D32]" />
                        <div>
                          <h3 className="font-heading text-[20px] font-semibold text-[#173D32]">
                            {city.city}, {city.state}
                          </h3>
                          <p className="text-[12px] text-[#565E59]">
                            {liveAreas.length} active PIN zones &amp; neighbourhoods
                          </p>
                        </div>
                      </div>
                      <Badge variant="success">
                        <CheckCircle2 className="h-3 w-3 mr-1" />
                        {city.statusLabel}
                      </Badge>
                    </div>

                    <p className="text-[14px] text-[#565E59] leading-[1.6]">
                      {city.summary}
                    </p>

                    <div className="flex flex-wrap gap-3 pt-1">
                      <Button variant="primary" size="md" asChild>
                        <Link href="/elder-care/kanpur">
                          <span>View Kanpur Services &amp; PIN Zones</span>
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      </Button>
                      <Button variant="outline" size="md" asChild>
                        <Link href="/book">
                          Book Care in {city.city}
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div className="space-y-4 pt-4">
            <div className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#7A6336]">
              <Clock className="h-4 w-4" />
              <span>Upcoming Expansion Roadmap (Not Yet Operational)</span>
            </div>
            <h2 className="font-heading text-[22px] font-semibold text-[#173D32]">
              Cities Coming Soon
            </h2>
            <p className="text-[14px] text-[#565E59] max-w-2xl">
              AGAPI does not accept active home-care bookings in the cities
              below yet. You can check your city or PIN code below to submit an
              interest request when your parents live in another Indian city.
            </p>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
              {COMMON_INDIAN_EXPANSION_CITIES.map((city) => (
                <div
                  key={city}
                  className="rounded-md border border-[#DDD7CA] bg-[#F5F1E8]/60 px-4 py-3 text-center"
                >
                  <p className="text-[14px] font-semibold text-[#173D32]">
                    {city}
                  </p>
                  <p className="text-[11px] font-medium text-[#6E7671] mt-0.5">
                    Coming Soon
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Checker */}
      <ServiceAvailabilitySection areas={liveAreas} />
    </div>
  );
}
