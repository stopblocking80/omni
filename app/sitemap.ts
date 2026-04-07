import type { MetadataRoute } from "next";
import { siteConfig } from "./lib/site";
import { sectors } from "./lib/sectors";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const sectorRoutes = sectors.map((sector) => ({
    url: `${siteConfig.url}/sectors/${sector.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.85,
  }));

  return [
    {
      url: siteConfig.url,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${siteConfig.url}/sectors`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${siteConfig.url}/contact`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...sectorRoutes,
  ];
}
