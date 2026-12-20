import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, FileCheck2, ShieldAlert } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SectionHeader } from "@/components/ui/section-header";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Become a Care Partner | AGAPI India Elder Care Network",
  absoluteTitle: "Become a Care Partner | AGAPI India Elder Care Network",
  description:
    "Apply to join AGAPI's verified elder-care network as a home nurse, physiotherapist, partner lab phlebotomist, or elderly companion. Currently onboarding in Kanpur.",
  path: "/care-partners",
});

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
      "Partner with AGAPI through authorized diagnostic laboratories for hygienic doorstep sample collection.",
  },
  {
    title: "Elderly Care Companions",
    description:
      "Offer dignified, non-clinical companionship—conversation, walks, reading, digital help, and accompanied outings.",
  },
] as const;

export default function CarePartnersPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Become a Care Partner", path: "/care-partners" },
  ]);

  return (
    <div className="bg-[#F5F1E8] py-14 sm:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-5">
          <Badge variant="gold">India Care Network · Launching in Kanpur</Badge>
          <SectionHeader
            as="h1"
            title="Partner With AGAPI to Deliver Dignified Elder Care"
            description="We welcome compassionate, qualified nurses, physiotherapists, authorized diagnostic partners, and care companions as we grow across India—currently actively onboarding in Kanpur, UP."
          />
          <Button variant="primary" size="lg" asChild>
            <Link href="/pro/apply">
              <span>Apply as a Care Partner</span>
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
              <CardContent className="text-[14px] text-[#565E59] leading-[1.6]">
                {role.description}
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="rounded-lg border border-[#C6D3C3] bg-[#DCE5DA]/60 p-6 sm:p-8 grid grid-cols-1 gap-6 md:grid-cols-2 items-center">
          <div className="space-y-2.5">
            <div className="flex items-center gap-2 text-[#173D32]">
              <FileCheck2 className="h-5 w-5" />
              <h2 className="font-heading text-[20px] font-semibold">
                Verification Before Assignment
              </h2>
            </div>
            <p className="text-[14px] text-[#282D2A] leading-[1.6]">
              Submitting an application is only the first step. Every care
              partner&apos;s identity documents, qualifications, and service
              area eligibility are manually reviewed by AGAPI administrators
              before approval.
            </p>
          </div>
          <div className="space-y-2.5 text-[14px] text-[#282D2A]">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-[#FFFFFF] text-[#173D32]">
                <Check className="h-3.5 w-3.5" />
              </span>
              <span>Identity &amp; qualification document review</span>
            </div>
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-[#FFFFFF] text-[#173D32]">
                <Check className="h-3.5 w-3.5" />
              </span>
              <span>Clear booking assignments &amp; visit schedules</span>
            </div>
            <div className="flex items-center gap-2.5">
              <ShieldAlert className="h-4 w-4 text-[#6E5629] ml-0.5" />
              <span>Zero auto-approval without administrator verification</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
