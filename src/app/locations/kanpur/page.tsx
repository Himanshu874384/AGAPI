import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, MapPin } from "lucide-react";
import { KanpurPinChecker } from "@/components/public/KanpurPinChecker";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { getLiveServiceAreas } from "@/lib/data/services";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildPageMetadata({
  title: "Kanpur Elder Care Neighbourhoods & PIN Coverage | AGAPI",
  absoluteTitle: "Kanpur Service Areas & PIN Codes | AGAPI Elder Care",
  description:
    "Check active AGAPI elder-care PIN codes and neighbourhoods in Kanpur, Uttar Pradesh including Civil Lines, Swaroop Nagar, Kakadeo, Kalyanpur & Kidwai Nagar.",
  path: "/locations/kanpur",
  keywords: [
    "elder care Kanpur PIN codes",
    "home nursing Civil Lines Swaroop Nagar Kanpur",
    "physiotherapy Kalyanpur Kakadeo Kanpur",
  ],
});

export default async function KanpurLocationCoveragePage() {
  const liveAreas = await getLiveServiceAreas();

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Locations", path: "/locations" },
    { name: "Kanpur Coverage", path: "/locations/kanpur" },
  ]);

  return (
    <div className="bg-[#F5F1E8] py-12 sm:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-[13px] font-medium text-[#565E59]"
        >
          <Link href="/" className="hover:text-[#173D32]">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link href="/locations" className="hover:text-[#173D32]">
            Locations
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-[#173D32]">Kanpur, Uttar Pradesh</span>
        </nav>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7 space-y-5">
            <Badge variant="success">Operational Launch City</Badge>
            <h1 className="font-heading text-[32px] sm:text-[40px] font-semibold text-[#173D32] leading-[1.15]">
              Active Service Neighbourhoods &amp; PIN Codes in Kanpur
            </h1>
            <p className="text-[16px] text-[#565E59] leading-[1.65]">
              Kanpur, Uttar Pradesh is AGAPI&apos;s active operational city for
              home nursing, physiotherapy, partner lab sample collection, and
              elderly companionship. Verify your parent&apos;s PIN code below to
              confirm home-visit eligibility.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button variant="primary" size="lg" asChild>
                <Link href="/book">
                  <span>Book Care in Kanpur</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="/elder-care/kanpur">
                  Full Kanpur Services Overview
                </Link>
              </Button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <Card className="bg-[#FFFFFF]">
              <CardContent className="p-6 space-y-3">
                <h2 className="font-heading text-[18px] font-semibold text-[#173D32]">
                  Instant PIN Code Check
                </h2>
                <KanpurPinChecker areas={liveAreas} />
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Active Neighbourhood Grid */}
        <section className="space-y-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-heading text-[24px] font-semibold text-[#173D32]">
                Verified Kanpur Service Zones
              </h2>
              <p className="text-[14px] text-[#565E59]">
                All four core services and monthly memberships are active across
                these PIN codes upon coordinator review.
              </p>
            </div>
            <Link
              href="/membership"
              className="text-[13px] font-semibold text-[#173D32] hover:underline"
            >
              Compare monthly plans →
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {liveAreas.map((area) => (
              <Card
                key={`${area.localityName}-${area.pinCode}`}
                className="bg-[#FFFFFF]"
              >
                <CardContent className="p-5 flex items-start justify-between gap-3">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="h-4 w-4 text-[#173D32] mt-1 shrink-0" />
                    <div>
                      <p className="font-heading text-[15px] font-semibold text-[#173D32]">
                        {area.localityName}
                      </p>
                      <p className="text-[13px] text-[#565E59] tabular-nums">
                        PIN {area.pinCode} · {area.city}
                      </p>
                    </div>
                  </div>
                  <CheckCircle2 className="h-4 w-4 text-[#236B48] shrink-0 mt-1" />
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
