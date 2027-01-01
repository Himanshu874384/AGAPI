import type { MetadataRoute } from "next";
import { BLOG_ARTICLES } from "@/config/blog";
import { CORE_SERVICES } from "@/config/services";
import { publicEnv } from "@/lib/env";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = publicEnv.siteUrl;
  const now = new Date();

  const entries: {
    path: string;
    changeFrequency: "weekly" | "monthly" | "yearly";
    priority: number;
  }[] = [
    { path: "/", changeFrequency: "weekly", priority: 1.0 },
    { path: "/elder-care", changeFrequency: "weekly", priority: 0.95 },
    { path: "/elderly-caretaker", changeFrequency: "weekly", priority: 0.95 },
    { path: "/home-nursing", changeFrequency: "weekly", priority: 0.95 },
    { path: "/physiotherapy-at-home", changeFrequency: "weekly", priority: 0.95 },
    { path: "/elderly-companionship", changeFrequency: "weekly", priority: 0.95 },
    { path: "/membership", changeFrequency: "weekly", priority: 0.95 },
    { path: "/elder-care/kanpur", changeFrequency: "weekly", priority: 0.95 },
    { path: "/locations", changeFrequency: "weekly", priority: 0.85 },
    { path: "/locations/kanpur", changeFrequency: "weekly", priority: 0.85 },
    { path: "/services", changeFrequency: "weekly", priority: 0.9 },
    ...CORE_SERVICES.map((s) => ({
      path: `/services/${s.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
    { path: "/blog", changeFrequency: "weekly", priority: 0.85 },
    ...BLOG_ARTICLES.map((a) => ({
      path: `/blog/${a.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { path: "/family-care", changeFrequency: "monthly", priority: 0.85 },
    { path: "/how-it-works", changeFrequency: "monthly", priority: 0.8 },
    { path: "/about", changeFrequency: "monthly", priority: 0.75 },
    { path: "/care-partners", changeFrequency: "monthly", priority: 0.75 },
    { path: "/contact", changeFrequency: "monthly", priority: 0.75 },
    { path: "/faq", changeFrequency: "monthly", priority: 0.75 },
    { path: "/privacy-policy", changeFrequency: "yearly", priority: 0.4 },
    { path: "/terms", changeFrequency: "yearly", priority: 0.4 },
    { path: "/refund-policy", changeFrequency: "yearly", priority: 0.4 },
  ];

  return entries.map((entry) => ({
    url: entry.path === "/" ? `${baseUrl}/` : `${baseUrl}${entry.path}`,
    lastModified: now,
    changeFrequency: entry.changeFrequency,
    priority: entry.priority,
  }));
}
