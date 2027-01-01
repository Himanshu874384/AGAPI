import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { SectionHeader } from "@/components/ui/section-header";
import { BLOG_ARTICLES } from "@/config/blog";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Elder Care Guides & Family Resources | AGAPI Blog",
  absoluteTitle: "Elder Care Blog & Practical Family Care Guides | AGAPI India",
  description:
    "Read practical guides on choosing an elderly caretaker, comparing home nursing vs companions, supporting ageing parents remotely, and senior home safety in India.",
  path: "/blog",
  keywords: [
    "elder care guides India",
    "choosing elderly caretaker",
    "home care for parents blog",
    "senior safety checklist India",
  ],
});

export default function BlogIndexPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Elder Care Guides", path: "/blog" },
  ]);

  return (
    <div className="bg-[#F5F1E8] py-12 sm:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="max-w-3xl space-y-4">
          <SectionHeader
            as="h1"
            align="left"
            eyebrow="AGAPI Care Guides"
            title="Thoughtful Guides for Families Caring for Ageing Parents"
            description="Practical, grounded resources on choosing home caregivers, clarifying nursing vs. companionship scope, supporting parents from another city, and making Indian homes safer."
          />
          <div className="inline-flex items-center gap-2 rounded-md border border-[#C6D3C3] bg-[#DCE5DA]/60 px-3.5 py-2 text-[12px] text-[#173D32]">
            <BookOpen className="h-4 w-4 shrink-0" />
            <span>
              Informational guides only—always consult your parent&apos;s
              treating physician for personal medical diagnosis or prescriptions.
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {BLOG_ARTICLES.map((article) => (
            <Card
              key={article.slug}
              className="flex flex-col overflow-hidden bg-[#FFFFFF] transition-colors hover:border-[#B69A65]"
            >
              <Link
                href={`/blog/${article.slug}`}
                className="relative aspect-[16/10] w-full overflow-hidden bg-[#DCE5DA]/40 block"
              >
                <Image
                  src={article.imagePath}
                  alt={article.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 400px"
                  className="object-cover"
                />
              </Link>
              <CardContent className="p-6 flex flex-1 flex-col justify-between space-y-4">
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#7A6336]">
                    <span>{article.category}</span>
                    <span className="text-[#6E7671]">{article.readTime}</span>
                  </div>
                  <h2 className="font-heading text-[18px] font-semibold text-[#173D32] leading-snug">
                    <Link
                      href={`/blog/${article.slug}`}
                      className="hover:underline"
                    >
                      {article.title}
                    </Link>
                  </h2>
                  <p className="text-[14px] text-[#565E59] leading-[1.6]">
                    {article.excerpt}
                  </p>
                </div>

                <Link
                  href={`/blog/${article.slug}`}
                  className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#173D32] hover:underline pt-2"
                >
                  <span>Read full guide</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="rounded-lg border border-[#DDD7CA] bg-[#173D32] p-8 sm:p-10 text-[#F5F1E8] flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-2 max-w-xl">
            <Badge variant="gold">Need Tailored Advice?</Badge>
            <h2 className="font-heading text-[24px] font-semibold text-[#FFFFFF]">
              Speak With an AGAPI Care Coordinator
            </h2>
            <p className="text-[14px] text-[#DCE5DA] leading-[1.6]">
              Share your parent&apos;s routine and needs—we will help you decide
              between scheduled companionship, physiotherapy, nursing support,
              or monthly memberships.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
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
              <Link href="/contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
