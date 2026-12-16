"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import {
  CompanionshipIcon,
  FamilyUpdateIcon,
  NursingCareIcon,
  PathologyKitIcon,
  PhysioMobilityIcon,
} from "@/components/brand/AgapiIcons";
import { Badge } from "@/components/ui/badge";
import { formatINR } from "@/lib/utils";
import type { ServiceDefinition } from "@/types/domain";

interface HeroSlide {
  id: string;
  eyebrow: string;
  badgeText: string;
  badgeVariant: "pro-plus" | "pro" | "warning";
  title: string;
  subtitle: string;
  highlights: string[];
  footerMeta: string;
  href: string;
  ctaLabel: string;
  iconKey: "nursing" | "physio" | "pathology" | "companionship" | "updates";
}

function SlideIcon({ iconKey }: { iconKey: HeroSlide["iconKey"] }) {
  switch (iconKey) {
    case "nursing":
      return <NursingCareIcon className="h-6 w-6" />;
    case "physio":
      return <PhysioMobilityIcon className="h-6 w-6" />;
    case "pathology":
      return <PathologyKitIcon className="h-6 w-6" />;
    case "companionship":
      return <CompanionshipIcon className="h-6 w-6" />;
    case "updates":
      return <FamilyUpdateIcon className="h-6 w-6" />;
  }
}

export function HeroFeatureSlideshow({
  services,
}: {
  services: ServiceDefinition[];
}) {
  const nursing = services.find((s) => s.slug === "nursing-at-home");
  const physio = services.find((s) => s.slug === "physiotherapy-at-home");
  const pathology = services.find((s) => s.slug === "pathology-sample-collection");
  const companion = services.find((s) => s.slug === "elderly-companionship");

  const slides: HeroSlide[] = [
    {
      id: "nursing",
      eyebrow: "Feature 01 · Clinical Support",
      badgeText: "CLINICAL",
      badgeVariant: "pro-plus",
      title: "Nursing at Home",
      subtitle:
        "Vitals monitoring, wound care, post-hospital recovery, and prescribed medication support in familiar home comfort.",
      highlights: [
        "ANM / GNM / B.Sc. verified nurses",
        "Single visits & 12-hour day shifts",
        "Strict adherence to treating doctor's Rx",
      ],
      footerMeta: nursing?.indicativeTiers[0]
        ? `From ${formatINR(nursing.indicativeTiers[0].pricePaise)}`
        : "Kanpur Launch Pricing",
      href: "/services/nursing-at-home",
      ctaLabel: "Explore Nursing",
      iconKey: "nursing",
    },
    {
      id: "physio",
      eyebrow: "Feature 02 · Guided Mobility",
      badgeText: "REHAB",
      badgeVariant: "pro",
      title: "Physiotherapy at Home",
      subtitle:
        "One-on-one home mobility, joint stiffness relief, balance training, and post-surgical rehab without clinic travel.",
      highlights: [
        "BPT / MPT qualified physiotherapists",
        "45–60 min calm 1-on-1 home sessions",
        "Progress notes shared with family",
      ],
      footerMeta: physio?.indicativeTiers[0]
        ? `From ${formatINR(physio.indicativeTiers[0].pricePaise)}`
        : "Kanpur Launch Pricing",
      href: "/services/physiotherapy-at-home",
      ctaLabel: "Explore Physiotherapy",
      iconKey: "physio",
    },
    {
      id: "pathology",
      eyebrow: "Feature 03 · Partner Labs",
      badgeText: "LAB PARTNER",
      badgeVariant: "pro",
      title: "Pathology Sample Collection",
      subtitle:
        "Calm morning doorstep sample pickup fulfilled exclusively via authorized partner diagnostic laboratories.",
      highlights: [
        "Upload test prescription during booking",
        "Trained phlebotomist doorstep pickup",
        "Digital report readiness tracking",
      ],
      footerMeta: pathology?.indicativeTiers[0]
        ? `Collection from ${formatINR(pathology.indicativeTiers[0].pricePaise)}`
        : "Partner Lab Rates",
      href: "/services/pathology-sample-collection",
      ctaLabel: "Explore Pathology",
      iconKey: "pathology",
    },
    {
      id: "companionship",
      eyebrow: "Feature 04 · Non-Clinical Care",
      badgeText: "COMPANION",
      badgeVariant: "pro-plus",
      title: "Elderly Companionship",
      subtitle:
        "Unhurried conversation, morning walks, reading, smartphone video-call help, and accompanied local outings.",
      highlights: [
        "Strictly non-clinical human presence",
        "3-hour & 6-hour flexible visits",
        "Post-visit activity summary for families",
      ],
      footerMeta: companion?.indicativeTiers[0]
        ? `From ${formatINR(companion.indicativeTiers[0].pricePaise)}`
        : "Kanpur Launch Pricing",
      href: "/services/elderly-companionship",
      ctaLabel: "Explore Companionship",
      iconKey: "companionship",
    },
    {
      id: "family-updates",
      eyebrow: "Feature 05 · Family Visibility",
      badgeText: "LIVE UPDATES",
      badgeVariant: "warning",
      title: "Multi-Parent Dashboard & Check-Ins",
      subtitle:
        "Built for out-of-city and NRI families—manage Mother and Father separately with check-in timestamps and care notes.",
      highlights: [
        "Separate elder profiles & emergency contacts",
        "Admin-verified care partner profiles",
        "Timestamped check-in & check-out logs",
      ],
      footerMeta: "14 Kanpur PIN Zones",
      href: "/how-it-works",
      ctaLabel: "See How It Works",
      iconKey: "updates",
    },
  ];

  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [paused, slides.length]);

  const active = slides[index];

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative flex flex-col justify-between rounded-[24px] bg-[#f3f3f6] p-5 sm:p-7 min-h-[410px]"
    >
      {/* Top Slide Header Controls */}
      <div className="flex items-center justify-between gap-2 pb-4">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ffffff] border border-[#e7e7e9] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.5px] text-[#3a3546]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#ea4c89]" />
          <span>{active.eyebrow}</span>
        </span>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            aria-label="Previous highlight"
            onClick={() =>
              setIndex((prev) => (prev - 1 + slides.length) % slides.length)
            }
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#e7e7e9] bg-[#ffffff] text-[#0d0c22] hover:border-[#0d0c22] cursor-pointer transition-colors"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Next highlight"
            onClick={() => setIndex((prev) => (prev + 1) % slides.length)}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#e7e7e9] bg-[#ffffff] text-[#0d0c22] hover:border-[#0d0c22] cursor-pointer transition-colors"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Main White Feature Card */}
      <div className="rounded-[16px] border border-[#e7e7e9] bg-[#ffffff] p-5 sm:p-6 shadow-level-3 space-y-5 transition-all duration-300">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#fdedf3]">
              <SlideIcon iconKey={active.iconKey} />
            </span>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-[18px] sm:text-[20px] font-bold text-[#0d0c22]">
                  {active.title}
                </h2>
                <Badge variant={active.badgeVariant}>{active.badgeText}</Badge>
              </div>
              <p className="text-[13px] text-[#524b63] mt-0.5 leading-[19px]">
                {active.subtitle}
              </p>
            </div>
          </div>
        </div>

        <ul className="space-y-2 border-t border-[#e7e7e9] pt-4">
          {active.highlights.map((h) => (
            <li
              key={h}
              className="flex items-center gap-2.5 text-[13px] font-medium text-[#0d0c22]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#ea4c89] shrink-0" />
              <span>{h}</span>
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#e7e7e9] pt-4">
          <div className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[#0d0c22] tabular-nums">
            <Clock className="h-3.5 w-3.5 text-[#ea4c89]" />
            <span>{active.footerMeta}</span>
          </div>

          <Link
            href={active.href}
            className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#0d0c22] px-4 text-[12px] font-bold text-[#ffffff] hover:bg-[#3a3546] transition-colors"
          >
            <span>{active.ctaLabel}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* Bottom Slide Dots + Locality Capsule */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-4">
        <div className="flex items-center gap-1.5" role="tablist" aria-label="Feature slides">
          {slides.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={idx === index}
              aria-label={`Show ${s.title}`}
              onClick={() => setIndex(idx)}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                idx === index
                  ? "w-6 bg-[#ea4c89]"
                  : "w-2 bg-[#dbdade] hover:bg-[#9e9ea7]"
              }`}
            />
          ))}
        </div>

        <div className="inline-flex items-center gap-1.5 rounded-full bg-[#ffffff] px-3 py-1.5 text-[11px] font-semibold text-[#0d0c22] shadow-level-4">
          <ShieldCheck className="h-3.5 w-3.5 text-[#ea4c89]" />
          <MapPin className="h-3 w-3 text-[#524b63]" />
          <span>Kanpur · Verified Coordination</span>
        </div>
      </div>
    </div>
  );
}
