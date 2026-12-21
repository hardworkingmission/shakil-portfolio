import type { Metadata } from "next";
import { profile } from "@/content/profile";

export const siteName = `${profile.name} — ${profile.title}`;
const configuredUrl = process.env.SITE_URL
  ? new URL(process.env.SITE_URL)
  : undefined;
if (
  configuredUrl &&
  (configuredUrl.protocol !== "https:" ||
    configuredUrl.pathname !== "/" ||
    configuredUrl.search ||
    configuredUrl.hash ||
    configuredUrl.username ||
    configuredUrl.password)
) {
  throw new Error("SITE_URL must be an HTTPS origin.");
}
export const siteUrl = configuredUrl;
export const indexable =
  Boolean(siteUrl) &&
  process.env.SITE_INDEXING === "true" &&
  (!process.env.VERCEL_ENV || process.env.VERCEL_ENV === "production");

export function metadata(
  title: string,
  description: string,
  path: string,
): Metadata {
  return {
    title,
    description,
    ...(siteUrl ? { alternates: { canonical: new URL(path, siteUrl) } } : {}),
    openGraph: {
      title,
      description,
      siteName,
      type: "website",
      ...(siteUrl ? { url: new URL(path, siteUrl) } : {}),
      images: ["/images/social-card.png"],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/images/social-card.png"],
    },
  };
}
