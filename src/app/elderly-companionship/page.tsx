import type { Metadata } from "next";
import { CareGuideLandingPage } from "@/components/public/CareGuideLandingPage";
import { CARE_GUIDES } from "@/config/careGuides";
import { buildPageMetadata } from "@/lib/seo";

const guide = CARE_GUIDES["elderly-companionship"];

export const metadata: Metadata = buildPageMetadata({
  title: guide.seoTitle,
  absoluteTitle: guide.seoTitle,
  description: guide.metaDescription,
  path: guide.path,
  image: guide.imagePath,
  imageAlt: guide.imageAlt,
  keywords: guide.keywords,
});

export default function ElderlyCompanionshipPage() {
  return <CareGuideLandingPage guide={guide} />;
}
