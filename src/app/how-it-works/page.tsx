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

export const metadata: Metadata = {
  title: "How AGAPI Works",
  description:
    "Learn how families book elder-care services in Kanpur, how AGAPI verifies and assigns care professionals, and how family care updates keep you informed.",
};

const STEPS = [
  {
    number: "01",
    icon: ClipboardList,
    title: "Select the service & share requirements",
    detail:
      "Choose Nursing at Home, Physiotherapy at Home, Pathology Sample Collection, or Elderly Companionship. Add your parent's profile, emergency contact, Kanpur PIN code, and any specific care notes or prescriptions.",
  },
  {
    number: "02",
    icon: CheckCircle2,
    title: "Request your preferred date & slot",
    detail:
      "Select a morning, afternoon, or shift window that suits your parent's comfort. During our Kanpur launch, we review every request personally rather than assuming blind automated availability.",
  },
  {
    number: "03",
    icon: UserCheck,
    title: "AGAPI operations confirms & assigns",
    detail:
      "Our Kanpur coordinator verifies scope and assigns an admin-approved care professional whose qualifications match your request. You see their verified details inside your family dashboard.",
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
  return (
    <div className="bg-[#ffffff] py-14 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-10">
        <SectionHeader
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
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#0d0c22] text-[12px] font-bold text-[#ffffff] tabular-nums">
                      {step.number}
                    </span>
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#fdedf3] text-[#ea4c89]">
                      <Icon className="h-4 w-4" />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <h2 className="text-[18px] font-bold text-[#0d0c22]">
                      {step.title}
                    </h2>
                    <p className="text-[14px] text-[#524b63] leading-[21px]">
                      {step.detail}
                    </p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="rounded-[24px] bg-[#fdedf3] p-8 sm:p-10 text-center space-y-4">
          <h2 className="text-[24px] sm:text-[32px] font-bold text-[#000000]">
            Ready to schedule support in Kanpur?
          </h2>
          <p className="text-[15px] text-[#524b63] max-w-xl mx-auto">
            Submit a booking request in a few guided steps, or explore our four
            services first.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-1">
            <Button variant="primary" size="lg" asChild>
              <Link href="/book">
                Book a Service
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link href="/services">Explore Services</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
