import type { MetadataRoute } from "next";
import { homeUrl, indexable } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return indexable ? [{ url: homeUrl }] : [];
}
