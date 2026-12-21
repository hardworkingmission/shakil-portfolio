# Security and privacy

Contact handling uses the Next.js Server Action boundary, Zod size limits, a honeypot and shared rate limiting. Redis counters cap the form at 30 attempts per hour globally and three per hour per keyed email identifier. The email key is HMAC-derived from a server-only secret. When configuration or the rate limiter is unavailable, delivery fails closed. Email is plain text with a fixed sender and recipient, and only the validated email address is used for Reply-To.

HTTP headers disable embedding, MIME sniffing and unnecessary browser capabilities. The static-compatible CSP limits sources to the same origin, with optional Vercel script and network sources. It permits inline script and styles for Next.js hydration, next-themes and Motion. A request-specific nonce policy would require revisiting the static rendering strategy. Production excludes eval. Vercel HTTPS serves the HSTS header.

Contact credentials stay on the server. Opt-in analytics are configured separately and receive no contact field data from the application. Rotate any compromised credentials at the provider and replace the deployment environment variables.
