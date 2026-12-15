"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Check,
  HeartHandshake,
  MapPin,
  Search,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  TestTube2,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BRAND, KANPUR_INITIAL_AREAS } from "@/config/brand";
import { CORE_SERVICES } from "@/config/services";
import { formatINR, isValidIndianPinCode } from "@/lib/utils";
import type { ServiceAreaSeed, ServiceDefinition } from "@/types/domain";

const ROTATING_PHRASES = [
  "elderly parents.",
  "home nursing.",
  "home physiotherapy.",
  "warm companionship.",
];

const KEYWORD_CHIPS = [
  "nursing at home",
  "physiotherapy",
  "sample collection",
  "companionship",
  "208002",
];

const SERVICE_ICONS = {
  "nursing-at-home": ShieldCheck,
  "physiotherapy-at-home": Stethoscope,
  "pathology-sample-collection": TestTube2,
  "elderly-companionship": HeartHandshake,
} as const;

const SERVICE_BADGES = {
  "nursing-at-home": { label: "CLINICAL", variant: "pro-plus" as const },
  "physiotherapy-at-home": { label: "REHAB", variant: "pro" as const },
  "pathology-sample-collection": { label: "LAB PARTNER", variant: "pro" as const },
  "elderly-companionship": { label: "COMPANION", variant: "pro-plus" as const },
} as const;

export function HomeHeroAndDiscovery({
  services = CORE_SERVICES,
  serviceAreas = KANPUR_INITIAL_AREAS,
}: {
  services?: ServiceDefinition[];
  serviceAreas?: ServiceAreaSeed[];
}) {
  const [audience, setAudience] = useState<"families" | "partners">("families");
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [searchScope, setSearchScope] = useState<"services" | "pins" | "faqs">(
    "services"
  );
  const [query, setQuery] = useState("");

  useEffect(() => {
    const id = setInterval(() => {
      setPhraseIdx((prev) => (prev + 1) % ROTATING_PHRASES.length);
    }, 3200);
    return () => clearInterval(id);
  }, []);

  const trimmedQuery = query.trim().toLowerCase();

  const filteredServices = useMemo(() => {
    if (!trimmedQuery || isValidIndianPinCode(trimmedQuery)) {
      return services;
    }
    return services.filter(
      (s) =>
        s.name.toLowerCase().includes(trimmedQuery) ||
        s.shortDescription.toLowerCase().includes(trimmedQuery) ||
        s.offerings.some((o) => o.toLowerCase().includes(trimmedQuery))
    );
  }, [trimmedQuery, services]);

  const matchedAreas = useMemo(() => {
    if (!trimmedQuery) return [];
    return serviceAreas.filter(
      (a) =>
        a.pinCode.includes(trimmedQuery) ||
        a.localityName.toLowerCase().includes(trimmedQuery)
    );
  }, [trimmedQuery, serviceAreas]);

  function handleChipClick(chip: string) {
    setQuery(chip);
    if (/^\d{6}$/.test(chip)) {
      setSearchScope("pins");
    } else {
      setSearchScope("services");
    }
  }

  return (
    <>
      {/* HERO BLOCK (DESIGN.md hero + hero-media-frame) */}
      <section className="bg-[#ffffff]">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-[72px] pt-8 pb-12 lg:pt-12 lg:pb-14">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-6">
              {/* Toggle Tabs */}
              <div
                role="tablist"
                aria-label="Audience Switch"
                className="inline-flex h-[44px] items-center rounded-full bg-[#faf9fb] p-[3px]"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={audience === "families"}
                  onClick={() => setAudience("families")}
                  className={`h-[38px] rounded-full px-3.5 text-[11px] font-bold uppercase leading-[11px] tracking-[0.5px] transition-colors cursor-pointer ${
                    audience === "families"
                      ? "bg-[#ffffff] border border-[#d8d6d5] text-[#3a3546]"
                      : "text-[#766d8f] hover:text-[#0d0c22]"
                  }`}
                >
                  For Families
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={audience === "partners"}
                  onClick={() => setAudience("partners")}
                  className={`h-[38px] rounded-full px-3.5 text-[11px] font-bold uppercase leading-[11px] tracking-[0.5px] transition-colors cursor-pointer ${
                    audience === "partners"
                      ? "bg-[#ffffff] border border-[#d8d6d5] text-[#3a3546]"
                      : "text-[#766d8f] hover:text-[#0d0c22]"
                  }`}
                >
                  Care Partners
                </button>
              </div>

              {/* 52px Display Headline with single #ea4c89 highlighted phrase */}
              {audience === "families" ? (
                <h1 className="text-[36px] sm:text-[46px] lg:text-[52px] font-semibold leading-[1.15] lg:leading-[62.4px] text-[#0d0c22]">
                  Dependable care at home for{" "}
                  <span className="text-[#ea4c89] inline-block">
                    {ROTATING_PHRASES[phraseIdx]}
                  </span>
                </h1>
              ) : (
                <h1 className="text-[36px] sm:text-[46px] lg:text-[52px] font-semibold leading-[1.15] lg:leading-[62.4px] text-[#0d0c22]">
                  Deliver dignified elder care across{" "}
                  <span className="text-[#ea4c89] inline-block">
                    Kanpur homes.
                  </span>
                </h1>
              )}

              {/* 3 Check-Bullet Rows (23x21px #fdedf3 disc + #ea4c89 check) */}
              <ul className="space-y-3 text-[16px] font-normal leading-[21px] text-[#0d0c22]">
                {(audience === "families"
                  ? [
                      "Admin-verified nurses, physiotherapists, lab partners & companions",
                      "Real-time check-in/check-out records & structured family updates",
                      "Transparent INR pricing across 14 Kanpur localities (no doctor consults)",
                    ]
                  : [
                      "Open to nurses, physiotherapists, lab partners & care companions",
                      "Admin-reviewed credential & identity verification before onboarding",
                      "Clear schedules, check-in logs & transparent visit records",
                    ]
                ).map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <span className="inline-flex h-[21px] w-[23px] shrink-0 items-center justify-center rounded-full bg-[#fdedf3] text-[#ea4c89]">
                      <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {/* Primary Ink Pill + Secondary Outline */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Button variant="primary" size="lg" asChild>
                  <Link href={audience === "families" ? "/book" : "/pro/apply"}>
                    <span>
                      {audience === "families"
                        ? "Book a Care Service"
                        : "Apply as a Care Partner"}
                    </span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link href="/how-it-works">How AGAPI Works</Link>
                </Button>
              </div>
            </div>

            {/* Right: 614x430 Hero Media Frame */}
            <div className="lg:col-span-6">
              <div className="relative aspect-[614/430] w-full overflow-hidden rounded-[24px] bg-[#f3f3f6]">
                <Image
                  src="/images/hero-family-care.jpg"
                  alt="Elderly Indian parents smiling comfortably in their sunlit home living room with an attentive caregiver"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 614px"
                  className="object-cover"
                />
                {/* Floating Level-4 Author/Locality Capsule */}
                <div className="absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-full bg-[#ffffff] px-3.5 py-2 text-[12px] font-semibold text-[#0d0c22] shadow-level-4">
                  <MapPin className="h-3.5 w-3.5 text-[#ea4c89]" />
                  <span>
                    {BRAND.launchCity} · {BRAND.tagline}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* SEARCH BAR & KEYWORD CHIPS */}
          <div className="mt-12 space-y-4">
            {/* Search Scope Tabs */}
            <div className="flex flex-wrap items-center gap-2">
              {[
                { id: "services", label: "Services", icon: Sparkles },
                { id: "pins", label: "Kanpur PINs", icon: MapPin },
                { id: "faqs", label: "FAQs", icon: ShieldCheck },
              ].map((tab) => {
                const Icon = tab.icon;
                const active = searchScope === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() =>
                      setSearchScope(tab.id as "services" | "pins" | "faqs")
                    }
                    className={`inline-flex h-[40px] items-center gap-2 rounded-full px-[19px] text-[13px] font-semibold leading-[13px] transition-colors cursor-pointer ${
                      active
                        ? "bg-[#faf9fb] text-[#3a3546]"
                        : "text-[#7b7194] hover:text-[#0d0c22]"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* 56px Search Well */}
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex h-[56px] w-full items-center rounded-full bg-[#f3f3f6] pl-6 pr-2"
            >
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  searchScope === "pins"
                    ? "Enter a 6-digit Kanpur PIN code (e.g. 208002) or locality..."
                    : "What type of home care are you looking for? (e.g. nursing, physiotherapy, companionship)"
                }
                aria-label="Search AGAPI services or Kanpur PIN codes"
                className="w-full bg-transparent text-[14px] leading-[28px] text-[#060318] placeholder:text-[#6e6d7a] focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Search"
                className="inline-flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-full bg-[#ea4c89] text-[#ffffff] hover:bg-[#d93d79] transition-colors cursor-pointer"
              >
                <Search className="h-4 w-4" />
              </button>
            </form>

            {/* Popular Keyword Chips */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[12px] font-medium text-[#6e6d7a] mr-1">
                Popular:
              </span>
              {KEYWORD_CHIPS.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => handleChipClick(chip)}
                  className="inline-flex h-[31px] items-center rounded-full border border-[#e7e7e9] bg-[#ffffff] px-4 text-[12px] font-normal leading-[12px] text-[#0d0c22] hover:border-[#d8d6d5] transition-colors cursor-pointer tabular-nums"
                >
                  {chip}
                </button>
              ))}
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="text-[12px] font-semibold text-[#ea4c89] hover:underline ml-1 cursor-pointer"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Instant Kanpur PIN / Locality Search Result */}
            {trimmedQuery &&
              (searchScope === "pins" || /^\d{3,6}$/.test(trimmedQuery)) && (
                <div className="rounded-[12px] border border-[#e7e7e9] bg-[#faf9fb] px-4 py-3 text-[13px] text-[#0d0c22]">
                  {matchedAreas.length > 0 ? (
                    <span>
                      Active Kanpur coverage:{" "}
                      <strong className="font-bold">
                        {matchedAreas
                          .map((m) => `${m.localityName} (${m.pinCode})`)
                          .join(" · ")}
                      </strong>
                      .{" "}
                      <Link
                        href="/book"
                        className="font-bold text-[#ea4c89] hover:underline ml-1"
                      >
                        Request Service →
                      </Link>
                    </span>
                  ) : (
                    <span className="text-[#524b63]">
                      No exact Kanpur match for &ldquo;{query}&rdquo; yet.{" "}
                      <Link
                        href="/contact"
                        className="font-bold text-[#0d0c22] underline"
                      >
                        Request coverage
                      </Link>
                    </span>
                  )}
                </div>
              )}
          </div>
        </div>
      </section>

      {/* DENSE 4-COLUMN GALLERY GRID (shot-card) */}
      <section className="bg-[#ffffff] pb-16">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-[72px] space-y-8">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {filteredServices.map((service) => {
              const Icon = SERVICE_ICONS[service.slug];
              const badge = SERVICE_BADGES[service.slug];
              const baseTier = service.indicativeTiers[0];

              return (
                <div key={service.slug} className="group space-y-2.5">
                  <Link
                    href={`/services/${service.slug}`}
                    className="block relative aspect-[4/3] w-full overflow-hidden rounded-[12px] bg-[#ecebf0]"
                  >
                    <Image
                      src={service.imagePath}
                      alt={service.imageAlt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 297px"
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </Link>

                  {/* Single-line metadata row (14px name + 9px badge + INR price) */}
                  <div className="flex items-center justify-between gap-2 pt-0.5">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#f3f3f6] text-[#0d0c22]">
                        <Icon className="h-3.5 w-3.5" />
                      </span>
                      <Link
                        href={`/services/${service.slug}`}
                        className="truncate text-[14px] font-medium leading-[17px] text-[#0d0c22] hover:text-[#ea4c89]"
                      >
                        {service.name}
                      </Link>
                      <Badge variant={badge.variant}>{badge.label}</Badge>
                    </div>

                    <Link
                      href={`/book?service=${service.slug}`}
                      className="shrink-0 text-[12px] font-semibold text-[#524b63] hover:text-[#0d0c22] tabular-nums"
                    >
                      {baseTier ? formatINR(baseTier.pricePaise) : "Quote"}
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex justify-center pt-4">
            <Button variant="primary" size="md" asChild>
              <Link href="/services">Explore all services</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
