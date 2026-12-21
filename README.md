# Shakil Shaikh · Engineering Portfolio

A responsive portfolio based on the approved Google Stitch hybrid designs. It presents verified backend, full-stack and identity engineering experience, case studies and an engineering blog.

## Development

Use Node 24 LTS and npm. Run `npm ci` and `npm run dev`. Visit `http://localhost:3000`.

The app uses Next.js App Router, React, strict TypeScript, Tailwind CSS, shadcn-style UI primitives, Lucide, next-themes and Motion. Editorial content uses typed collections and MDX. Contact uses React Hook Form, Zod, Next.js Server Actions, Resend and Upstash rate limiting.

## Verification

Run `npm run format:check`, `npm run lint`, `npm run typecheck`, `npm test` and `npm run build`. Install a test browser with `npx playwright install chromium` and run `npm run test:e2e` against the production build. Set `PLAYWRIGHT_CHROMIUM_EXECUTABLE` to reuse an installed Chromium executable. The browser suite covers axe checks and collects responsive screenshots.

## Content updates

- Verify changes to `src/content/profile.ts` against the supplied résumé and links.
- Update case-study metadata in `src/content/projects.ts` and prose in `src/content/projects/`.
- Keep outlines in `src/content/blog/drafts/` until editorial approval, then register approved article metadata and MDX in `src/content/blog.ts`.
- With the app running at `http://127.0.0.1:3000`, run `node scripts/generate-assets.mjs` to regenerate the public résumé PDF and social preview. Review the rendered PDF before release.

## Local and production configuration

Copy `.env.example` to `.env.local` if you need local environment overrides. Local development can run with every integration disabled. The contact form displays its unavailable state if Resend and the shared rate limiter have not been configured.

Set secret values in the Vercel project environment. Keep indexing disabled until an approved production domain has been set. See [Deployment](docs/DEPLOYMENT.md), [Maintenance](docs/MAINTENANCE.md) and [Implementation Status](docs/IMPLEMENTATION_STATUS.md).
