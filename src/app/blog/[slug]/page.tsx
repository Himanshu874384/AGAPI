import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, Info } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { BLOG_ARTICLES, getBlogArticleBySlug } from "@/config/blog";
import {
  buildArticleJsonLd,
  buildBreadcrumbJsonLd,
  buildPageMetadata,
} from "@/lib/seo";

interface BlogArticlePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return BLOG_ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: BlogArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getBlogArticleBySlug(slug);
  if (!article) return {};

  return buildPageMetadata({
    title: article.seoTitle,
    absoluteTitle: article.seoTitle,
    description: article.metaDescription,
    path: `/blog/${article.slug}`,
    image: article.imagePath,
    imageAlt: article.imageAlt,
    keywords: article.keywords,
  });
}

export default async function BlogArticlePage({ params }: BlogArticlePageProps) {
  const { slug } = await params;
  const article = getBlogArticleBySlug(slug);
  if (!article) {
    notFound();
  }

  const path = `/blog/${article.slug}`;
  const jsonLdScripts = [
    buildBreadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Elder Care Guides", path: "/blog" },
      { name: article.title, path },
    ]),
    buildArticleJsonLd({
      title: article.title,
      description: article.metaDescription,
      path,
      image: article.imagePath,
      publishedAt: article.publishedAt,
    }),
  ];

  const siblingArticles = BLOG_ARTICLES.filter((a) => a.slug !== slug).slice(
    0,
    3
  );

  return (
    <article className="bg-[#F5F1E8] py-12 sm:py-16">
      {jsonLdScripts.map((schema, idx) => (
        <script
          key={idx}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-[13px] font-medium text-[#565E59]"
        >
          <Link href="/" className="hover:text-[#173D32]">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link href="/blog" className="hover:text-[#173D32]">
            Blog
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-[#173D32] truncate max-w-[260px] sm:max-w-none">
            {article.title}
          </span>
        </nav>

        {/* Article Header */}
        <header className="space-y-4">
          <div className="flex flex-wrap items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#7A6336]">
            <Badge variant="sage">{article.category}</Badge>
            <span>{article.readTime}</span>
            <span className="text-[#6E7671]">· By AGAPI Care Editorial Team</span>
          </div>

          <h1 className="font-heading text-[32px] sm:text-[40px] font-semibold leading-[1.15] text-[#173D32]">
            {article.title}
          </h1>

          <p className="text-[16px] sm:text-[17px] text-[#565E59] leading-[1.65]">
            {article.excerpt}
          </p>
        </header>

        {/* Hero Visual */}
        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg border border-[#DDD7CA] bg-[#DCE5DA]/40 agapi-card-shadow">
          <Image
            src={article.imagePath}
            alt={article.imageAlt}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 896px"
            className="object-cover"
          />
        </div>

        {/* Key Takeaways Box */}
        <Card className="bg-[#FFFFFF] border-[#C6D3C3]">
          <CardContent className="p-6 space-y-3">
            <h2 className="font-heading text-[18px] font-semibold text-[#173D32]">
              Key Takeaways for Families
            </h2>
            <ul className="space-y-2.5">
              {article.keyTakeaways.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-[14px] text-[#282D2A] leading-[1.6]"
                >
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded bg-[#DCE5DA] text-[#173D32]">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        {/* Body Sections */}
        <div className="rounded-lg border border-[#DDD7CA] bg-[#FFFFFF] p-6 sm:p-10 space-y-8">
          {article.sections.map((section) => (
            <section key={section.heading} className="space-y-3">
              <h2 className="font-heading text-[22px] sm:text-[24px] font-semibold text-[#173D32]">
                {section.heading}
              </h2>
              {section.paragraphs.map((p, idx) => (
                <p
                  key={idx}
                  className="text-[15px] text-[#282D2A] leading-[1.75]"
                >
                  {p}
                </p>
              ))}
              {section.bullets && section.bullets.length > 0 && (
                <ul className="space-y-2 pt-1 pl-1">
                  {section.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex items-start gap-2.5 text-[14px] text-[#565E59] leading-[1.65]"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 rounded-full bg-[#B69A65] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          {/* Medical Scope Disclaimer */}
          <div className="rounded-md border border-[#C6D3C3] bg-[#F5F1E8] p-4 flex items-start gap-3 text-[13px] text-[#565E59]">
            <Info className="h-4 w-4 text-[#173D32] shrink-0 mt-0.5" />
            <p>
              This guide shares general care-planning information for families
              and does not constitute medical advice or diagnosis. AGAPI does
              not offer virtual or in-person doctor consultations; please consult
              your parent&apos;s treating physician for clinical questions.
            </p>
          </div>
        </div>

        {/* Relevant AGAPI Services */}
        <div className="rounded-lg border border-[#DDD7CA] bg-[#DCE5DA]/55 p-6 sm:p-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#7A6336]">
              Explore Related Support
            </p>
            <div className="flex flex-wrap gap-3">
              {article.relatedServiceLinks.map((lnk) => (
                <Link
                  key={lnk.href}
                  href={lnk.href}
                  className="inline-flex items-center gap-1 rounded-md border border-[#C6D3C3] bg-[#FFFFFF] px-3 py-1.5 text-[13px] font-medium text-[#173D32] hover:border-[#173D32]"
                >
                  <span>{lnk.label}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              ))}
            </div>
          </div>

          <Button variant="primary" size="md" asChild className="shrink-0">
            <Link href="/book">Book a Service</Link>
          </Button>
        </div>

        {/* More Articles */}
        <div className="space-y-5 pt-4 border-t border-[#DDD7CA]">
          <div className="flex items-center justify-between">
            <h2 className="font-heading text-[20px] font-semibold text-[#173D32]">
              More Care Guides
            </h2>
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#173D32] hover:underline"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>All articles</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {siblingArticles.map((sib) => (
              <Card key={sib.slug} className="bg-[#FFFFFF]">
                <CardContent className="p-4 space-y-2">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#7A6336]">
                    {sib.category}
                  </p>
                  <h3 className="font-heading text-[15px] font-semibold text-[#173D32] leading-snug">
                    <Link href={`/blog/${sib.slug}`} className="hover:underline">
                      {sib.title}
                    </Link>
                  </h3>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
