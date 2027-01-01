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
  imageAlt = "AGAPI — Trusted Elder Care Platform in India",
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
    "@id": `${SITE_URL}/#organization`,
    name: "Agapi",
    alternateName: BRAND.name,
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/images/agapi-logo.png`,
    slogan: BRAND.tagline,
    description:
      "AGAPI is building a trusted elder-care platform across India connecting families with verified home nursing, physiotherapy, authorized diagnostic sample collection, and elderly companionship—currently operational in Kanpur, Uttar Pradesh.",
    telephone,
    areaServed: {
      "@type": "Country",
      name: BRAND.launchCountry,
    },
    ...(publicEnv.supportEmail ? { email: publicEnv.supportEmail } : {}),
  };
}

export function buildLocalBusinessJsonLd(services?: ServiceDefinition[]) {
  const telephone = `+${publicEnv.supportPhone.replace(/\D/g, "").replace(/^91/, "91-")}`;
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${SITE_URL}/#localbusiness`,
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
    ...(services && services.length > 0
      ? {
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "Elder Care Services in Kanpur",
            itemListElement: services.map((s) => ({
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: `${s.name} in Kanpur`,
                url: absoluteUrl(`/services/${s.slug}`),
              },
            })),
          },
        }
      : {}),
    ...(publicEnv.supportEmail ? { email: publicEnv.supportEmail } : {}),
  };
}

export function buildWebSiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: BRAND.name,
    url: `${SITE_URL}/`,
    publisher: { "@id": `${SITE_URL}/#organization` },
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
  const telephone = `+${publicEnv.supportPhone.replace(/\D/g, "").replace(/^91/, "91-")}`;
  const lowestPrice =
    service.indicativeTiers.length > 0
      ? Math.min(...service.indicativeTiers.map((t) => t.pricePaise)) / 100
      : null;

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${absoluteUrl(path)}#service`,
    name: service.name,
    serviceType: service.categoryLabel,
    description: service.shortDescription,
    url: absoluteUrl(path),
    image: `${SITE_URL}${service.imagePath}`,
    provider: {
      "@type": "LocalBusiness",
      name: "Agapi",
      url: `${SITE_URL}/`,
      telephone,
      address: {
        "@type": "PostalAddress",
        addressLocality: BRAND.launchCity,
        addressRegion: BRAND.launchState,
        addressCountry: "IN",
      },
    },
    areaServed: {
      "@type": "City",
      name: "Kanpur",
      addressRegion: "UP",
      addressCountry: "IN",
    },
    ...(service.indicativeTiers.length > 0
      ? {
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: `${service.name} Options in Kanpur`,
            itemListElement: service.indicativeTiers.map((tier) => ({
              "@type": "Offer",
              name: tier.tierName,
              priceCurrency: "INR",
              price: String(tier.pricePaise / 100),
              availability: "https://schema.org/InStock",
              url: absoluteUrl(`/book?service=${service.slug}`),
            })),
          },
        }
      : {}),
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

export function buildArticleJsonLd(article: {
  title: string;
  description: string;
  path: string;
  image: string;
  publishedAt: string;
  updatedAt?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    url: absoluteUrl(article.path),
    image: `${SITE_URL}${article.image}`,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt ?? article.publishedAt,
    author: {
      "@type": "Organization",
      name: "AGAPI Care Editorial Team",
      url: `${SITE_URL}/about`,
    },
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": absoluteUrl(article.path),
    },
  };
}
