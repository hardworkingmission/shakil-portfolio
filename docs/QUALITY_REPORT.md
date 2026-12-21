# Quality report

## Local verification

| Check                           | Result                                                                                                                                                                            |
| ------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Production build                | Next.js App Router build completed and served on loopback                                                                                                                         |
| TypeScript, ESLint and Prettier | Passed                                                                                                                                                                            |
| Vitest                          | 11 tests passed across six files                                                                                                                                                  |
| Playwright                      | 13 tests passed                                                                                                                                                                   |
| Accessibility                   | Zero axe violations on the homepage, contact, résumé, blog and representative project in both themes. Keyboard skip, navigation and form focus checks passed.                     |
| Responsive layout               | Verified eight routes at 320, 390, 768, 1024, 1280, 1440 and 1920 pixels. No horizontal overflow found.                                                                           |
| Reference comparison            | Rendered all 13 Stitch exports and captured the homepage in both themes at 390, 768 and 1440 pixels. Compared the reference and implementation side by side.                      |
| Public résumé                   | Downloaded and extracted text from the two-page generated PDF. Verified employment and projects and confirmed that the source résumé’s email address and phone number are absent. |
| Dependency and response checks  | npm production audit reported zero known vulnerabilities. Checked CSP, HSTS, privacy headers, preview robots rules and PDF attachment headers on the local server.                |
| GitHub Actions                  | Workflow configured. Hosted execution requires connecting a GitHub repository.                                                                                                    |

Visual checks found oversized tablet hero typography compared with the Stitch export. The tablet scale and wrapping were corrected. Automated accessibility checks also found header accessible-name mismatches, which were corrected and verified in both themes.

## Lighthouse

The final local mobile homepage run measured performance **100**, accessibility **100**, best practices **100** and SEO **66**. LCP was **1.5 s**, CLS **0.015** and Total Blocking Time **70 ms**. An earlier run scored **94** for performance with **270 ms** of Total Blocking Time. The SEO score reflects the preview build?s indexing restrictions. INP and production SEO remain to be measured with field data and an approved indexed domain, respectively.

## Release verification

The contact action was exercised with test transports and without credentials. Live Resend delivery, shared Redis behaviour with production credentials, production indexing, GitHub-hosted CI and field performance remain pending. Manual screen-reader verification remains open. Automated accessibility results apply to the tested routes and rules.
