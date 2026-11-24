/**
 * src/app/sitemap.ts
 *
 * Generates the XML sitemap at /sitemap.xml.
 * Next.js serialises the returned array automatically.
 * metadataBase in layout.tsx resolves relative URLs — absolute base
 * is set explicitly here for reliability.
 */

import type { MetadataRoute } from "next";
import { ARTICLES } from "@/lib/articles";

const BASE = "https://geowindturbine.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] }[] = [
    { path: "/",           priority: 1.0, changeFrequency: "weekly"  },
    { path: "/about",      priority: 0.7, changeFrequency: "monthly" },
    { path: "/technology", priority: 0.8, changeFrequency: "monthly" },
    { path: "/solutions",  priority: 0.8, changeFrequency: "monthly" },
    { path: "/industries", priority: 0.7, changeFrequency: "monthly" },
    { path: "/resources",  priority: 0.7, changeFrequency: "weekly"  },
    { path: "/contact",    priority: 0.6, changeFrequency: "monthly" },
  ];

  const articleRoutes = ARTICLES.map((a) => ({
    path: `/resources/${a.slug}`,
    priority: 0.8 as const,
    changeFrequency: "monthly" as const,
  }));

  return [...staticRoutes, ...articleRoutes].map(({ path, priority, changeFrequency }) => ({
    url:             `${BASE}${path}`,
    lastModified:    new Date(),
    changeFrequency,
    priority,
  }));
}
