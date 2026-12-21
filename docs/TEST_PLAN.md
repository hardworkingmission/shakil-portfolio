# Test plan

- Vitest covers filter composition, content gates, metadata, contact validation and processing with an injected transport.
- Playwright covers routes, mobile dialog, theme persistence, project filters, case-study anchors, résumé download, invalid contact data and honest no-credential handling.
- Automated axe checks run in both themes. Playwright checks horizontal overflow at all specified widths, and captures homepage screenshots for 390, 768 and 1440 pixels in both themes.
- Test with an approved setup before enabling live delivery, including sender verification, inbox receipt and rejection during a Redis outage.
- Before public release, confirm screen reader behaviour and keyboard order on representative real devices. Automated results cover only the checked rules and surfaces.
