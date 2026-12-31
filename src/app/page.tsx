import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check, Clock, HeartHandshake, MapPin, Stethoscope } from "lucide-react";
import {
  FamilyUpdateIcon,
  KanpurPinIcon,
  TransparentRupeeIcon,
  VerifiedShieldIcon,
} from "@/components/brand/AgapiIcons";
import { MembershipPlansShowcase } from "@/components/public/MembershipPlansShowcase";
import { PlatformHighlightsSlider } from "@/components/public/PlatformHighlightsSlider";
import { FaqAccordion } from "@/components/public/FaqAccordion";
import { ServiceAvailabilitySection } from "@/components/public/ServiceAvailabilitySection";
import { SampleTestimonialsSection } from "@/components/public/SampleTestimonialsSection";
import { FamilyCareCard, ServiceCard } from "@/components/public/ServiceCard";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { SectionHeader } from "@/components/ui/section-header";
import { BRAND } from "@/config/brand";
import { GENERAL_FAQS } from "@/config/faqs";
import { getLiveMembershipCatalog } from "@/lib/data/memberships";
import {
  getLiveServiceAreas,
  getLiveServicesWithPricing,
} from "@/lib/data/services";
import {
  buildFaqJsonLd,
  buildLocalBusinessJsonLd,
  buildOrganizationJsonLd,
  buildPageMetadata,
  buildWebSiteJsonLd,
} from "@/lib/seo";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildPageMetadata({
  title: "AGAPI | Trusted Elder Care Services in India",
  absoluteTitle: "AGAPI | Trusted Elder Care Services in India",
  description:
    "AGAPI is building a trusted elder-care platform in India, connecting families with professional nursing, physiotherapy, diagnostic collection, and companionship services.",
  path: "/",
  keywords: [
    "Elder Care Membership Plans India",
    "Elder Care Services in India",
    "Home Nursing Services India",
    "Elderly Companionship Services India",
    "Elder Care Services in Kanpur",
  ],
});

const TRUST_PILLARS = [
  {
    icon: VerifiedShieldIcon,
    title: "Verified Care Professionals",
    description:
      "Every nurse, physiotherapist, lab partner, and companion passes administrator credential review prior to assignment.",
  },
  {
    icon: TransparentRupeeIcon,
    title: "Transparent Monthly & Visit Pricing",
    description:
      "Clear monthly membership tiers and upfront visit pricing—never hidden fees or surprise charges.",
  },
  {
    icon: KanpurPinIcon,
    title: "City-Validated Coordination",
    description:
      "Currently operational in Kanpur, Uttar Pradesh as we carefully expand vetted elder care across India.",
  },
  {
    icon: FamilyUpdateIcon,
    title: "Family Care Updates",
    description:
      "Timestamped check-in/check-out records and structured post-visit updates keep families connected from anywhere.",
  },
] as const;

const HOW_IT_WORKS_STEPS = [
  {
    step: "01",
    title: "Choose membership or service",
    description:
      "Select a monthly AGAPI membership plan or an individual care service tailored to your parent's routine.",
  },
  {
    step: "02",
    title: "Verify city availability",
    description:
      "Confirm active local coverage (currently Kanpur, UP) or submit interest for upcoming Indian cities.",
  },
  {
    step: "03",
    title: "Share parent details",
    description:
      "Add your parent's profile, local emergency contact, preferences, and preferred visit timings.",
  },
  {
    step: "04",
    title: "AGAPI coordinates",
    description:
      "Our care coordinator confirms scheduling and assigns an admin-verified care partner.",
  },
  {
    step: "05",
    title: "Receive regular updates",
    description:
      "Stay connected via check-in logs, WhatsApp check-ins, and structured family progress calls.",
  },
] as const;

export default async function HomePage() {
  const [membershipCatalog, liveServices, liveAreas] = await Promise.all([
    getLiveMembershipCatalog(false),
    getLiveServicesWithPricing(),
    getLiveServiceAreas(),
  ]);

  // Merge published DB FAQs so admin edits in /admin/content appear cleanly on homepage
  let combinedFaqs = [...GENERAL_FAQS, ...membershipCatalog.faqs.map((f) => ({
    id: f.id,
    category: "General" as const,
    question: f.question,
    answer: f.answer,
  }))];

  try {
    const supabase = await createSupabaseServerClient();
    const { data: publishedDbFaqs } = await supabase
      .from("site_faqs")
      .select("id, question, answer")
      .eq("is_published", true)
      .order("display_order", { ascending: true });

    if (publishedDbFaqs && publishedDbFaqs.length > 0) {
      combinedFaqs = publishedDbFaqs.map((f) => ({
        id: f.id,
        category: "General" as const,
        question: f.question,
        answer: f.answer,
      }));
    }
  } catch {
    // Keep fallback FAQs if DB unreachable
  }

  // Deduplicate FAQ questions cleanly
  const seenQuestions = new Set<string>();
  const uniqueFaqs = combinedFaqs.filter((faq) => {
    const key = faq.question.trim().toLowerCase();
    if (seenQuestions.has(key)) return false;
    seenQuestions.add(key);
    return true;
  });

  const jsonLdScripts = [
    buildOrganizationJsonLd(),
    buildLocalBusinessJsonLd(liveServices),
    buildWebSiteJsonLd(),
    buildFaqJsonLd(uniqueFaqs),
  ];

  return (
    <>
      {jsonLdScripts.map((schema, idx) => (
        <script
          key={idx}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      {/* 1. HERO SECTION */}
      <section className="bg-[#F5F1E8] border-b border-[#DDD7CA]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="flex items-center gap-2.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#7A6336]">
                <span className="h-px w-6 bg-[#B69A65]" aria-hidden="true" />
                <span>AGAPI (अगापी) · {BRAND.tagline}</span>
              </div>

              <h1 className="font-heading text-[32px] sm:text-[40px] lg:text-[44px] font-semibold leading-[1.15] text-[#173D32]">
                Your Parents Deserve More Than Just Care. They Deserve Someone
                Who Cares.
              </h1>

              <p className="text-[16px] text-[#565E59] leading-[1.65] max-w-xl">
                From meaningful companionship to professional nursing support,
                AGAPI helps your loved ones receive thoughtful care and
                attention in the comfort of home.
              </p>

              <ul className="space-y-2.5 pt-1 text-[14px] text-[#282D2A]">
                {[
                  "Monthly elder-care memberships starting at ₹4,999/month",
                  "Verified companions, qualified nurses, physiotherapists & partner labs",
                  "Built for families across India — currently serving Kanpur, UP",
                ].map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded bg-[#DCE5DA] text-[#173D32]">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Button variant="primary" size="lg" asChild>
                  <a href="#membership-plans">
                    <span>Explore Membership Plans</span>
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link href="/contact">Talk to Our Care Coordinator</Link>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-2.5">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-[#DDD7CA] bg-[#DCE5DA]/40 agapi-card-shadow">
                <Image
                  src="/images/hero-family-care.jpg"
                  alt="Elderly Indian parents smiling warmly at home with an attentive caregiver"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 600px"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-[12px] text-[#565E59]">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[#173D32]" />
                  <span>
                    India-wide platform · Currently serving Kanpur, Uttar Pradesh
                  </span>
                </span>
                <a
                  href="#availability"
                  className="font-medium text-[#173D32] hover:underline"
                >
                  Check service availability →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. PROMINENT MEMBERSHIP PLANS, COMPARISON & VISIT PURPOSE (Immediately after Hero) */}
      <MembershipPlansShowcase catalog={membershipCatalog} mode="homepage" />

      {/* 3. WHY FAMILIES CHOOSE AGAPI */}
      <section className="bg-[#FFFFFF] border-b border-[#DDD7CA] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeader
              align="left"
              eyebrow="Why Families Choose AGAPI"
              title="Dependable Care Without Guesswork"
              description="Built on verification, honest scope boundaries, and steady communication with your family."
            />
            <Link
              href="/about"
              className="text-[13px] font-medium text-[#173D32] hover:underline shrink-0"
            >
              Read our mission →
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TRUST_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="flex items-start gap-3.5 rounded-lg border border-[#E8E3D9] bg-[#F5F1E8]/45 p-5"
                >
                  <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[#DCE5DA]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-heading text-[15px] font-semibold text-[#173D32]">
                      {pillar.title}
                    </h3>
                    <p className="text-[13px] text-[#565E59] leading-[1.55]">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. OUR INDIVIDUAL SERVICES + CITY AVAILABILITY */}
      <section className="bg-[#F5F1E8] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeader
              align="left"
              eyebrow="Our Individual Services"
              title="Book Individual Care Services Alongside or Outside a Membership"
              description="Need a standalone nursing visit, home physiotherapy, partner pathology test, or companionship session? Explore individual care options."
            />
            <Button variant="outline" size="md" asChild>
              <Link href="/services">View All Services</Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {liveServices.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
            <FamilyCareCard />
            <div className="flex flex-col justify-between rounded-lg border border-[#C6D3C3] bg-[#DCE5DA]/60 p-6 space-y-5">
              <div className="space-y-3">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#173D32]">
                  Personalized Guidance
                </p>
                <h3 className="font-heading text-[22px] font-semibold text-[#173D32] leading-snug">
                  Not sure whether to start with a single visit or a monthly
                  plan?
                </h3>
                <p className="text-[14px] text-[#282D2A] leading-[1.6]">
                  Speak with our coordinator about your parent&apos;s mobility,
                  recovery stage, or companionship needs before committing.
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5 pt-2">
                <Button variant="primary" size="md" asChild>
                  <Link href="/contact">Talk to Our Coordinator</Link>
                </Button>
                <Button variant="secondary" size="md" asChild>
                  <Link href="/book">Book Individual Visit</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ServiceAvailabilitySection areas={liveAreas} />

      {/* 5. HOW AGAPI WORKS */}
      <section className="bg-[#FFFFFF] border-b border-[#DDD7CA] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeader
            eyebrow="Clear Process"
            title="How AGAPI Works"
            description="Five structured steps designed for human coordination, clear accountability, and steady family updates."
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {HOW_IT_WORKS_STEPS.map((item) => (
              <Card key={item.step} className="h-full bg-[#F5F1E8]/45">
                <CardContent className="p-5 space-y-3">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded bg-[#173D32] text-[12px] font-semibold text-[#FFFFFF] tabular-nums">
                    {item.step}
                  </span>
                  <h3 className="font-heading text-[16px] font-semibold text-[#173D32]">
                    {item.title}
                  </h3>
                  <p className="text-[13px] text-[#565E59] leading-[1.55]">
                    {item.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 6. WHAT HAPPENS DURING A COMPANIONSHIP OR NURSING VISIT */}
      <section className="bg-[#F5F1E8] border-b border-[#DDD7CA] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeader
            eyebrow="Inside Every Home Visit"
            title="What Happens During a Companionship or Nursing Visit"
            description="Every home session follows a calm, respectful structure tailored to your parent's comfort and logged for the family."
          />

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <Card className="bg-[#FFFFFF]">
              <CardContent className="p-6 sm:p-8 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-[#DCE5DA] text-[#173D32]">
                    <HeartHandshake className="h-5 w-5" />
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#565E59]">
                    <Clock className="h-3.5 w-3.5 text-[#173D32]" />
                    <span>1-Hour Membership Session</span>
                  </span>
                </div>
                <h3 className="font-heading text-[21px] font-semibold text-[#173D32]">
                  During a Companionship Visit
                </h3>
                <ul className="space-y-2.5 text-[14px] text-[#565E59]">
                  {[
                    "Arrival check-in recorded as the companion greets your parent respectfully",
                    "Unhurried conversation, reading newspapers or books, light games, or an accompanied walk",
                    "Patient assistance with video calls, phone settings, or non-clinical daily routines",
                    "Checkout recorded and brief observation summary shared with the family",
                  ].map((line) => (
                    <li key={line} className="flex items-start gap-2.5">
                      <Check className="h-4 w-4 text-[#173D32] shrink-0 mt-1" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-[#FFFFFF]">
              <CardContent className="p-6 sm:p-8 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-[#F3EBDC] text-[#7A6336]">
                    <Stethoscope className="h-5 w-5" />
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#565E59]">
                    <Clock className="h-3.5 w-3.5 text-[#7A6336]" />
                    <span>90-Minute Nursing Visit / 8-Hour Shift</span>
                  </span>
                </div>
                <h3 className="font-heading text-[21px] font-semibold text-[#173D32]">
                  During a Nursing Support Visit
                </h3>
                <ul className="space-y-2.5 text-[14px] text-[#565E59]">
                  {[
                    "Check-in logged and prior care instructions reviewed comfortably at home",
                    "Routine vital observations (such as BP, pulse, SpO2, temperature, or glucose) when part of care plan",
                    "Prescribed medication administration or wound care strictly within nursing scope and valid prescription",
                    "Checkout timestamped and care observations communicated to the family and coordinator",
                  ].map((line) => (
                    <li key={line} className="flex items-start gap-2.5">
                      <Check className="h-4 w-4 text-[#173D32] shrink-0 mt-1" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* 7. HOW FAMILIES STAY CONNECTED THROUGH UPDATES & COORDINATION */}
      <PlatformHighlightsSlider />

      {/* 8. GENUINE TESTIMONIALS (Hidden in production until genuine stories exist) */}
      <SampleTestimonialsSection />

      {/* 9. FREQUENTLY ASKED QUESTIONS */}
      <section className="bg-[#FFFFFF] border-t border-[#DDD7CA] py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
          <SectionHeader
            eyebrow="Common Questions"
            title="Frequently Asked Questions"
            description="Clear answers on membership plans, 90-minute nursing visits, city availability, and care partner verification."
          />

          <FaqAccordion items={uniqueFaqs} />

          <div className="text-center">
            <Button variant="outline" size="md" asChild>
              <Link href="/faq">View All Frequently Asked Questions</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* 10. FINAL CONVERSION SECTION */}
      <section className="bg-[#102E26] text-[#F5F1E8] border-t border-[#B69A65]/30 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#B69A65]">
            {BRAND.name} · {BRAND.tagline}
          </p>
          <h2 className="font-heading text-[30px] sm:text-[38px] font-semibold text-[#FFFFFF] leading-[1.18]">
            Let&apos;s Find the Right Care for Your Loved Ones.
          </h2>
          <p className="text-[16px] text-[#DCE5DA] max-w-xl mx-auto">
            Speak with our care coordinator to compare monthly memberships, check
            Kanpur PIN coverage, or arrange an initial visit for your parents.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Button variant="accent" size="lg" asChild>
              <Link href="/contact">
                <span>Talk to AGAPI</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-[#F5F1E8]/40 text-[#F5F1E8] hover:bg-[#173D32]"
              asChild
            >
              <Link href="/membership">View Membership Plans</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
