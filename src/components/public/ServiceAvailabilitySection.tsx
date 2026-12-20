"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock, MapPin, Search } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { CityInterestForm } from "@/components/public/CityInterestForm";
import { BRAND, KANPUR_INITIAL_AREAS } from "@/config/brand";
import {
  evaluateServiceAvailability,
  OPERATIONAL_CITIES,
  type AvailabilityResult,
} from "@/config/cities";
import type { ServiceAreaSeed } from "@/types/domain";

export function ServiceAvailabilitySection({
  areas = KANPUR_INITIAL_AREAS,
}: {
  areas?: ServiceAreaSeed[];
}) {
  const [query, setQuery] = useState("");
  const [result, setResult] = useState<AvailabilityResult | null>(null);
  const [showInterestForm, setShowInterestForm] = useState(false);

  function handleCheck(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;
    setResult(evaluateServiceAvailability(trimmed, areas));
    setShowInterestForm(false);
  }

  return (
    <section
      id="availability"
      className="bg-[#DCE5DA]/50 border-y border-[#C6D3C3] py-16 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="max-w-2xl space-y-2.5">
          <div className="flex items-center gap-2.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#7A6336]">
            <span className="h-px w-5 bg-[#B69A65]" aria-hidden="true" />
            <span>Service Availability Across India</span>
          </div>
          <h2 className="font-heading text-[28px] sm:text-[34px] font-semibold leading-[1.2] text-[#173D32]">
            {BRAND.availabilityTitle}
          </h2>
          <p className="text-[15px] sm:text-[16px] text-[#565E59] leading-[1.6]">
            {BRAND.availabilitySupporting}
          </p>
        </div>

        {/* Scalable City Registry + Future Expansion Card */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {OPERATIONAL_CITIES.map((cityItem) => (
            <Card
              key={cityItem.id}
              className="lg:col-span-7 border-[#173D32]/25 bg-[#FFFFFF]"
            >
              <CardContent className="p-6 sm:p-8 flex flex-col justify-between h-full space-y-5">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-[#DCE5DA] text-[#173D32]">
                        <MapPin className="h-5 w-5" />
                      </span>
                      <div>
                        <h3 className="font-heading text-[22px] font-semibold tracking-tight text-[#173D32]">
                          {cityItem.city.toUpperCase()}
                        </h3>
                        <p className="text-[13px] text-[#565E59]">
                          {cityItem.state}, {cityItem.country}
                        </p>
                      </div>
                    </div>

                    <Badge variant="success">{cityItem.statusLabel}</Badge>
                  </div>

                  <p className="text-[14px] text-[#565E59] leading-[1.6]">
                    {cityItem.summary}
                  </p>
                </div>

                <div className="flex flex-wrap gap-3 pt-1">
                  <Button variant="primary" size="md" asChild>
                    <Link href={cityItem.landingHref}>
                      <span>Explore Care Services</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                  <Button variant="outline" size="md" asChild>
                    <Link href="/book">Book Care in {cityItem.city}</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}

          <Card className="lg:col-span-5 bg-[#102E26] border-[#102E26] text-[#F5F1E8]">
            <CardContent className="p-6 sm:p-8 flex flex-col justify-between h-full space-y-5">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#B69A65]">
                  <Clock className="h-4 w-4" />
                  <span>Growing Network</span>
                </div>
                <h3 className="font-heading text-[22px] font-semibold text-[#FFFFFF]">
                  Other Indian Cities
                </h3>
                <p className="text-[14px] text-[#DCE5DA] leading-[1.6]">
                  {BRAND.comingSoonMessage}
                </p>
              </div>

              <div className="pt-1">
                <Button
                  type="button"
                  variant="accent"
                  size="md"
                  onClick={() => {
                    setResult({ available: false, query: query.trim() || "Other City" });
                    setShowInterestForm(true);
                  }}
                >
                  Express Interest for Your City
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Interactive City or PIN Code Check */}
        <div className="rounded-lg border border-[#DDD7CA] bg-[#FFFFFF] p-6 sm:p-8 agapi-card-shadow space-y-5">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-1">
              <h3 className="font-heading text-[19px] font-semibold text-[#173D32]">
                Check Service Availability by City or PIN Code
              </h3>
              <p className="text-[14px] text-[#565E59]">
                Enter your parent&apos;s city name or 6-digit Indian PIN code to
                confirm whether bookings are open.
              </p>
            </div>

            <form
              onSubmit={handleCheck}
              className="flex w-full max-w-md flex-col gap-2.5 sm:flex-row"
            >
              <Input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="City (e.g. Kanpur, Lucknow) or PIN (208002)"
                aria-label="Enter city name or 6-digit PIN code"
              />
              <Button type="submit" variant="primary" size="lg" className="shrink-0">
                <Search className="h-4 w-4" />
                <span>Check</span>
              </Button>
            </form>
          </div>

          {result && (
            <div className="border-t border-[#DDD7CA] pt-4 space-y-4">
              {result.available ? (
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-start gap-2.5 text-[14px] text-[#173D32]">
                    <CheckCircle2 className="h-4 w-4 mt-0.5 shrink-0" />
                    <span>
                      <strong>
                        {result.matchedCity?.city ?? "Kanpur"},{" "}
                        {result.matchedCity?.state ?? "Uttar Pradesh"}
                      </strong>{" "}
                      is currently active
                      {result.matchedAreas && result.matchedAreas.length === 1
                        ? ` (${result.matchedAreas[0].localityName} · PIN ${result.matchedAreas[0].pinCode})`
                        : ""}
                      . Families can submit care requests online now.
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Button variant="primary" size="sm" asChild>
                      <Link href="/book">Proceed to Book Care</Link>
                    </Button>
                    <Button variant="outline" size="sm" asChild>
                      <Link href={result.matchedCity?.landingHref ?? "/elder-care/kanpur"}>
                        View City Services
                      </Link>
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-[14px] text-[#282D2A]">
                      AGAPI is not operational in{" "}
                      <strong>{result.query}</strong> yet. We&apos;re working
                      hard to bring trusted elder care closer to your family.
                    </p>
                    {!showInterestForm && (
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => setShowInterestForm(true)}
                      >
                        Express Interest
                      </Button>
                    )}
                  </div>
                  {showInterestForm && (
                    <CityInterestForm
                      requestedLocation={
                        result.query === "Other City" ? "" : result.query
                      }
                      compact
                    />
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
