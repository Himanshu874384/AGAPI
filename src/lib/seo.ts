import type { Metadata } from "next";
import { BRAND } from "@/config/brand";
import { publicEnv } from "@/lib/env";
import type { ServiceDefinition } from "@/types/domain";

export const SITE_URL = publicEnv.siteUrl;
export const DEFAULT_OG_IMAGE = "/images/hero-family-care.jpg";

interface BuildPageMetadataInput {
  title: string;
  absoluteTitle?: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
  noIndex?: boolean;
  keywords?: string[];
}

export function absoluteUrl(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return normalized === "/" ? `${SITE_URL}/` : `${SITE_URL}${normalized}`;
}

/**
 * Standardized Next.js Metadata builder with explicit canonical URLs,
 * Open Graph tags, Twitter/X cards, and robots directives.
 */
export function buildPageMetadata({
  title,
  absoluteTitle,
  description,
  path,
  image = DEFAULT_OG_IMAGE,
  imageAlt = "AGAPI — Elder Care Services in Kanpur",
  noIndex = false,
  keywords,
}: BuildPageMetadataInput): Metadata {
  const canonicalUrl = absoluteUrl(path);
  const ogTitle = absoluteTitle ?? `${title} | ${BRAND.name}`;
  const ogImageUrl = image.startsWith("http") ? image : `${SITE_URL}${image}`;

  return {
    title: absoluteTitle ? { absolute: absoluteTitle } : title,
    description,
    keywords,
    alternates: {
      canonical: canonicalUrl,
    },
    robots: noIndex
      ? {
          index: false,
          follow: false,
          googleBot: { index: false, follow: false },
        }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
          },
        },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: canonicalUrl,
      siteName: BRAND.name,
      title: ogTitle,
      description,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 900,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description,
      images: [ogImageUrl],
    },
  };
}

export function buildOrganizationJsonLd() {
  const telephone = `+${publicEnv.supportPhone.replace(/\D/g, "").replace(/^91/, "91-")}`;
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: BRAND.name,
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/images/agapi-logo.png`,
    slogan: BRAND.tagline,
    description: BRAND.heroSupporting,
    telephone,
    areaServed: {
      "@type": "City",
      name: BRAND.launchCity,
      containedInPlace: {
        "@type": "State",
        name: BRAND.launchState,
        containedInPlace: {
          "@type": "Country",
          name: BRAND.launchCountry,
        },
      },
    },
    ...(publicEnv.supportEmail ? { email: publicEnv.supportEmail } : {}),
  };
}

export function buildLocalBusinessJsonLd() {
  const telephone = `+${publicEnv.supportPhone.replace(/\D/g, "").replace(/^91/, "91-")}`;
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Agapi",
    url: `${SITE_URL}/`,
    image: `${SITE_URL}/images/hero-family-care.jpg`,
    logo: `${SITE_URL}/images/agapi-logo.png`,
    slogan: BRAND.tagline,
    description:
      "Coordinated home elder-care platform in Kanpur, Uttar Pradesh offering Nursing at Home, Physiotherapy at Home, partner lab Pathology Sample Collection, and Elderly Companionship.",
    priceRange: "₹₹",
    telephone,
    address: {
      "@type": "PostalAddress",
      addressLocality: BRAND.launchCity,
      addressRegion: BRAND.launchState,
      addressCountry: "IN",
    },
    areaServed: {
      "@type": "City",
      name: "Kanpur",
      addressRegion: "UP",
      addressCountry: "IN",
    },
    ...(publicEnv.supportEmail ? { email: publicEnv.supportEmail } : {}),
  };
}

export function buildWebSiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: BRAND.name,
    url: `${SITE_URL}/`,
    potentialAction: {
      "@type": "SearchAction",
      target: `${SITE_URL}/services?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
}

export function buildBreadcrumbJsonLd(
  items: { name: string; path: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function buildServiceJsonLd(
  service: ServiceDefinition,
  path: string
) {
  const lowestPrice =
    service.indicativeTiers.length > 0
      ? Math.min(...service.indicativeTiers.map((t) => t.pricePaise)) / 100
      : null;

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${service.name} in Kanpur`,
    serviceType: service.categoryLabel,
    description: service.shortDescription,
    url: absoluteUrl(path),
    image: `${SITE_URL}${service.imagePath}`,
    provider: {
      "@type": "Organization",
      name: BRAND.name,
      url: SITE_URL,
    },
    areaServed: {
      "@type": "City",
      name: BRAND.launchCity,
      containedInPlace: {
        "@type": "State",
        name: BRAND.launchState,
      },
    },
    ...(lowestPrice !== null
      ? {
          offers: {
            "@type": "Offer",
            priceCurrency: "INR",
            price: String(lowestPrice),
            availability: "https://schema.org/InStock",
            url: absoluteUrl(`/book?service=${service.slug}`),
          },
        }
      : {}),
  };
}

export function buildFaqJsonLd(
  items: readonly { question: string; answer: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
