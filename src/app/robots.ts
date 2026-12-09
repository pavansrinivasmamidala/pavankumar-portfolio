import type { MetadataRoute } from "next";
import { siteUrls } from "@/content/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${siteUrls.portfolio}/sitemap.xml`,
  };
}
