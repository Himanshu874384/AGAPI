import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  BellRing,
  CheckCircle2,
  ClipboardCheck,
  Heart,
  HeartHandshake,
  ShieldCheck,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { BRAND, KANPUR_INITIAL_AREAS } from "@/config/brand";
import { CORE_SERVICES } from "@/config/services";

export const metadata: Metadata = {
  title: "About AGAPI",
  description:
    "AGAPI was created with a simple belief: the people who cared for us throughout our lives deserve dependable care when they need it most.",
};

const STATS = [
  {
    value: String(CORE_SERVICES.length),
    label: "CORE HOME SERVICES",
  },
  {
    value: String(KANPUR_INITIAL_AREAS.length),
    label: "KANPUR LAUNCH ZONES",
  },
  {
    value: "100%",
    label: "ADMIN-VERIFIED PARTNERS",
  },
] as const;

const VALUES = [
  {
    icon: HeartHandshake,
    title: "#DignityFirst",
    body: "Elder care belongs in the warmth of a familiar home—never styled like a cold hospital waiting room or rushed checklist.",
  },
  {
    icon: ShieldCheck,
    title: "#VerifiedTrust",
    body: "Every nurse, physiotherapist, lab partner, and companion passes administrator credential review before ever accepting a visit.",
  },
  {
    icon: Users,
    title: "#FamilyConnected",
    body: "Working children and NRI families stay connected with separate parent profiles, check-in timestamps, and post-visit summaries.",
  },
  {
    icon: ClipboardCheck,
    title: "#ClearScope",
    body: "We focus strictly on home nursing, physiotherapy, partner lab sample collection, and companionship—with no doctor consultations.",
  },
] as const;

const PERKS = [
  {
    icon: CheckCircle2,
    title: "Multi-Elder Profiles",
    body: "Manage Mother and Father separately with individual mobility notes and mandatory emergency contacts.",
  },
  {
    icon: BellRing,
    title: "Family Care Updates",
    body: "Receive structured visit observations and follow-up notes after completed appointments.",
  },
  {
    icon: ShieldCheck,
    title: "Private Document Vault",
    body: "Prescriptions and verification credentials stay encrypted in private access-controlled storage.",
  },
  {
    icon: HeartHandshake,
    title: "Kanpur Human Support",
    body: "Dedicated local coordination confirms availability before assigning a verified professional.",
  },
] as const;

/**
 * About Story Page — strictly implements DESIGN.md Story Layout:
 * Expanded Mona Sans (font-stretch: 125%), 64px #ea4c89 stat numbers,
 * soft-shadow (level-3) 16px white cards, 32px photo frame, and #fdedf3 CTA band.
 */
export default function AboutPage() {
  return (
    <div className="bg-[#ffffff]">
      {/* Story Hero */}
      <section className="mx-auto max-w-[1152px] px-4 sm:px-6 pt-16 pb-14 text-center space-y-6">
        <div className="mx-auto flex h-[80px] w-[80px] items-center justify-center rounded-full bg-[#f9ccdd] text-[#ea4c89]">
          <Heart className="h-9 w-9 fill-[#ea4c89]" />
        </div>

        <h1 className="font-story-expanded text-[40px] sm:text-[62px] font-semibold leading-[1.05] sm:leading-[62px] tracking-[0.62px] text-[#0d0c22]">
          {BRAND.tagline}
        </h1>

        <p className="mx-auto max-w-2xl text-[18px] sm:text-[20px] font-normal leading-[28px] tracking-[0.2px] text-[#524b63]">
          &ldquo;AGAPI was created with a simple belief: the people who cared for
          us throughout our lives deserve dependable care when they need it
          most.&rdquo;
        </p>
      </section>

      {/* 3-Up Stat Cards (64px #ea4c89 expanded figures + 18px 2px-tracked labels) */}
      <section className="mx-auto max-w-[1152px] px-4 sm:px-6 pb-20">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="rounded-[16px] bg-[#ffffff] px-[26px] py-[42px] text-center shadow-level-3 border border-[#e7e7e9]/60"
            >
              <p className="font-story-expanded text-[56px] sm:text-[64px] font-semibold leading-[1.2] text-[#ea4c89] tabular-nums">
                {stat.value}
              </p>
              <p className="font-story-expanded mt-2 text-[14px] sm:text-[18px] font-bold leading-[18px] tracking-[2px] text-[#0d0c22]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Our Story + 32px Rounded Photo Frame */}
      <section className="mx-auto max-w-[1380px] px-4 sm:px-6 pb-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5 space-y-5">
            <h2 className="font-story-expanded text-[36px] sm:text-[48px] font-semibold leading-[1.2] text-[#000000]">
              Our Story
            </h2>
            <p className="text-[16px] leading-[24px] text-[#000000]">
              Across India, adult children often balance demanding careers in
              other cities—or live overseas—while their aging parents remain at
              home in Kanpur. Finding reliable nursing assistance, gentle
              physiotherapy, doorstep lab collection, or warm daily companionship
              should never depend on guesswork.
            </p>
            <p className="text-[16px] leading-[24px] text-[#524b63]">
              AGAPI—meaning unconditional love—brings human coordination,
              credential verification, and structured family care updates into
              one calm, dependable platform starting in Kanpur, Uttar Pradesh.
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="relative aspect-[630/366] w-full overflow-hidden rounded-[32px] bg-[#ecebf0]">
              <Image
                src="/images/hero-family-care.jpg"
                alt="Elderly Indian couple smiling at home with a caring companion"
                fill
                sizes="(max-width: 1024px) 100vw, 630px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Values (2-up white soft-shadow cards) */}
      <section className="mx-auto max-w-[1152px] px-4 sm:px-6 pb-20 space-y-10">
        <h2 className="font-story-expanded text-[36px] sm:text-[48px] font-semibold leading-[1.2] text-[#000000] text-center">
          Our Values
        </h2>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {VALUES.map((val) => {
            const Icon = val.icon;
            return (
              <div
                key={val.title}
                className="rounded-[16px] bg-[#ffffff] px-[26px] pt-[24px] pb-[26px] shadow-level-3 border border-[#e7e7e9]/60 space-y-3"
              >
                <Icon className="h-6 w-6 text-[#ea4c89]" />
                <h3 className="text-[20px] font-semibold leading-[24px] text-[#060318]">
                  {val.title}
                </h3>
                <p className="text-[16px] font-normal leading-[22px] text-[#524b63]">
                  {val.body}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* The Good Stuff / Family Benefits (4-up perk-card) */}
      <section className="mx-auto max-w-[1380px] px-4 sm:px-6 pb-20 space-y-10">
        <h2 className="font-story-expanded text-[34px] sm:text-[44px] font-semibold leading-[1.2] text-[#000000] text-center">
          Built for Peace of Mind
        </h2>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PERKS.map((perk) => {
            const Icon = perk.icon;
            return (
              <div
                key={perk.title}
                className="rounded-[16px] bg-[#ffffff] p-[26px] shadow-level-3 border border-[#e7e7e9]/60 space-y-3"
              >
                <Icon className="h-6 w-6 text-[#ea4c89]" />
                <h3 className="text-[18px] font-semibold text-[#060318]">
                  {perk.title}
                </h3>
                <p className="text-[14px] leading-[20px] text-[#524b63]">
                  {perk.body}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Closing Pink Tint Story Band (cta-band-pink + button-careers) */}
      <section className="mx-auto max-w-[1380px] px-4 sm:px-6 pb-16">
        <div className="rounded-[32px] bg-[#fdedf3] px-6 py-20 text-center space-y-5">
          <h2 className="font-story-expanded text-[34px] sm:text-[48px] font-semibold leading-[1.2] text-[#000000]">
            A Care Network We&apos;re Proud to Build
          </h2>
          <p className="mx-auto max-w-xl text-[16px] leading-[22px] text-[#524b63]">
            Whether you are arranging care for your parents in Kanpur or
            applying as a qualified nurse, physiotherapist, or companion—start
            with AGAPI today.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Button variant="accent" size="story" asChild>
              <Link href="/care-partners">Join Care Network</Link>
            </Button>
            <Button variant="primary" size="story" asChild>
              <Link href="/services">Explore Services</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
