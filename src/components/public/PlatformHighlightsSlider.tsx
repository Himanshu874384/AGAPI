"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, ChevronLeft, ChevronRight } from "lucide-react";
import {
  FamilyUpdateIcon,
  KanpurPinIcon,
  TransparentRupeeIcon,
  VerifiedShieldIcon,
} from "@/components/brand/AgapiIcons";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const PLATFORM_SLIDES = [
  {
    id: "profiles",
    tab: "Family Profiles",
    badge: "CUSTOMER PORTAL",
    title: "Manage Mother & Father Separately in One Calm Dashboard",
    description:
      "Add dedicated elderly profiles with age, mobility notes, care preferences, and mandatory local emergency contacts—ideal for out-of-city and NRI children.",
    bullets: [
      "Saved Kanpur residential addresses with PIN validation",
      "Separate booking history & care notes per parent",
      "DPDP-aligned consent logging on every request",
    ],
    ctaHref: "/register",
    ctaText: "Create Family Account",
    preview: {
      heading: "Elderly Family Profiles",
      rows: [
        { label: "Smt. Meera · 71 yrs", tag: "208002 Swaroop Nagar", status: "ACTIVE" },
        { label: "Shri Arvind · 74 yrs", tag: "208001 Civil Lines", status: "ACTIVE" },
      ],
      note: "Mandatory emergency contact verified on each profile",
    },
  },
  {
    id: "updates",
    tab: "Live Care Updates",
    badge: "FAMILY UPDATES",
    title: "Timestamped Check-In, Check-Out & Post-Visit Summaries",
    description:
      "Never wonder whether a nurse or companion arrived on time. Assigned professionals log check-in/check-out times and send structured observations straight to your dashboard.",
    bullets: [
      "Real check-in & check-out duration tracking",
      "Observations, activities & follow-up notes",
      "Private attachments stored securely with signed URLs",
    ],
    ctaHref: "/how-it-works",
    ctaText: "See How Updates Work",
    preview: {
      heading: "Visit Update · AGP-KNP-2612",
      rows: [
        { label: "Check-In: 09:02 AM IST", tag: "Check-Out: 10:05 AM IST", status: "LOGGED" },
        { label: "Vitals & morning mobility", tag: "Post-visit summary shared", status: "COMPLETED" },
      ],
      note: "Visible exclusively to the authorized family account",
    },
  },
  {
    id: "verification",
    tab: "Verified Partners",
    badge: "TRUST & SAFETY",
    title: "Zero Auto-Approval — Every Care Partner Is Admin-Verified",
    description:
      "Nurses, physiotherapists, pathology partners, and companions upload identity and qualification documents to private encrypted storage. Operations admins verify every file before approval.",
    bullets: [
      "Private encrypted document vault (never public buckets)",
      "Per-document verification & rejection audit trail",
      "Only approved professionals appear for booking assignment",
    ],
    ctaHref: "/care-partners",
    ctaText: "Explore Partner Standards",
    preview: {
      heading: "Credential Review Queue",
      rows: [
        { label: "Government ID Proof", tag: "Private Bucket Inspection", status: "VERIFIED" },
        { label: "Nursing / BPT Qualification", tag: "Admin Reviewed", status: "APPROVED" },
      ],
      note: "Every approval & rejection is recorded in immutable audit_logs",
    },
  },
  {
    id: "payments",
    tab: "Kanpur & Payments",
    badge: "TRANSPARENT INR",
    title: "Admin-Confirmed Kanpur Slots & Indian Payment Readiness",
    description:
      "During our Kanpur launch, coordinators confirm availability personally before opening UPI, Card, or NetBanking checkout—with live database pricing and refund tracking.",
    bullets: [
      "Live ₹ INR pricing managed directly by operations",
      "Razorpay Checkout (UPI, Cards, NetBanking) & refunds",
      "14 active Kanpur PIN zones extensible across India",
    ],
    ctaHref: "/services",
    ctaText: "Check Pricing & PINs",
    preview: {
      heading: "Kanpur Launch Coordination",
      rows: [
        { label: "14 Kanpur PIN Zones", tag: "208001 – 208027 Active", status: "KANPUR" },
        { label: "UPI / Cards / NetBanking", tag: "Signature-verified receipts", status: "INR ₹" },
      ],
      note: "No fake availability or hidden fees—manual review before confirmation",
    },
  },
] as const;

const SLIDE_ICONS = {
  profiles: FamilyUpdateIcon,
  updates: KanpurPinIcon,
  verification: VerifiedShieldIcon,
  payments: TransparentRupeeIcon,
} as const;

export function PlatformHighlightsSlider() {
  const [activeIdx, setActiveIdx] = useState(0);
  const slide = PLATFORM_SLIDES[activeIdx];
  const Icon = SLIDE_ICONS[slide.id];

  return (
    <section className="border-t border-[#e7e7e9] bg-[#faf9fb] py-16">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-[72px] space-y-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#ffffff] border border-[#e7e7e9] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.5px] text-[#3a3546]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#ea4c89]" />
              <span>Platform Highlights</span>
            </div>
            <h2 className="text-[28px] sm:text-[34px] font-bold leading-[1.2] text-[#0d0c22]">
              Inside the AGAPI Platform
            </h2>
          </div>

          {/* Interactive Slide Selector Pills */}
          <div className="flex flex-wrap items-center gap-1.5 rounded-full bg-[#ffffff] border border-[#e7e7e9] p-1">
            {PLATFORM_SLIDES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`rounded-full px-3.5 py-2 text-[12px] font-bold transition-colors cursor-pointer ${
                  idx === activeIdx
                    ? "bg-[#0d0c22] text-[#ffffff]"
                    : "text-[#524b63] hover:text-[#0d0c22]"
                }`}
              >
                {s.tab}
              </button>
            ))}
          </div>
        </div>

        {/* Slideshow Card */}
        <div className="rounded-[24px] border border-[#e7e7e9] bg-[#ffffff] p-6 sm:p-10 shadow-level-3">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            {/* Left Copy */}
            <div className="lg:col-span-6 space-y-5">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#fdedf3]">
                  <Icon className="h-5 w-5" />
                </span>
                <Badge variant="pro-plus">{slide.badge}</Badge>
              </div>

              <h3 className="text-[24px] sm:text-[28px] font-bold leading-[1.25] text-[#0d0c22]">
                {slide.title}
              </h3>

              <p className="text-[15px] text-[#524b63] leading-[22px]">
                {slide.description}
              </p>

              <ul className="space-y-2.5">
                {slide.bullets.map((b) => (
                  <li
                    key={b}
                    className="flex items-center gap-2.5 text-[14px] text-[#0d0c22]"
                  >
                    <span className="inline-flex h-[21px] w-[23px] shrink-0 items-center justify-center rounded-full bg-[#fdedf3] text-[#ea4c89]">
                      <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                    </span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <div className="flex items-center gap-3 pt-1">
                <Button variant="primary" size="md" asChild>
                  <Link href={slide.ctaHref}>
                    <span>{slide.ctaText}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>

                <div className="flex items-center gap-1.5 ml-auto sm:ml-2">
                  <button
                    type="button"
                    aria-label="Previous platform feature"
                    onClick={() =>
                      setActiveIdx(
                        (prev) =>
                          (prev - 1 + PLATFORM_SLIDES.length) %
                          PLATFORM_SLIDES.length
                      )
                    }
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#e7e7e9] bg-[#ffffff] text-[#0d0c22] hover:border-[#0d0c22] cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next platform feature"
                    onClick={() =>
                      setActiveIdx((prev) => (prev + 1) % PLATFORM_SLIDES.length)
                    }
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#e7e7e9] bg-[#ffffff] text-[#0d0c22] hover:border-[#0d0c22] cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Right Clean Non-AI Vector UI Schematic */}
            <div className="lg:col-span-6">
              <div className="rounded-[20px] bg-[#f3f3f6] p-5 sm:p-7 space-y-4">
                <div className="rounded-[12px] border border-[#e7e7e9] bg-[#ffffff] p-5 space-y-4">
                  <div className="flex items-center justify-between border-b border-[#e7e7e9] pb-3">
                    <span className="text-[14px] font-bold text-[#0d0c22]">
                      {slide.preview.heading}
                    </span>
                    <span className="text-[11px] font-bold text-[#ea4c89] tabular-nums">
                      0{activeIdx + 1} / 0{PLATFORM_SLIDES.length}
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    {slide.preview.rows.map((row) => (
                      <div
                        key={row.label}
                        className="rounded-[10px] border border-[#e7e7e9] bg-[#faf9fb] px-4 py-3 flex items-center justify-between gap-2"
                      >
                        <div>
                          <p className="text-[13px] font-bold text-[#0d0c22]">
                            {row.label}
                          </p>
                          <p className="text-[11px] text-[#6e6d7a] tabular-nums">
                            {row.tag}
                          </p>
                        </div>
                        <span className="rounded-[4px] bg-[#3a3546] px-2 py-0.5 text-[9px] font-extrabold text-[#ffffff]">
                          {row.status}
                        </span>
                      </div>
                    ))}
                  </div>

                  <p className="rounded-[8px] bg-[#fcf3fb] border border-[#f9ccdd]/70 px-3.5 py-2.5 text-[12px] font-medium text-[#0d0c22]">
                    {slide.preview.note}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
