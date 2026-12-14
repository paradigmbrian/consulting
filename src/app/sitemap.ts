import type { MetadataRoute } from "next";
import { sitemapRoutes } from "@/lib/routes";
import { absoluteUrl } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return sitemapRoutes().map((path) => ({ url: absoluteUrl(path) }));
}
