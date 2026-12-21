# Content specification

`src/content/profile.ts` contains the résumé-derived profile, employment, education, skills and service descriptions. It identifies professional delivery, personal project work and additional skills or interests. `src/content/projects.ts` validates project metadata and attaches each approved-in-code MDX case study. Categories and optional HTTPS links are typed.

Keep internal endpoints, customer data and private source material outside the repository history. Professional case studies use résumé-level responsibilities and representative architecture diagrams. The public PDF is generated from the redacted résumé page. The original resources directory is ignored for future Git staging.

Article outlines in `src/content/blog/drafts` stay local and are ignored by Git. After editorial approval, add the finished MDX component and details to the explicit registry in `src/content/blog.ts`. Use plain-text H2 headings and list the same headings in metadata for matching anchors. Set verified publication date and word count. Update the tests covering unpublished drafts when the publication collection changes.
