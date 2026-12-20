"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const PLATFORM_SLIDES = [
  {
    id: "profiles",
    tab: "Family Profiles",
    eyebrow: "For Out-of-City & NRI Children",
    title: "Manage Mother and Father Separately in One Calm Workspace",
    description:
      "Create individual elderly profiles with mobility notes, care preferences, saved Kanpur residential addresses, and mandatory local emergency contacts.",
    bullets: [
      "Separate booking timelines and notes per parent",
      "City and PIN code eligibility verified before booking",
      "Explicit family coordination consent recorded",
    ],
    ctaHref: "/family-care",
    ctaText: "Explore Family Care",
    image: "/images/hero-family-care.jpg",
    imageAlt:
      "Elderly Indian couple smiling with a family caregiver in their living room",
    caption: "Multi-parent coordination from any city or time zone",
  },
  {
    id: "updates",
    tab: "Care Updates",
    eyebrow: "Visit Accountability",
    title: "Timestamped Check-In, Check-Out & Post-Visit Summaries",
    description:
      "Assigned care professionals record exact arrival and departure times and submit structured observations and follow-up notes straight to your family dashboard.",
    bullets: [
      "Verified check-in & check-out duration logs",
      "Structured visit observations and activity summaries",
      "Private attachments accessed via secure signed links",
    ],
    ctaHref: "/how-it-works",
    ctaText: "See Coordination Flow",
    image: "/images/service-nursing.jpg",
    imageAlt:
      "Qualified Indian nurse checking blood pressure for an elderly father at home",
    caption: "Transparent visit updates delivered after every appointment",
  },
  {
    id: "verification",
    tab: "Partner Vetting",
    eyebrow: "Trust & Clinical Standards",
    title: "Every Care Partner Is Admin-Reviewed Before Assignment",
    description:
      "Nurses, physiotherapists, pathology partners, and companions upload identity and qualification documents to private encrypted storage. Nothing is auto-approved.",
    bullets: [
      "Private encrypted credential storage (never public)",
      "Per-document administrator review & audit trail",
      "Only approved partners can be assigned to households",
    ],
    ctaHref: "/care-partners",
    ctaText: "View Partner Standards",
    image: "/images/service-physio.jpg",
    imageAlt:
      "Indian physiotherapist guiding an elderly woman through seated mobility exercises",
    caption: "Manual credential verification prior to household visits",
  },
  {
    id: "kanpur",
    tab: "City Availability",
    eyebrow: "Expanding Across India",
    title: "Personal Slot Confirmation & Transparent INR Pricing",
    description:
      "We verify operational readiness in each city before opening bookings. Currently live across Kanpur, Uttar Pradesh—supporting UPI, Cards, NetBanking, and transparent refunds.",
    bullets: [
      "Currently serving Kanpur PIN zones — more Indian cities coming soon",
      "Live INR pricing tiers without hidden fees",
      "Dedicated support and cancellation tracking",
    ],
    ctaHref: "/elder-care/kanpur",
    ctaText: "Explore Kanpur Coverage",
    image: "/images/service-companionship.jpg",
    imageAlt:
      "Elderly Indian mother sharing tea and conversation with a companion on a verandah",
    caption: "Live operations in Kanpur, UP as we expand nationwide",
  },
] as const;

export function PlatformHighlightsSlider() {
  const [activeIdx, setActiveIdx] = useState(0);
  const slide = PLATFORM_SLIDES[activeIdx];

  return (
    <section className="bg-[#102E26] text-[#F5F1E8] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-2.5 max-w-xl">
            <div className="flex items-center gap-2.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#B69A65]">
              <span className="h-px w-5 bg-[#B69A65]" aria-hidden="true" />
              <span>How AGAPI Protects Your Family</span>
            </div>
            <h2 className="font-heading text-[28px] sm:text-[34px] font-semibold leading-[1.2] text-[#FFFFFF]">
              Designed Around Accountability and Peace of Mind
            </h2>
          </div>

          {/* Understated Rectangular Tab Bar */}
          <div
            role="tablist"
            aria-label="Platform Capabilities"
            className="flex flex-wrap gap-1.5 rounded-md border border-[#F5F1E8]/15 bg-[#173D32]/60 p-1"
          >
            {PLATFORM_SLIDES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIdx}
                onClick={() => setActiveIdx(idx)}
                className={`rounded px-3.5 py-2 text-[13px] font-medium transition-colors cursor-pointer ${
                  idx === activeIdx
                    ? "bg-[#F5F1E8] text-[#102E26]"
                    : "text-[#DCE5DA] hover:text-[#FFFFFF]"
                }`}
              >
                {s.tab}
              </button>
            ))}
          </div>
        </div>

        {/* Slide Content Frame */}
        <div className="rounded-lg border border-[#F5F1E8]/15 bg-[#173D32] p-6 sm:p-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#B69A65]">
                {slide.eyebrow}
              </p>
              <h3 className="font-heading text-[24px] sm:text-[28px] font-semibold leading-[1.25] text-[#FFFFFF]">
                {slide.title}
              </h3>
              <p className="text-[15px] text-[#DCE5DA] leading-[1.65]">
                {slide.description}
              </p>

              <ul className="space-y-2.5 pt-1">
                {slide.bullets.map((b) => (
                  <li
                    key={b}
                    className="flex items-start gap-2.5 text-[14px] text-[#F5F1E8]"
                  >
                    <Check className="h-4 w-4 mt-1 text-[#B69A65] shrink-0" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-[#F5F1E8]/15">
                <Button variant="accent" size="md" asChild>
                  <Link href={slide.ctaHref}>
                    <span>{slide.ctaText}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>

                <div className="flex items-center gap-2">
                  <span className="text-[12px] text-[#DCE5DA]/80 tabular-nums mr-1">
                    0{activeIdx + 1} / 0{PLATFORM_SLIDES.length}
                  </span>
                  <button
                    type="button"
                    aria-label="Previous highlight"
                    onClick={() =>
                      setActiveIdx(
                        (prev) =>
                          (prev - 1 + PLATFORM_SLIDES.length) %
                          PLATFORM_SLIDES.length
                      )
                    }
                    className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#F5F1E8]/25 text-[#F5F1E8] hover:bg-[#102E26] cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next highlight"
                    onClick={() =>
                      setActiveIdx((prev) => (prev + 1) % PLATFORM_SLIDES.length)
                    }
                    className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#F5F1E8]/25 text-[#F5F1E8] hover:bg-[#102E26] cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-2.5">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-[#F5F1E8]/15 bg-[#102E26]">
                <Image
                  src={slide.image}
                  alt={slide.imageAlt}
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 560px"
                  className="object-cover"
                />
              </div>
              <p className="text-[12px] text-[#DCE5DA]/80">{slide.caption}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
