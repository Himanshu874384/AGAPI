import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BellRing,
  CheckCircle2,
  ClipboardList,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { SectionHeader } from "@/components/ui/section-header";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "How AGAPI Works | Home Elder Care Coordination",
  absoluteTitle: "How AGAPI Works | Home Elder Care Coordination in India",
  description:
    "See how families verify city availability, request elder-care services, get matched with verified professionals, and receive structured visit updates.",
  path: "/how-it-works",
});

const STEPS = [
  {
    number: "01",
    icon: ClipboardList,
    title: "Check availability & share care requirements",
    detail:
      "Confirm whether your parent's city and PIN code are currently active (currently operational in Kanpur, UP). Choose Nursing at Home, Physiotherapy at Home, Pathology Sample Collection, or Elderly Companionship, and add your parent's profile and emergency contact.",
  },
  {
    number: "02",
    icon: CheckCircle2,
    title: "Request your preferred date & slot",
    detail:
      "Select a morning, afternoon, or shift window that suits your parent's routine. Every request is reviewed personally by our operations team before confirmation.",
  },
  {
    number: "03",
    icon: UserCheck,
    title: "AGAPI operations confirms & assigns",
    detail:
      "Our local coordinator verifies scope and assigns an admin-approved care professional whose qualifications match your request. Verified partner details appear directly inside your family dashboard.",
  },
  {
    number: "04",
    icon: ShieldCheck,
    title: "Tracked check-in & check-out",
    detail:
      "Assigned care professionals record check-in and check-out times on the platform so families have transparent visit accountability.",
  },
  {
    number: "05",
    icon: BellRing,
    title: "Receive Family Care Updates",
    detail:
      "After the visit concludes, structured observations, family-approved activities, and follow-up notes appear in your dashboard—keeping you connected even from another city or country.",
  },
] as const;

export default function HowItWorksPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "How It Works", path: "/how-it-works" },
  ]);

  return (
    <div className="bg-[#F5F1E8] py-14 sm:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-10">
        <SectionHeader
          as="h1"
          eyebrow="Transparent Coordination"
          title="How AGAPI Works for Your Family"
          description="Every step is built around clarity, human oversight, and dependable communication with your family."
        />

        <div className="space-y-4">
          {STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <Card key={step.number}>
                <CardContent className="p-6 flex flex-col gap-4 sm:flex-row sm:items-start">
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded bg-[#173D32] text-[12px] font-semibold text-[#FFFFFF] tabular-nums">
                      {step.number}
                    </span>
                    <div className="flex h-9 w-9 items-center justify-center rounded-md bg-[#DCE5DA] text-[#173D32]">
                      <Icon className="h-4 w-4" />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <h2 className="font-heading text-[18px] font-semibold text-[#173D32]">
                      {step.title}
                    </h2>
                    <p className="text-[14px] text-[#565E59] leading-[1.6]">
                      {step.detail}
                    </p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="rounded-lg bg-[#102E26] text-[#F5F1E8] p-8 sm:p-10 text-center space-y-4">
          <h2 className="font-heading text-[26px] sm:text-[32px] font-semibold text-[#FFFFFF]">
            Ready to check availability or schedule care?
          </h2>
          <p className="text-[15px] text-[#DCE5DA] max-w-xl mx-auto">
            Verify city coverage in seconds or explore our four core elder-care
            services first.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-1">
            <Button variant="accent" size="lg" asChild>
              <Link href="/book">
                <span>Book a Service</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-[#F5F1E8]/40 text-[#F5F1E8] hover:bg-[#173D32]"
              asChild
            >
              <Link href="/services">Explore Services</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
