import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, FileCheck2, ShieldAlert } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SectionHeader } from "@/components/ui/section-header";

export const metadata: Metadata = {
  title: "Become a Care Partner",
  description:
    "Apply to join AGAPI in Kanpur as a nurse, physiotherapist, pathology collection partner, or elderly care companion.",
};

const ROLES = [
  {
    title: "Home Nurses (ANM / GNM / B.Sc.)",
    description:
      "Provide compassionate home nursing support, vital monitoring, wound dressing, and prescribed medication administration.",
  },
  {
    title: "Physiotherapists (BPT / MPT)",
    description:
      "Deliver structured home mobility, joint stiffness, balance, and post-surgical rehabilitation sessions for seniors.",
  },
  {
    title: "Pathology Collection Partners",
    description:
      "Partner with AGAPI through authorized diagnostic laboratories for hygienic doorstep sample collection in Kanpur.",
  },
  {
    title: "Elderly Care Companions",
    description:
      "Offer dignified, non-clinical companionship—conversation, walks, reading, digital help, and accompanied outings.",
  },
] as const;

export default function CarePartnersPage() {
  return (
    <div className="bg-[#ffffff] py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-5">
          <Badge variant="pro-plus">Kanpur Care Network</Badge>
          <SectionHeader
            title="Partner With AGAPI to Deliver Dignified Elder Care"
            description="We welcome compassionate, qualified nurses, physiotherapists, authorized diagnostic partners, and care companions serving Kanpur families."
          />
          <Button variant="primary" size="lg" asChild>
            <Link href="/pro/apply">
              Apply as a Care Partner
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {ROLES.map((role) => (
            <Card key={role.title}>
              <CardHeader>
                <CardTitle>{role.title}</CardTitle>
              </CardHeader>
              <CardContent className="text-[14px] text-[#524b63] leading-[20px]">
                {role.description}
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="rounded-[24px] border border-[#e7e7e9] bg-[#faf9fb] p-6 sm:p-8 grid grid-cols-1 gap-6 md:grid-cols-2 items-center">
          <div className="space-y-2.5">
            <div className="flex items-center gap-2 text-[#0d0c22]">
              <FileCheck2 className="h-5 w-5 text-[#ea4c89]" />
              <h2 className="text-[20px] font-bold">
                Verification Before Assignment
              </h2>
            </div>
            <p className="text-[14px] text-[#524b63] leading-[21px]">
              Submitting an application is only the first step. Every care
              partner&apos;s identity documents, qualifications, and service area
              eligibility are manually reviewed by AGAPI administrators before
              approval.
            </p>
          </div>
          <div className="space-y-2.5 text-[14px] text-[#0d0c22]">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-[21px] w-[23px] items-center justify-center rounded-full bg-[#fdedf3] text-[#ea4c89]">
                <Check className="h-3.5 w-3.5 stroke-[2.5]" />
              </span>
              <span>Identity &amp; qualification document review</span>
            </div>
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-[21px] w-[23px] items-center justify-center rounded-full bg-[#fdedf3] text-[#ea4c89]">
                <Check className="h-3.5 w-3.5 stroke-[2.5]" />
              </span>
              <span>Clear booking assignments &amp; visit schedules</span>
            </div>
            <div className="flex items-center gap-2.5">
              <ShieldAlert className="h-4 w-4 text-[#ea4c89] ml-0.5" />
              <span>Zero auto-approval without administrator verification</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
