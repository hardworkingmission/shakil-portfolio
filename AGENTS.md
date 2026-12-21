<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Repository instructions

- Use Node 24 and npm. Run `npm ci`, `npm run lint`, `npm run typecheck`, `npm test`, `npm run build` and `npm run test:e2e` before handing off.
- Treat the six hybrid Stitch exports and the two About exports as visual references. Keep everything under `design/` intact. Document material deviations.
- Use strict TypeScript. Keep business rules and professional content in typed modules. Use Server Components by default and Client Components for browser interactions.
- Use semantic CSS tokens, keyboard-accessible controls, real labels, reduced motion and the approved Geist, Inter and JetBrains Mono scale.
- Use the supplied resources for professional facts. Keep the original résumé private, use representative architecture and keep editorial drafts out of the public collection.
- Regenerate the public PDF with `node scripts/generate-assets.mjs` against a running local app when the verified online résumé changes.
- Maintain `docs/IMPLEMENTATION_STATUS.md` and record validation and release blockers. Deployment and external production actions require owner approval.

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
