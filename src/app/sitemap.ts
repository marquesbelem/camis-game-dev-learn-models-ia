import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/config/site";
import { CURATED_DUELS } from "@/data/seoData";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const duelEntries: MetadataRoute.Sitemap = CURATED_DUELS.map((duel) => ({
    url: `${SITE_CONFIG.url}/duelo/${duel.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [
    {
      url: SITE_CONFIG.url,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${SITE_CONFIG.url}/conceitos`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_CONFIG.url}/simulador`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...duelEntries,
    {
      url: `${SITE_CONFIG.url}/apoie`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.4,
    },
  ];
}
