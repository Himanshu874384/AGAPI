import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { SectionHeader } from "@/components/ui/section-header";
import { FaqAccordion } from "@/components/public/FaqAccordion";
import { GENERAL_FAQS } from "@/config/faqs";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Answers to common questions about AGAPI's elder-care services in Kanpur, booking confirmation, care partner vetting, and remote family updates.",
};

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
    // Fall back gracefully to canonical FAQs
  }

  return (
    <div className="bg-[#ffffff] py-14 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-10">
        <SectionHeader
          eyebrow="Help & Clarity"
          title="Frequently Asked Questions"
          description="Everything families ask before booking care for their parents in Kanpur."
        />

        <FaqAccordion items={faqItems} />

        <div className="text-center pt-4 space-y-3">
          <p className="text-[14px] text-[#524b63]">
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
