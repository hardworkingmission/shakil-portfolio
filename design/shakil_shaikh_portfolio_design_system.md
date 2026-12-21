---
name: "Shakil Shaikh — Executive Engineering Portfolio"
description: "A high-craft, dual-theme executive engineering design system combining Linear-grade precision, Stripe-level clarity, and Vercel-inspired editorial typography."
---

## Overview

This design system powers the personal portfolio of **Shakil Shaikh**, a Full Stack Software Engineer specializing in Backend Engineering, IAM, and CIAM with 6+ years of experience. Built for technical recruiters, engineering managers, CTOs, startup founders, and freelance clients across the USA, Australia, Canada, and Europe, the visual language communicates senior engineering maturity, architectural rigor, and security expertise within five seconds.

The aesthetic is **Executive Engineering Minimalism**: deep navy and charcoal surfaces in dark mode (primary experience) paired with crisp editorial light surfaces, structured 12-column grids, subtle 1px hairline borders, generous negative space, and purposeful micro-interactions. Excessive gradients, neon glows, glassmorphism, decorative terminal windows, and arbitrary skill percentage bars are strictly excluded.

## Colors

The palette anchors on deep navy (`#0B1120`) and charcoal (`#111827`) in dark mode, with a crisp white (`#FFFFFF`) and slate (`#F8FAFC`) counterpart in light mode. Electric blue (`#3B82F6` dark / `#2563EB` light) drives primary actions and focus states, while refined teal (`#14B8A6` dark / `#0D9488` light) highlights availability, security verification, and IAM/CIAM indicators.

- **Surface Tiers:** Step outward cleanly from `surface` (`#0B1120`) to `surface-container-low` (`#111827`) and `surface-container` (`#162033`) in dark mode, separated by crisp `outline` (`#263449`) hairline borders rather than heavy shadows.
- **Primary & Secondary Accents:** Electric blue (`primary`) marks primary CTAs, active navigation, and interactive focus rings. Refined teal (`secondary`) signals live availability, verified achievements, and security architecture highlights.
- **Contrast Discipline:** Every `on-<role>` foreground token clears WCAG 2.2 AA (>= 4.5:1 for body text, >= 3:1 for large text and UI shapes).

```yaml
colors:
  success: "#14B8A6"
  on-success: "#0B1120"
  warning: "#F59E0B"
  on-warning: "#0B1120"
  error: "#EF4444"
  on-error: "#1C1C1C"
  dark:
    primary: "#3B82F6"
    on-primary: "#0B1120"
    primary-container: "#1E3A8A"
    on-primary-container: "#DBEAFE"
    secondary: "#14B8A6"
    on-secondary: "#0B1120"
    secondary-container: "#134E4A"
    on-secondary-container: "#CCFBF1"
    surface: "#0B1120"
    on-surface: "#F8FAFC"
    surface-container-low: "#111827"
    surface-container: "#162033"
    surface-container-high: "#1E293B"
    on-surface-variant: "#94A3B8"
    outline: "#263449"
    outline-variant: "#1E293B"
  light:
    primary: "#2563EB"
    on-primary: "#FFFFFF"
    primary-container: "#DBEAFE"
    on-primary-container: "#1E3A8A"
    secondary: "#0D9488"
    on-secondary: "#1D1D1D"
    secondary-container: "#CCFBF1"
    on-secondary-container: "#134E4A"
    surface: "#FFFFFF"
    on-surface: "#0F172A"
    surface-container-low: "#F8FAFC"
    surface-container: "#FFFFFF"
    surface-container-high: "#F1F5F9"
    on-surface-variant: "#475569"
    outline: "#E2E8F0"
    outline-variant: "#CBD5E1"
```

## Typography

A three-role typographic hierarchy pairs **Geist** for authoritative editorial headlines, **Inter** for crisp, scannable body copy, and **JetBrains Mono** for technical stack tags, metadata, timestamps, and architectural labels.

- **Hero & Section Scale:** Desktop hero headlines sit at `64px` (`display-lg`) with tight `-0.03em` tracking; section headings sit at `36px–44px` (`headline-lg` / `headline-md`); body copy runs at `16px–18px` (`body-lg` / `body-md`) with `1.6` line-height and `max-w-prose` line lengths.
- **Numeric Discipline:** Dates, experience durations, and technical metrics use `tabular-nums`.

```yaml
typography:
  display-lg:
    fontFamily: "Geist"
    fontSize: 64px
    fontWeight: 700
    lineHeight: 70px
    letterSpacing: -1.9px
  display-lg-mobile:
    fontFamily: "Geist"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.8px
  headline-lg:
    fontFamily: "Geist"
    fontSize: 44px
    fontWeight: 600
    lineHeight: 50px
    letterSpacing: -1.1px
  headline-lg-mobile:
    fontFamily: "Geist"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 34px
    letterSpacing: -0.5px
  headline-md:
    fontFamily: "Geist"
    fontSize: 36px
    fontWeight: 600
    lineHeight: 42px
    letterSpacing: -0.7px
  headline-md-mobile:
    fontFamily: "Geist"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 30px
    letterSpacing: -0.4px
  title-lg:
    fontFamily: "Geist"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.3px
  title-md:
    fontFamily: "Geist"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: -0.2px
  body-lg:
    fontFamily: "Inter"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Inter"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Inter"
    fontSize: 15px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0px
  label-md:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0px
  mono-md:
    fontFamily: "JetBrains Mono"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0px
  mono-sm:
    fontFamily: "JetBrains Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.2px
```

## Layout & Spacing

The layout uses a **12-column desktop grid** constrained to a `1280px` maximum content width, built on a strict **8px spacing scale** (with a `4px` micro-step for tight icon-label pairs).

- **Desktop (1440px / 1280px):** `1280px` max-width container (`xl:` / `lg:`) with `32px` horizontal padding, `24px` grid gutters, `72px` sticky header, and `96px` vertical section rhythm.
- **Tablet (768px `md:`):** 2-column bento, project, and article grids (`md:grid-cols-2`), `68px` sticky header with 2-column mobile/tablet nav drawer, `32px` horizontal padding, and `44px+` touch targets.
- **Mobile (390px base):** Single-column stacked layout with `16px` horizontal margins, `64px` sticky header with compact `Resume` pill, `48px` primary CTA and drawer targets, and `48px` (`section-sm`) vertical section rhythm.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section-sm: 48px
  section-md: 72px
  section-lg: 96px
  page-margin: 32px
```

## Elevation & Depth

Hierarchy is communicated through **tonal surface stepping** and **low-contrast 1px hairline borders** (`outline`) rather than heavy drop shadows or glassmorphism.

- **No Glassmorphism:** Avoid `backdrop-blur` and translucent frosted cards. Sticky navigation uses a solid surface (`#0B1120` dark / `#FFFFFF` light) with a crisp 1px bottom `outline` border.
- **Borders & Shadows:** All cards and containers use `1px` `outline` (`#263449` dark / `#E2E8F0` light) or `outline-variant` (`#1E293B` dark / `#CBD5E1` light) hairlines. In light mode, cards pair `1px` borders with `shadow-sm` for crisp separation, switching to `dark:shadow-none` in dark mode where tonal surface stepping provides depth.
- **Subtle Grid Backgrounds:** Hero and technical showcase areas may use a subtle, low-opacity 1px structural grid pattern to reinforce engineering precision without competing with foreground typography.
- **Focus & Hover Depth:** Hovering interactive cards shifts border contrast subtly toward `primary` and elevates surface one tonal step (`surface-container-low` to `surface-container`), with visible `2px` keyboard focus rings (`focus-visible:ring-2`).

## Shapes

The shape language is crisp, technical, and restrained—neither boxy nor overly soft.

- **Buttons & Inputs:** `8px` (`DEFAULT`) radius for primary/secondary buttons and form fields.
- **Cards & Bento Modules:** `12px` (`md`) to `16px` (`lg`) radius, stepping inner thumbnail or badge radii down (`8px` or `4px`) so nested geometry aligns concentrically.
- **Status & Availability Pills:** `9999px` (`full`) for compact availability indicators and `6px` (`sm`) for monospace technology badges.

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Motion is crisp, purposeful, and strictly respects `prefers-reduced-motion`. Only `transform`, `opacity`, and `color` / `border-color` are animated—never layout geometry.

- **Interactive Feedback:** Buttons, links, and cards respond within `120ms` (`state-change`) with subtle border/background transitions or a `1px–2px` upward lift.
- **Restraint:** No looping decorative animations, no pulsing glow blobs, and no auto-playing carousels.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  card-hover:
    duration: 180ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-enter:
    duration: 240ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

Copy is direct, technical, and grounded in verifiable engineering outcomes—written for CTOs, engineering managers, and technical recruiters.

- **Tone of Voice:** Confident, precise, and unpretentious. State what the system does and why it matters without buzzwords ("reimagine", "seamlessly", "elevate").
- **Capitalisation:** Title Case for navigation items, buttons, and section/project titles; sentence case for descriptions and editorial body copy.
- **Action Labels:** Use specific, outcome-oriented verbs (`Explore My Work`, `Download Resume`, `View Case Study`, `Get in Touch`).
- **Truthfulness Constraint:** Never fabricate client counts, arbitrary percentages, testimonials, or confidential enterprise metrics. Mark unconfirmed employment details cleanly as structured placeholders and label proposed blog articles clearly as upcoming/proposed topics.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
