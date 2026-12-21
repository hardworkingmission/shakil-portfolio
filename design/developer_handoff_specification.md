# Shakil Shaikh Portfolio — Developer Handoff Specification

**Target Stack:** Next.js (App Router) · TypeScript · Tailwind CSS · shadcn/ui  
**Design System Source:** `DESIGN.md`, `tailwind.config.js`, `components/*.html`, and `screens/component-library/ComponentLibrary.html`

---

## 1. Approved Screen Inventory

All screens are verified for WCAG 2.2 AA contrast, zero horizontal overflow, responsive layout integrity, and cross-screen token consistency across both **Dark Mode** (primary experience) and **Light Mode**:

| Surface / Page | Viewport | Dark Mode Source | Light Mode Source |
| :--- | :--- | :--- | :--- |
| **Homepage (Hybrid)** | `1440px` Desktop | `screens/homepage-hybrid/HomepageHybrid.html` | `screens/homepage-hybrid-light/HomepageHybridLight.html` |
| **Homepage (Hybrid)** | `768px` Tablet | `screens/homepage-hybrid-tablet/HomepageHybridTablet.html` | `screens/homepage-hybrid-tablet-light/HomepageHybridTabletLight.html` |
| **Homepage (Hybrid)** | `390px` Mobile | `screens/homepage-hybrid-mobile/HomepageHybridMobile.html` | `screens/homepage-hybrid-mobile-light/HomepageHybridMobileLight.html` |
| **Homepage (Classic)** | `1440px` Desktop | `screens/homepage-dark/HomepageDark.html` | `screens/homepage-light/HomepageLight.html` |
| **Homepage (Classic)** | `390px` Mobile | `screens/homepage-mobile/HomepageMobile.html` | `screens/homepage-mobile-light/HomepageMobileLight.html` |
| **About** | `1280px` Desktop | `screens/about/About.html` | `screens/about-light/AboutLight.html` |
| **Component Library** | `1280px` Desktop | `screens/component-library/ComponentLibrary.html` | Interactive toggle (`#theme-toggle`) |

---

## 2. Design Tokens & Tailwind CSS Configuration

Port `tailwind.config.js` directly into `tailwind.config.ts` with `darkMode: 'class'`. Use `next-themes` (`<ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>`) so `<html class="dark">` toggles cleanly.

### 2.1 Color Tokens

| Role | Light Token (`light-*`) | Light Hex | Dark Token (`dark-*`) | Dark Hex | Usage |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `surface` | `light-surface` | `#FFFFFF` | `dark-surface` | `#0B1120` | Page background, sticky header |
| `surface-container-low` | `light-surface-container-low` | `#F8FAFC` | `dark-surface-container-low` | `#111827` | Alternating bands, footer, secondary buttons |
| `surface-container` | `light-surface-container` | `#FFFFFF` | `dark-surface-container` | `#162033` | Cards, elevated containers |
| `surface-container-high` | `light-surface-container-high` | `#F1F5F9` | `dark-surface-container-high` | `#1E293B` | Active nav pill, tech tags |
| `on-surface` | `light-on-surface` | `#0F172A` | `dark-on-surface` | `#F8FAFC` | Primary headings, body emphasis |
| `on-surface-variant` | `light-on-surface-variant` | `#475569` | `dark-on-surface-variant` | `#94A3B8` | Body copy, muted metadata |
| `primary` | `light-primary` | `#2563EB` | `dark-primary` | `#3B82F6` | Primary CTAs, active tabs, focus rings |
| `on-primary` | `light-on-primary` | `#FFFFFF` | `dark-on-primary` | `#0B1120` | Primary button foreground |
| `primary-container` | `light-primary-container` | `#DBEAFE` | `dark-primary-container` | `#1E3A8A` | Selection highlight, subtle badges |
| `on-primary-container` | `light-on-primary-container` | `#1E3A8A` | `dark-on-primary-container` | `#DBEAFE` | Links on `dark-surface-container` |
| `secondary` | `light-secondary` | `#0D9488` | `dark-secondary` | `#14B8A6` | Status dots, security/IAM icons |
| `outline` | `light-outline` | `#E2E8F0` | `dark-outline` | `#263449` | 1px card/section hairline borders |
| `outline-variant` | `light-outline-variant` | `#CBD5E1` | `dark-outline-variant` | `#1E293B` | Subtle dividers, grid lines |

Semantic tokens: `success` (`#14B8A6`), `warning` (`#F59E0B`), `error` (`#EF4444`).

### 2.2 Spacing, Radii, Borders & Shadows

- **8px Spacing Scale:** `gutter-xs` (`4px`), `gutter-sm` (`8px`), `gutter-md` (`16px`), `gutter-lg` (`24px`), `gutter-xl` (`32px`), `section-sm` (`48px`), `section-md` (`72px`), `section-lg` (`96px`), `page-margin` (`32px`).
- **Border Radius:** `sm` (`4px`), `DEFAULT` (`8px` for buttons/inputs), `md` (`12px` for cards), `lg` (`16px` for hero/CTA containers), `xl` (`24px`), `full` (`9999px` for status pills).
- **Elevation Strategy:** No glassmorphism or `backdrop-blur`. Cards use `1px` `border-light-outline dark:border-dark-outline` hairlines paired with `shadow-sm dark:shadow-none` in light mode and tonal surface stepping in dark mode.
- **Motion Tokens:** `duration-state-change` (`120ms ease-out`), `duration-card-hover` (`180ms cubic-bezier(0.2, 0, 0, 1)`), `duration-surface-enter` (`240ms cubic-bezier(0.2, 0, 0, 1)`). Respect `prefers-reduced-motion: reduce`.

---

## 3. Typography (`next/font/google`)

Load **Geist**, **Inter**, and **JetBrains Mono** via `next/font/google` and map CSS variables to `font-display`, `font-headline`, `font-title`, `font-body`, `font-label`, and `font-mono`.

| Token | Font Family | Desktop Size / Line Height | Weight / Tracking | Mobile Counterpart |
| :--- | :--- | :--- | :--- | :--- |
| `display-lg` | Geist | `64px / 70px` | `700 / -1.9px` | `display-lg-mobile` (`32px / 38px`) |
| `headline-lg` | Geist | `44px / 50px` | `600 / -1.1px` | `headline-lg-mobile` (`28px / 34px`) |
| `headline-md` | Geist | `36px / 42px` | `600 / -0.7px` | `headline-md-mobile` (`24px / 30px`) |
| `title-lg` | Geist | `22px / 28px` | `600 / -0.3px` | — |
| `title-md` | Geist | `18px / 24px` | `600 / -0.2px` | — |
| `body-lg` | Inter | `18px / 28px` | `400 / 0px` | — |
| `body-md` | Inter | `16px / 26px` | `400 / 0px` | — |
| `body-sm` | Inter | `14px / 22px` | `400 / 0px` | — |
| `label-lg` | Inter | `15px / 20px` | `500 / 0px` | — |
| `label-md` | Inter | `14px / 18px` | `500 / 0px` | — |
| `mono-md` | JetBrains Mono | `13px / 18px` | `500 / 0px` | — |
| `mono-sm` | JetBrains Mono | `12px / 16px` | `500 / 0.2px` | — |

Use `tabular-nums` on all dates, experience durations, and numeric badges.

---

## 4. Responsive Behaviour & Breakpoints

| Breakpoint | Container & Margin | Header Height | Grid & Card Layout | Touch Targets |
| :--- | :--- | :--- | :--- | :--- |
| **Mobile (`390px`, base)** | `px-gutter-md` (`16px`), `py-section-sm` (`48px`) | `64px` (`SS.`, compact `Resume` pill, theme toggle, menu btn) | 1-column stack; hero portrait `max-w-[260px]` + 2x2 stack badges; Contact CTA stacks full-width primary above 2-col secondary grid | `min-h-[44px]`, `min-h-[48px]` on primary CTAs & drawer links |
| **Tablet (`768px`, `md:`)** | `px-page-margin` (`32px`), `py-section-md` (`72px`) | `68px` (adds `Download Resume` button; 2-col `#mobile-nav-drawer`) | 2-column grids (`md:grid-cols-2`); 5th project card and 3rd article card span `md:col-span-2` | `min-h-[44px]` |
| **Laptop (`1280px`, `lg:`)** | `max-w-[1280px]`, `px-page-margin` (`32px`) | `72px` (7-item center nav visible, drawer hidden) | 12-column hero/about; 3-column bento & articles; 2-row project grid (2+3) | `min-h-[44px]` |
| **Desktop (`1440px`, `xl:`)** | `max-w-[1280px]`, `py-section-lg` (`96px`) | `72px` (`xl:px-gutter-md` nav spacing) | Full 12-column executive layout with generous negative space | `min-h-[44px]` |

---

## 5. Component Specifications & `shadcn/ui` Mapping

| Component | `shadcn/ui` Base | Variants & Props (`TypeScript`) | Key Styling & States |
| :--- | :--- | :--- | :--- |
| **Button** | `Button` | `variant: 'primary' \| 'secondary' \| 'icon' \| 'with-icon'` | `rounded` (`8px`), `min-h-[44px]` (`48px` mobile primary), `hover:opacity-90` (primary) or `hover:border-primary` (secondary), `focus-visible:ring-2`. |
| **Badge** | `Badge` | `variant: 'dot' \| 'numeric' \| 'tech-pill' \| 'status'` | `rounded-full` for availability pill (`Open to remote opportunities` + `bg-light-secondary dark:bg-dark-secondary` dot); `rounded-sm` (`4px`) for monospace tech stack tags. |
| **Card** | `Card` | `archetype: 'elevated' \| 'project' \| 'article' \| 'service'` | `rounded-md` (`12px`), `border border-light-outline dark:border-dark-outline`, `shadow-sm dark:shadow-none`, `hover:border-light-primary dark:hover:border-dark-primary` (`180ms`). |
| **Input** | `Input` | `state: 'default' \| 'focus' \| 'error' \| 'disabled'`, `leadingIcon?: LucideIcon` | `min-h-[44px]`, `rounded` (`8px`), `focus:ring-2 focus:ring-primary`, `border-error` + helper text on `dark-surface` / `light-surface-container`. |
| **Filter Tabs** | `Tabs` | `categories: ['all', 'iam', 'backend', 'ai']` | `min-h-[44px]`, `aria-selected`, active uses `bg-primary text-on-primary`, inactive uses `bg-surface-container border-outline`. |
| **Navigation** | `Header` + `Sheet` | `items: ['Home', 'About', 'Experience', 'Projects', 'Skills', 'Blog', 'Contact']` | Sticky `bg-surface border-b`, `aria-current="page"` pill, `#theme-toggle`, `Download Resume` CTA. |

---

## 6. Page Layouts & Section Order

### 6.1 Hybrid Homepage (`HomepageHybrid`)
1. **Sticky Navigation** (`SS.` monogram, 7 nav links, theme toggle, `Download Resume`, mobile menu)
2. **Hero Section** (Availability pill, `display-lg` headline, role subtitle, primary/secondary CTAs + social icon row, `4:5` portrait with `bg-tech-grid` and 2x2 capability badges)
3. **Professional Highlights** (4-card summary grid: Tenure, Product, Security, Systems)
4. **About Me** (Split narrative + 3 Engineering Philosophy pillars: *Clarity Over Cleverness*, *Security as a Boundary*, *Observability First*)
5. **Featured Projects** (Interactive category filter tabs + 5 project cards with `16:9` imagery, category eyebrow, summary, tech stack pills, and `View Case Study` link)
6. **Professional Experience** (Vertical timeline with `2022–Present` and `2019–2022` roles, Key Responsibilities, Key Outcomes, and stack pills)
7. **Technical Expertise** (6-card domain matrix: Identity & Security, Backend Engineering, Frontend, Data & Messaging, Cloud & DevOps, AI & Mobile)
8. **Engineering Services** (6-card capability grid with icons)
9. **Latest Articles** (3 upcoming/proposed technical article cards with `Proposed Topic` badges)
10. **Contact CTA** (Full-width bordered card with target markets, `Get in Touch`, `Resume`, `LinkedIn`)
11. **Footer** (`SS. Shakil Shaikh`, 7-item nav, social links, copyright, engineering statement)

### 6.2 Dedicated About Page (`About`)
1. **Sticky Navigation** (`About` active)
2. **Hero** (`Engineering Systems Built for Scale, Security, and Longevity.` + portrait card with 6+ Years / Backend & IAM / Target Markets)
3. **Engineering Philosophy** (Narrative + 3 pillars)
4. **Career Journey** (3-phase progression timeline)
5. **Core Specialisations** (4-card impact grid)
6. **Professional Values** (4-card team collaboration grid)
7. **Career Objectives CTA** + **Footer**

---

## 7. Interaction & Accessibility Requirements

- **WCAG 2.2 AA Contrast Guardrails:**
  - Text links inside `dark-surface-container` (`#162033`) must use `dark:text-dark-on-primary-container` (`#DBEAFE`) or `dark:text-dark-on-surface` (`#F8FAFC`).
  - Small `mono-sm` labels on `#FFFFFF` / `#F8FAFC` in light mode must use `text-light-primary` (`#2563EB`, `5.17:1`) rather than `text-light-secondary` (`#0D9488`, `3.74:1`); reserve `text-light-secondary` for icons and status dots.
- **Keyboard & Screen Readers:**
  - Preserve `aria-label`, `aria-expanded`, `aria-controls`, `aria-selected`, and `aria-current="page"`.
  - Mobile/tablet drawer must close on `Escape`, link click, or outside click.
- **Project Filter:** Clicking a filter tab updates `aria-selected` and toggles card visibility without layout shift.

---

## 8. Asset Requirements (`public/images/`)

Copy all raster assets from `/workspace/images/` into `public/images/` and render with `next/image` (`priority` on `shakil_portrait.jpg`, lazy-load on project thumbnails):

| File | Aspect Ratio | Usage |
| :--- | :--- | :--- |
| `images/shakil_portrait.jpg` | `4:5` | Hero portrait (Homepage & About) |
| `images/project_iam.jpg` | `16:9` | Enterprise Identity & Access Management card |
| `images/project_microservices.jpg` | `16:9` | Microservices Architecture Transformation card |
| `images/project_integration.jpg` | `16:9` | Enterprise Integration Platform card |
| `images/project_grammarflow.jpg` | `16:9` | GrammarFlow AI Tutor card |
| `images/project_content_ai.jpg` | `16:9` | AI-Powered Content Generation Platform card |

**Icons:** Map Material Symbols Outlined (`layers`, `dns`, `verified_user`, `cloud_done`, `api`, `lock`, `account_tree`, `psychology`, `download`, `arrow_forward`, `open_in_new`, `menu`, `close`, `light_mode`, `dark_mode`) to `lucide-react` equivalents or load Material Symbols Outlined via `next/font` / CSS, paired with inline SVGs for GitHub and LinkedIn marks.
