/**
 * src/app/robots.ts
 *
 * Generates robots.txt at /robots.txt.
 * Allows all crawlers and points to the sitemap.
 */

import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: "https://geowindturbine.com/sitemap.xml",
  };
}
