import type { MetadataRoute } from "next";
import { CORE_SERVICES } from "@/config/services";
import { publicEnv } from "@/lib/env";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = publicEnv.siteUrl;
  const staticRoutes = [
    "",
    "/services",
    "/family-care",
    "/how-it-works",
    "/about",
    "/care-partners",
    "/contact",
    "/faq",
    "/privacy-policy",
    "/terms",
    "/refund-policy",
  ];

  const serviceRoutes = CORE_SERVICES.map((s) => `/services/${s.slug}`);

  return [...staticRoutes, ...serviceRoutes].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route.startsWith("/services") ? 0.9 : 0.7,
  }));
}
