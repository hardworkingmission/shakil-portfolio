import type { MetadataRoute } from "next";
import { indexable, siteUrl } from "@/config/site";

export default function robots(): MetadataRoute.Robots {
  return indexable && siteUrl
    ? {
        rules: { userAgent: "*", allow: "/" },
        sitemap: new URL("/sitemap.xml", siteUrl).href,
      }
    : { rules: { userAgent: "*", disallow: "/" } };
}
