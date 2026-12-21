# Design system

Semantic tokens live in `src/app/globals.css`. Dark uses #0B1120, #111827 and #162033 surface tiers. Light uses #FFFFFF, #F8FAFC and #F1F5F9. Accent blue is #3B82F6 in dark and #2563EB in light. Interactive text uses separately selected foregrounds on each surface. Teal is reserved for supporting cues.

Geist displays headings, Inter serves body copy and JetBrains Mono serves technical metadata. Mobile H1 uses 32px, tablet 48px and desktop 64px. Page padding is 16px below 768px and 32px above. Section spacing steps from 48px to 72px and 96px. Maximum shell width is 1280px. Header heights are 64, 68 and 72px. Border radii are 8px for controls, 12px for cards and 16px for prominent containers.

Use 120ms state transitions, 180ms borders for card feedback and reduced-motion overrides. Body-level color roles should cascade through both themes.
