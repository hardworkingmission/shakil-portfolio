import type { MetadataRoute } from "next";
import { articles } from "@/content/blog";
import { projects } from "@/content/projects";
import { indexable, siteUrl } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!indexable || !siteUrl) return [];
  return [
    ...[
      "/",
      "/about",
      "/projects",
      "/blog",
      "/resume",
      "/contact",
      "/privacy",
    ].map((path) => ({ url: new URL(path, siteUrl).href })),
    ...projects.map(({ slug }) => ({
      url: new URL(`/projects/${slug}`, siteUrl).href,
    })),
    ...articles.map(({ slug, published }) => ({
      url: new URL(`/blog/${slug}`, siteUrl).href,
      lastModified: published,
    })),
  ];
}
