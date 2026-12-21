# Architecture

Next.js App Router serves static portfolio content from typed modules and repository-trusted MDX. Project and article slugs have explicit static registries. Browsers own theme preference, responsive navigation, filtering and form feedback. The contact Server Action validates input, checks abuse limits and delivers plain text via Resend. A shared Redis limiter is used across production instances.

`src/app` owns routes and metadata. `src/components` owns visual primitives and page composition. `src/content` owns professional content, projects and MDX. `src/features/contact` owns the contact schema and processing. The website database footprint is limited to expiring rate-limit counters when email delivery is enabled.
