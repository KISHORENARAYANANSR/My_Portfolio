import type { MetadataRoute } from "next";
import { siteContent } from "@/data/content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteContent.site.url,
      lastModified: new Date("2026-11-29"),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
