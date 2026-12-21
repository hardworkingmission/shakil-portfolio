# SEO specification

Page metadata, Open Graph and Twitter cards share `src/config/site.ts`. The homepage includes Person and WebSite structured data and published articles include BlogPosting. Sitemap entries are generated from explicit route and content registries.

Set `SITE_URL` to the approved HTTPS origin. Set `SITE_INDEXING=true` only on the approved production environment. Until then, robots metadata and robots.txt prevent indexing and the sitemap is empty. Preview environments stay excluded when Vercel provides its environment indicator. Verify canonical URLs and sitemap on the production origin before Search Console submission.
