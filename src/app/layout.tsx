import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Navigation } from "@/components/layout/navigation";
import { Footer } from "@/components/layout/footer";
import { ThemeProvider } from "@/components/layout/theme-provider";
import { JsonLd } from "@/components/shared/json-ld";
import { indexable, siteName, siteUrl } from "@/config/site";
import { profile } from "@/content/profile";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: siteUrl ?? new URL("http://localhost:3000"),
  title: { default: siteName, template: `%s | ${profile.name}` },
  description: profile.summary,
  robots: { index: indexable, follow: indexable },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const analytics = process.env.NEXT_PUBLIC_ANALYTICS === "true";
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <a className="skip button" href="#main-content">
            Skip to content
          </a>
          <Navigation />
          <main id="main-content" tabIndex={-1}>
            {children}
          </main>
          <Footer />
        </ThemeProvider>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Person",
            name: profile.name,
            jobTitle: profile.title,
            sameAs: [profile.github, profile.linkedin],
            ...(siteUrl ? { url: siteUrl.href } : {}),
          }}
        />
        {siteUrl && (
          <JsonLd
            data={{
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: siteName,
              url: siteUrl.href,
            }}
          />
        )}
        {analytics && (
          <>
            <Analytics />
            <SpeedInsights />
          </>
        )}
      </body>
    </html>
  );
}
