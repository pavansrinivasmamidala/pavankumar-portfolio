import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { siteUrls } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrls.portfolio;
  return [
    { url: `${base}/`, changeFrequency: "monthly", priority: 1 },
    ...projects.map((p) => ({
      url: `${base}/work/${p.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: `${base}/colophon`, changeFrequency: "yearly", priority: 0.5 },
  ];
}
