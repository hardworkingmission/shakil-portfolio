import createMDX from "@next/mdx";
import type { NextConfig } from "next";

const analytics = process.env.NEXT_PUBLIC_ANALYTICS === "true";
const dev = process.env.NODE_ENV === "development";
const csp = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'none'",
  "form-action 'self'",
  "img-src 'self' data:",
  "font-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  [
    "script-src 'self' 'unsafe-inline'",
    dev && "'unsafe-eval'",
    analytics && "https://va.vercel-scripts.com",
  ]
    .filter(Boolean)
    .join(" "),
  [
    "connect-src 'self'",
    dev && "ws:",
    analytics && "https://va.vercel-scripts.com",
  ]
    .filter(Boolean)
    .join(" "),
].join("; ");

const config: NextConfig = {
  poweredByHeader: false,
  devIndicators: false,
  images: { qualities: [75, 85], formats: ["image/webp"] },
  pageExtensions: ["js", "jsx", "ts", "tsx", "mdx"],
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: csp },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          ...(!dev
            ? [{ key: "Strict-Transport-Security", value: "max-age=31536000" }]
            : []),
        ],
      },
      {
        source: "/resume/:file(.*\\.pdf)",
        headers: [
          {
            key: "Content-Disposition",
            value: 'attachment; filename="shakil-shaikh-resume.pdf"',
          },
        ],
      },
    ];
  },
};

export default createMDX({ options: { rehypePlugins: ["rehype-highlight"] } })(
  config,
);
