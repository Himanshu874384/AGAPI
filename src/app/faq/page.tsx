import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { SectionHeader } from "@/components/ui/section-header";
import { FaqAccordion } from "@/components/public/FaqAccordion";
import { GENERAL_FAQS } from "@/config/faqs";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildPageMetadata,
} from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildPageMetadata({
  title: "Frequently Asked Questions | AGAPI Elder Care",
  absoluteTitle: "Frequently Asked Questions | AGAPI Elder Care India",
  description:
    "Answers to common questions about AGAPI's elder-care platform across India, active operations in Kanpur, booking confirmation, and care partner vetting.",
  path: "/faq",
});

export default async function FaqPage() {
  let faqItems: { question: string; answer: string }[] = GENERAL_FAQS;
  try {
    const supabase = await createSupabaseServerClient();
    const { data } = await supabase
      .from("site_faqs")
      .select("question, answer")
      .eq("is_published", true)
      .order("display_order", { ascending: true });
    if (data && data.length > 0) {
      faqItems = data;
    }
  } catch {
    // Fall back gracefully
  }

  const jsonLdScripts = [
    buildBreadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "FAQs", path: "/faq" },
    ]),
    buildFaqJsonLd(faqItems),
  ];

  return (
    <div className="bg-[#F5F1E8] py-14 sm:py-16">
      {jsonLdScripts.map((schema, idx) => (
        <script
          key={idx}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-10">
        <SectionHeader
          as="h1"
          eyebrow="Help & Clarity"
          title="Frequently Asked Questions"
          description="Everything families ask about AGAPI's elder-care platform, active availability in Kanpur, and care partner vetting."
        />

        <FaqAccordion items={faqItems} headingAs="h2" />

        <div className="text-center pt-4 space-y-3">
          <p className="text-[14px] text-[#565E59]">
            Still have a specific question about your parent&apos;s care?
          </p>
          <Button variant="primary" size="md" asChild>
            <Link href="/contact">Contact Support</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
