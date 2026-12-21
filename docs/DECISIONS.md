# Decisions

- Follow the six hybrid exports for the homepage. Keep the approved About design as a supporting route and use the homepage About anchor for primary navigation.
- Use the supplied real portrait with Stitch project artwork. Rendered comparisons come from the exported HTML because separate full-page references were absent.
- Keep original artwork unchanged. Use WebP copies and extract the embedded identity illustration.
- Use verified roles, dates and project descriptions from the résumé. Replace mockup employment entries and project names, omit availability pending confirmation and present an empty article state.
- Use an App Router architecture with explicit MDX registries, no content database and a shared rate limiter required for email delivery.
- Use CSS-first Tailwind tokens and local variable fonts. The static-compatible CSP allows inline hydration and theme scripts.
