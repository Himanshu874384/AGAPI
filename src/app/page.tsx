import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check, MapPin, ShieldCheck } from "lucide-react";
import {
  FamilyUpdateIcon,
  KanpurPinIcon,
  TransparentRupeeIcon,
  VerifiedShieldIcon,
} from "@/components/brand/AgapiIcons";
import { CustomerReviewsSection } from "@/components/public/CustomerReviewsSection";
import { FaqAccordion } from "@/components/public/FaqAccordion";
import { MembershipPlansShowcase } from "@/components/public/MembershipPlansShowcase";
import { ServiceAvailabilitySection } from "@/components/public/ServiceAvailabilitySection";
import { ServicesCarousel } from "@/components/public/ServicesCarousel";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { SectionHeader } from "@/components/ui/section-header";
import { BRAND } from "@/config/brand";
import { GENERAL_FAQS } from "@/config/faqs";
import { HOME_INSIGHTS } from "@/config/insights";
import { getLiveMembershipCatalog } from "@/lib/data/memberships";
import { getLiveServiceAreas, getLiveServicesWithPricing } from "@/lib/data/services";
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
  title: "Elder Care at Home | Trusted Elderly Care Services – Agapi",
  absoluteTitle: "Elder Care at Home | Trusted Elderly Care Services – Agapi",
  description:
    "Trusted elder care at home in India. AGAPI connects families with verified home nurses, physiotherapists, pathology collection, and companionship—serving Kanpur.",
  path: "/",
  keywords: [
    "elder care at home",
    "elderly care services in India",
    "home nursing services",
    "elderly caretaker at home",
    "physiotherapy at home",
    "elderly companionship services",
    "elder care services in Kanpur",
  ],
});

const WHY_CHOOSE_PILLARS = [
  {
    icon: VerifiedShieldIcon,
    title: "Provider Verification",
    description:
      "Every nurse, physiotherapist, pathology collector, and companion completes manual credential verification before family assignment.",
  },
  {
    icon: KanpurPinIcon,
    title: "Personalized Coordination",
    description:
      "Dedicated human coordinators match your parent's comfort, schedule, and active location rather than automated guesswork.",
  },
  {
    icon: FamilyUpdateIcon,
    title: "Family Updates",
    description:
      "Timestamped arrival check-ins, departure logs, and structured post-visit summaries keep families informed from anywhere.",
  },
  {
    icon: TransparentRupeeIcon,
    title: "Reliability & Convenience",
    description:
      "Transparent monthly plans and single-visit pricing with clear service scopes—currently operational in Kanpur, UP.",
  },
] as const;

const FOUR_STEP_WORKFLOW = [
  {
    step: "01",
    title: "Choose a Service or Plan",
    description:
      "Pick a monthly membership or an individual home visit and confirm service availability in your parent's city.",
  },
  {
    step: "02",
    title: "Share Parent Profile & Needs",
    description:
      "Add your parent's routine notes, local emergency contact, and preferred visit schedule online.",
  },
  {
    step: "03",
    title: "Coordinator Confirms & Assigns",
    description:
      "Our coordination team verifies timing and assigns an admin-approved care professional.",
  },
  {
    step: "04",
    title: "Tracked Visit & Family Updates",
    description:
      "Receive arrival logs and structured observations in your Family Dashboard after each visit.",
  },
] as const;

const TRUST_AND_SAFETY_STANDARDS = [
  {
    title: "Admin-Controlled Partner Approval",
    description:
      "Applying to become an AGAPI Care Partner never grants automatic access. Administrators review IDs and professional qualifications before activation.",
  },
  {
    title: "Check-In & Check-Out Accountability",
    description:
      "Assigned professionals record session arrival and completion logs so families near and far see verified visit timings.",
  },
  {
    title: "Mandatory Emergency Contact & Consent",
    description:
      "Every parent profile records a local emergency contact alongside explicit digital family consent before care coordination begins.",
  },
  {
    title: "Strict Clinical Boundaries",
    description:
      "Non-clinical companionship is kept separate from licensed nursing. AGAPI does not offer virtual or in-person doctor consultations.",
  },
] as const;

export default async function HomePage() {
  const [membershipCatalog, liveServices, liveAreas] = await Promise.all([
    getLiveMembershipCatalog(false),
    getLiveServicesWithPricing(),
    getLiveServiceAreas(),
  ]);

  let faqItems = [...GENERAL_FAQS];
  try {
    const supabase = await createSupabaseServerClient();
    const { data: dbFaqs } = await supabase
      .from("site_faqs")
      .select("id, category, question, answer")
      .eq("is_published", true)
      .order("display_order", { ascending: true });

    if (dbFaqs && dbFaqs.length > 0) {
      const seen = new Set(dbFaqs.map((f) => f.question.trim().toLowerCase()));
      faqItems = [
        ...dbFaqs.map((f) => ({
          id: f.id,
          category: "General" as const,
          question: f.question,
          answer: f.answer,
        })),
        ...GENERAL_FAQS.filter(
          (g) => !seen.has(g.question.trim().toLowerCase())
        ),
      ];
    }
  } catch {
    // Keep clean curated fallback FAQs
  }

  const jsonLdScripts = [
    buildOrganizationJsonLd(),
    buildLocalBusinessJsonLd(liveServices),
    buildWebSiteJsonLd(),
    buildFaqJsonLd(faqItems),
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
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="flex items-center gap-2.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#7A6336]">
                <span className="h-px w-6 bg-[#B69A65]" aria-hidden="true" />
                <span>{BRAND.name} · {BRAND.tagline}</span>
              </div>

              <h1 className="font-heading text-[34px] sm:text-[42px] lg:text-[48px] font-semibold leading-[1.13] text-[#173D32]">
                Compassionate Elder Care, Wherever Home Is.
              </h1>

              <p className="text-[16px] text-[#565E59] leading-[1.65] max-w-xl">
                Agapi makes quality elderly care more accessible through trusted
                care professionals, personalised assistance and dependable support
                for families. Currently serving families in Kanpur.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Button variant="primary" size="lg" asChild>
                  <Link href="/book">
                    <span>Book a Service</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link href="/services">Explore Services</Link>
                </Button>
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-[13px] text-[#565E59]">
                <span className="inline-flex items-center gap-1.5">
                  <Check className="h-4 w-4 text-[#173D32]" />
                  <span>Admin-verified care professionals</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-[#173D32]" />
                  <span>
                    Operational city:{" "}
                    <Link
                      href="/elder-care/kanpur"
                      className="font-medium text-[#173D32] underline"
                    >
                      Kanpur, UP
                    </Link>
                  </span>
                </span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-[#DDD7CA] bg-[#DCE5DA]/40 agapi-card-shadow">
                <Image
                  src="/images/hero-family-care.jpg"
                  alt="Elderly Indian parents smiling comfortably at home with a compassionate caregiver"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 600px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. MAIN SERVICES */}
      <ServicesCarousel services={liveServices} />

      {/* 3. WHY CHOOSE AGAPI */}
      <section className="bg-[#F5F1E8] border-b border-[#DDD7CA] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeader
            eyebrow="Why Choose AGAPI"
            title="Trustworthy Home Care Built for Peace of Mind"
            description="Thoughtful vetting, human coordination, and steady family communication—without hospital friction."
          />

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <Card key={pillar.title} className="bg-[#FFFFFF]">
                  <CardContent className="p-6 space-y-3">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-[#DCE5DA]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-heading text-[16px] font-semibold text-[#173D32]">
                      {pillar.title}
                    </h3>
                    <p className="text-[13px] text-[#565E59] leading-[1.6]">
                      {pillar.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. HOW AGAPI WORKS */}
      <section className="bg-[#DCE5DA]/50 border-b border-[#C6D3C3] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeader
              align="left"
              eyebrow="Simple Process"
              title="How AGAPI Works"
              description="Four calm, guided steps from service selection to verified family updates."
            />
            <Link
              href="/how-it-works"
              className="text-[13px] font-semibold text-[#173D32] hover:underline shrink-0"
            >
              Read full process →
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {FOUR_STEP_WORKFLOW.map((item) => (
              <Card key={item.step} className="bg-[#FFFFFF]">
                <CardContent className="p-6 space-y-3">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded bg-[#173D32] text-[12px] font-semibold text-[#FFFFFF] tabular-nums">
                    {item.step}
                  </span>
                  <h3 className="font-heading text-[16px] font-semibold text-[#173D32]">
                    {item.title}
                  </h3>
                  <p className="text-[13px] text-[#565E59] leading-[1.6]">
                    {item.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 5. MEMBERSHIP PLANS */}
      <MembershipPlansShowcase catalog={membershipCatalog} mode="homepage" />

      {/* 6. TRUST AND SAFETY */}
      <section className="bg-[#F5F1E8] border-t border-[#DDD7CA] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeader
              align="left"
              eyebrow="Trust & Safety"
              title="Built Around Accountability at Your Parent's Doorstep"
              description="Clear screening protocols, explicit family consent, and transparent scope boundaries before every visit."
            />
            <Link
              href="/elder-care"
              className="text-[13px] font-semibold text-[#173D32] hover:underline shrink-0"
            >
              Explore elder care standards →
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {TRUST_AND_SAFETY_STANDARDS.map((item) => (
              <Card key={item.title} className="bg-[#FFFFFF]">
                <CardContent className="p-6 flex items-start gap-4">
                  <div className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-[#DCE5DA] text-[#173D32]">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="font-heading text-[16px] font-semibold text-[#173D32]">
                      {item.title}
                    </h3>
                    <p className="text-[13px] text-[#565E59] leading-[1.6]">
                      {item.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CURRENT SERVICE AVAILABILITY */}
      <ServiceAvailabilitySection areas={liveAreas} />

      {/* 8. GENUINE TESTIMONIALS (Verified Supabase reviews only) */}
      <CustomerReviewsSection />

      {/* 9. FAQS & CARE GUIDES */}
      <section className="bg-[#FFFFFF] border-t border-[#DDD7CA] py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
          <SectionHeader
            eyebrow="Common Questions"
            title="Frequently Asked Questions"
            description="Answers covering bookings, nursing visits, companionship, verification, membership plans, payments, cancellations, and family coordination."
          />

          <FaqAccordion items={faqItems} />

          <div className="text-center">
            <Button variant="outline" size="md" asChild>
              <Link href="/faq">View All Frequently Asked Questions</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Elder Care Guides & Resources */}
      <section className="bg-[#F5F1E8] border-t border-[#DDD7CA] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeader
              align="left"
              eyebrow="Updates & Guides"
              title="Practical Elder Care Resources for Families"
              description="Clear guidance for choosing home care, understanding clinical boundaries, and supporting parents from afar."
            />
            <Link
              href="/blog"
              className="text-[13px] font-semibold text-[#173D32] hover:underline shrink-0"
            >
              Browse all care articles →
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {HOME_INSIGHTS.map((article) => (
              <Card key={article.id} className="bg-[#FFFFFF]">
                <CardContent className="p-6 flex h-full flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#7A6336]">
                      {article.tag}
                    </p>
                    <h3 className="font-heading text-[17px] font-semibold text-[#173D32] leading-snug">
                      <Link href={article.href} className="hover:underline">
                        {article.title}
                      </Link>
                    </h3>
                    <p className="text-[13px] text-[#565E59] leading-[1.6]">
                      {article.summary}
                    </p>
                  </div>
                  <Link
                    href={article.href}
                    className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#173D32] hover:underline"
                  >
                    <span>{article.linkLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 10. FINAL BOOKING CTA */}
      <section className="bg-[#173D32] py-16 text-[#F5F1E8]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <h2 className="font-heading text-[28px] sm:text-[36px] font-semibold text-[#FFFFFF] leading-tight">
            Give Your Loved Ones the Care They Deserve.
          </h2>
          <p className="text-[15px] sm:text-[16px] text-[#DCE5DA] max-w-2xl mx-auto leading-[1.65]">
            Whether you need scheduled nursing support, gentle home
            physiotherapy, or dependable elderly companionship, our coordination
            team is ready to help your family.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Button variant="accent" size="lg" asChild>
              <Link href="/book">
                <span>Book a Service</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-[#F5F1E8]/40 bg-transparent text-[#FFFFFF] hover:bg-[#102E26]"
              asChild
            >
              <Link href="/contact">Talk to AGAPI</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
