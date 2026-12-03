import type { MetadataRoute } from "next";
import { homeUrl, indexable } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    ...(indexable && { sitemap: new URL("sitemap.xml", homeUrl).href }),
  };
}
