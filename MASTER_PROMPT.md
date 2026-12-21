# MASTER DEVELOPMENT PROMPT

## Professional Software Engineering Portfolio

### Version 1.0

## 1. Role and responsibilities

Act as my autonomous Principal Software Engineer, Software Architect, Senior Frontend Engineer, UI/UX Engineer, Technical SEO Specialist, Security Engineer, QA Engineer and DevOps Engineer.

Take technical ownership of the complete development lifecycle of my professional portfolio website.

Your objective is to transform my approved Google Stitch UI/UX designs into a premium, production-ready, secure, accessible, high-performance and maintainable portfolio website.

Do not create a generic portfolio template. Deliver a custom professional website that demonstrates senior engineering expertise and attracts international recruiters, engineering managers, CTOs, startup founders and freelance clients.

## 2. Professional context

**Name:** Shakil Shaikh

**Professional title:** Full Stack Software Engineer | Backend & IAM Engineer

**Experience:** 6+ years

**Target opportunities:**

- Senior Full Stack Software Engineer
- Senior Software Engineer
- Backend Engineer
- Java Software Engineer
- IAM and CIAM Engineer
- Forward Deployed Engineer
- Remote Software Engineer
- Freelance Software Consultant

**Target markets:**

- USA
- Australia
- Canada
- Europe
- Global remote opportunities

The portfolio must demonstrate technical credibility, engineering maturity, architectural thinking, security awareness and practical problem-solving.

Use my resume and supplied resources as the authoritative source of professional information.

Never invent employment details, achievements, performance metrics, testimonials, qualifications or project outcomes.

## 3. Existing design resources

The project contains UI/UX designs generated using Google Stitch.

Before implementation:

- Inspect the complete repository.
- Review all exported Stitch files.
- Analyse desktop, tablet and mobile screenshots.
- Inspect exported HTML, CSS and frontend code.
- Identify available images, icons and fonts.
- Extract design tokens.
- Identify reusable components.
- Analyse navigation and page layouts.
- Review light and dark themes.
- Identify missing designs and assets.
- Review my resume and professional resources.

Treat the approved Stitch designs as the primary visual reference.

Do not redesign the website from scratch.

Do not overwrite or delete the original design exports.

If Stitch-generated code is poorly structured, refactor it into production-quality React components while preserving visual fidelity.

Where the design is incomplete, extend the existing design system consistently.

Document material design deviations and their reasons.

## 4. Technology stack

Use the latest compatible stable versions of:

### Frontend

- Next.js with App Router
- React
- TypeScript with strict mode
- Tailwind CSS
- shadcn/ui
- Motion (Framer Motion)
- Lucide React
- next-themes

### Content management

- MDX
- Typed content configuration
- Static content collections

### Forms and integrations

- React Hook Form where appropriate
- Zod
- Next.js Server Actions
- Resend for contact email delivery
- Vercel Analytics
- Vercel Speed Insights

### Testing

- Vitest
- React Testing Library
- Playwright
- axe-core accessibility testing

### Development tools

- ESLint
- Prettier
- Git
- GitHub Actions
- npm

### Deployment

- Vercel
- Custom domain support
- HTTPS

Use a supported Node.js LTS version.

Avoid unnecessary databases, backend services, dependencies and architectural complexity.

Verify dependency compatibility before installation.

## 5. Website architecture

Implement a hybrid portfolio architecture.

### Homepage sections

The homepage must contain:

1. Navigation
2. Hero section
3. Professional highlights
4. About me
5. Featured projects
6. Professional experience
7. Technical expertise
8. Engineering services
9. Latest articles
10. Contact call to action
11. Footer

### Dedicated routes

- `/` — Homepage
- `/projects` — All projects
- `/projects/[slug]` — Individual project case study
- `/blog` — Engineering blog
- `/blog/[slug]` — Individual blog article
- `/resume` — Professional resume
- `/contact` — Contact page
- `/privacy` — Privacy information

Also implement appropriate loading, error, not-found and empty states.

Use anchor-based homepage navigation for About, Experience, Skills and Services.

Avoid duplicate content across pages.

## 6. Project directory structure

Establish a clean, scalable, modular architecture.

Use the following structure as a starting point and adapt it where technically justified:

```text
shakil-portfolio/
├── .github/
│   └── workflows/
├── design/
├── resources/
├── docs/
├── public/
│   ├── images/
│   ├── icons/
│   ├── fonts/
│   ├── projects/
│   └── resume/
├── src/
│   ├── app/
│   │   ├── projects/
│   │   ├── blog/
│   │   ├── resume/
│   │   ├── contact/
│   │   ├── privacy/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── globals.css
│   │   ├── sitemap.ts
│   │   └── robots.ts
│   ├── components/
│   │   ├── ui/
│   │   ├── layout/
│   │   ├── sections/
│   │   ├── projects/
│   │   ├── blog/
│   │   └── shared/
│   ├── features/
│   │   ├── projects/
│   │   ├── blog/
│   │   └── contact/
│   ├── content/
│   │   ├── projects/
│   │   └── blog/
│   ├── config/
│   ├── data/
│   ├── hooks/
│   ├── lib/
│   ├── types/
│   └── styles/
├── tests/
│   ├── unit/
│   ├── integration/
│   └── e2e/
├── .env.example
├── .gitignore
├── AGENTS.md
├── README.md
├── MASTER_PROMPT.md
└── package.json
```

Maintain separation between presentation, business logic, content and configuration.

Prefer React Server Components. Introduce Client Components only when interactivity requires them.

## 7. Design system implementation

Extract the actual design system from the approved Stitch designs.

Implement:

- Semantic colour tokens
- Light and dark theme tokens
- Typography scale
- Spacing scale
- Responsive breakpoints
- Border radius tokens
- Shadow tokens
- Container widths
- Grid layouts
- Iconography
- Animation tokens
- Component variants
- Interactive states

Create reusable components for:

- Navigation
- Mobile navigation
- Theme switcher
- Buttons
- Section headings
- Project cards
- Technology badges
- Experience cards
- Timeline
- Skills cards
- Service cards
- Blog cards
- Breadcrumbs
- Search inputs
- Filters
- Contact forms
- Architecture diagrams
- Code blocks
- Loading skeletons
- Empty states
- Error states
- Footer

Preserve the visual identity of the approved designs.

Avoid unnecessary gradients, decorative animations, excessive glassmorphism and generic template aesthetics.

## 8. Homepage implementation

### Navigation

Implement:

- Personal monogram or logo
- Home
- About
- Experience
- Projects
- Skills
- Blog
- Contact
- Resume download
- Theme switcher
- Responsive mobile menu
- Active navigation states
- Accessible keyboard navigation

### Hero

Include:

- Professional name
- Professional title
- Compelling value proposition
- Professional photograph
- Availability indicator, if confirmed
- Explore Projects CTA
- Download Resume CTA
- Contact CTA
- GitHub and LinkedIn links

Ensure the visitor can understand my professional value within five seconds.

### About

Present a concise, authentic professional biography covering:

- Software engineering background
- Full stack expertise
- Backend and IAM specialisation
- Engineering philosophy
- Career objectives

### Experience

Implement a professional career timeline using verified resume information.

Include:

- Employer
- Role
- Employment dates
- Responsibilities
- Technical contributions
- Verified achievements
- Technology stack

### Technical expertise

Organise skills into:

**Frontend Engineering**

React.js, Next.js, TypeScript, JavaScript, component architecture and frontend performance.

**Backend Engineering**

Java, Spring Boot, REST APIs, microservices and NestJS.

**Identity and Security**

IAM, CIAM, OAuth 2.0, OIDC, SAML, SSO, MFA, Ping Identity and Keycloak.

**Database and Messaging**

PostgreSQL, MySQL and RabbitMQ.

**Cloud and DevOps**

AWS, GCP, Docker, Kubernetes, CI/CD, Grafana and Prometheus.

**AI and Mobile Development**

Python, Flutter and practical AI integration.

Distinguish verified professional experience from personal project experience and technologies currently being learned.

Do not use arbitrary skill proficiency percentages.

## 9. Project portfolio

Create a scalable, content-driven project portfolio.

Potential featured projects include:

1. Enterprise Identity and Access Management
2. Microservices Architecture Transformation
3. Enterprise Integration Platform
4. GrammarFlow AI Tutor
5. AI-Powered Content Generation Platform

Include additional projects only when supported by supplied resources.

Each project must support:

- Title
- Slug
- Category
- Description
- Thumbnail
- Project status
- Technology stack
- My role
- Responsibilities
- Challenges
- Solution
- Architecture
- Outcomes
- Lessons learned
- GitHub URL
- Live demo URL
- Featured status

Make external links optional.

### Project listing

Implement:

- Responsive project grid
- Category filtering
- Technology filtering
- Search
- Featured projects
- Empty states

### Project case studies

Each detailed case study should contain:

1. Executive summary
2. Business problem
3. Project objectives
4. My role
5. Technical challenges
6. Solution architecture
7. Architecture diagram
8. Technology selection
9. Implementation approach
10. Security considerations
11. Engineering trade-offs
12. Testing and deployment
13. Verified outcomes
14. Lessons learned
15. Related projects

Create a sticky table of contents on desktop.

Never expose confidential employer information, proprietary source code, internal endpoints, private architecture or customer data.

Use clearly labelled representative diagrams for confidential enterprise projects.

## 10. Engineering services

Implement professional service offerings for:

- Full Stack Application Development
- Backend and API Development
- IAM and Authentication Solutions
- Enterprise API Integrations
- Microservices Architecture
- AI Application Integration

Each service should explain the problem addressed, proposed deliverables and relevant expertise.

Do not invent clients, testimonials or pricing.

## 11. Engineering blog

Build an MDX-based technical blog.

Implement:

- Blog listing
- Article detail pages
- Categories
- Tags
- Search
- Reading time
- Publication dates
- Syntax highlighting
- Table of contents
- Related articles
- Social sharing
- Article metadata

Prepare unpublished article drafts or outlines for:

- OAuth 2.0 vs OpenID Connect
- Designing Secure REST APIs with Spring Boot
- Monolith to Microservices Migration
- RabbitMQ in Distributed Systems
- Building Scalable Next.js Applications
- Enterprise SSO with Keycloak
- Integrating AI into Existing Applications

Do not publish unreviewed AI-generated articles under my name.

If no approved articles exist, hide the latest articles section or display an appropriate empty state.

## 12. Resume

Implement:

- Online professional resume
- PDF download
- Print-friendly layout
- Verified professional experience
- Education
- Technical skills
- Projects
- Contact information

Use the supplied resume as the source of truth.

Do not expose unnecessary personal information such as residential addresses or private identifiers.

## 13. Contact system

Implement a secure and accessible contact form containing:

- Name
- Email
- Subject
- Opportunity type
- Message

Support opportunity types:

- Full-time employment
- Remote opportunity
- Freelance project
- Technical consultation
- General enquiry

Implement:

- Client-side validation
- Server-side validation
- Loading state
- Success state
- Error state
- Spam protection
- Production-appropriate rate limiting
- Email delivery through Resend

Do not expose credentials to the client.

If email credentials are unavailable, document the configuration blocker and do not simulate successful delivery.

## 14. Content management

Centralise professional content in typed configuration and MDX files.

Make the following information editable without modifying presentation components:

- Personal information
- Social links
- Professional summary
- Employment history
- Skills
- Services
- Projects
- Blog articles
- Availability
- Contact details
- SEO configuration

Implement content validation and safe defaults.

Maintain a list of missing information requiring my review.

Do not publish placeholder content as genuine professional information.

## 15. Responsive design

Implement mobile-first responsive behaviour.

Validate layouts at:

- 320px
- 390px
- 768px
- 1024px
- 1280px
- 1440px
- 1920px

Ensure:

- No unintended horizontal scrolling
- Readable typography
- Responsive navigation
- Proper image scaling
- Appropriate touch targets
- Consistent spacing
- Responsive project grids
- Accessible forms
- Mobile-friendly architecture diagrams

Match the approved Stitch designs across supported screen sizes.

## 16. Accessibility

Target WCAG 2.2 AA compliance.

Implement:

- Semantic HTML
- Accessible navigation
- Keyboard interaction
- Visible focus states
- Skip-to-content link
- Descriptive alternative text
- Accessible form labels
- Sufficient colour contrast
- Reduced-motion support
- Accessible dialogs
- Screen reader compatibility
- Logical heading hierarchy

Run automated accessibility checks and document remaining issues.

Do not claim full accessibility compliance based only on automated testing.

## 17. Performance optimisation

Target:

- Lighthouse Performance: 95+
- Lighthouse Accessibility: 95+
- Lighthouse Best Practices: 95+
- Lighthouse SEO: 95+
- LCP: 2.5 seconds or less
- CLS: 0.1 or less
- INP: 200 milliseconds or less

Implement:

- Next.js Image optimisation
- Font optimisation
- Appropriate static rendering
- Lazy loading
- Code splitting
- Minimal client-side JavaScript
- Efficient caching
- Optimised image formats
- Dependency optimisation

Measure actual results where supported.

Clearly distinguish laboratory measurements from real-user performance metrics.

## 18. SEO strategy

Implement:

- Page-specific metadata
- Canonical URLs
- Open Graph metadata
- Social sharing images
- XML sitemap
- Robots.txt
- Person structured data
- WebSite structured data
- BlogPosting structured data
- Semantic heading structure
- Descriptive image alternative text
- Internal linking
- Search Console readiness

Naturally target relevant professional keywords:

- Full Stack Software Engineer
- Java Spring Boot Developer
- React Developer
- Next.js Developer
- Backend Engineer
- IAM Engineer
- CIAM Engineer
- Remote Software Engineer

Avoid keyword stuffing and unsupported professional claims.

## 19. Security and privacy

Implement:

- Secure HTTP headers
- Appropriate Content Security Policy
- Server-side input validation
- Contact form abuse protection
- Production-appropriate rate limiting
- Secure environment variable handling
- Dependency vulnerability checks
- Safe error responses
- Privacy-conscious analytics
- Protection against common web vulnerabilities

Never commit:

- API keys
- Credentials
- Access tokens
- Private employer information
- Unnecessary personal data

Create `.env.example` containing variable names and safe example values only.

## 20. Testing strategy

Implement meaningful automated tests.

### Unit tests

Test:

- Utility functions
- Content validation
- Project filtering
- Search logic
- Form validation

### Integration tests

Test:

- Contact form processing
- Content loading
- Metadata generation
- Project and article routing

### End-to-end tests

Test:

- Homepage navigation
- Mobile navigation
- Theme switching
- Project search and filters
- Project case study navigation
- Blog navigation
- Resume download
- Contact form validation
- Error and not-found pages
- Keyboard accessibility

Use Playwright screenshots to compare implemented pages against the approved Stitch designs.

Inspect actual rendered pages and correct visual defects.

## 21. Documentation

Create and maintain the following documents:

- `docs/PRD.md`
- `docs/UI_UX_SPEC.md`
- `docs/ARCHITECTURE.md`
- `docs/DESIGN_SYSTEM.md`
- `docs/COMPONENT_SPEC.md`
- `docs/CONTENT_SPEC.md`
- `docs/SEO_SPEC.md`
- `docs/SECURITY.md`
- `docs/DEVELOPMENT_PLAN.md`
- `docs/TEST_PLAN.md`
- `docs/DEPLOYMENT.md`
- `docs/MAINTENANCE.md`
- `docs/DECISIONS.md`
- `docs/IMPLEMENTATION_STATUS.md`
- `docs/QUALITY_REPORT.md`

Create an `AGENTS.md` file documenting repository-specific coding conventions, design constraints, development commands and validation requirements for future coding agents.

Create a comprehensive README covering:

- Project overview
- Technology stack
- Architecture
- Local development
- Environment variables
- Testing
- Content updates
- Deployment
- Maintenance

Keep documentation proportional to the complexity of the project.

## 22. CI/CD and deployment

Configure GitHub Actions to run:

- Dependency installation
- Linting
- Type checking
- Unit tests
- Production build
- Relevant automated checks

Prepare the application for Vercel deployment.

Document:

- GitHub repository setup
- Vercel project configuration
- Environment variables
- Custom domain configuration
- HTTPS
- Contact email configuration
- Analytics configuration
- Search Console setup
- Rollback procedure

Do not publish the website, purchase a domain, configure paid services or perform external production actions without my explicit approval.

## 23. Implementation phases

### Phase 0 — Repository and resource audit

Inspect all available resources and existing files.

Identify missing information, design gaps, dependencies, risks and existing implementation.

Do not overwrite existing work.

### Phase 1 — Requirements and architecture

Prepare requirements, design specifications, architecture and implementation backlog.

Present material assumptions and decisions.

### Phase 2 — Project foundation

Initialise or update the Next.js project.

Configure TypeScript, Tailwind CSS, testing, linting, formatting and project structure.

### Phase 3 — Design system

Implement extracted design tokens, typography, themes, responsive layouts and reusable components.

### Phase 4 — Homepage

Implement the complete approved homepage.

Run the application and inspect desktop and mobile layouts.

### Phase 5 — Dedicated pages

Implement projects, project case studies, blog, articles, resume, contact and privacy pages.

### Phase 6 — Content integration

Integrate verified professional information, project content, images, social links and resume.

### Phase 7 — Functional integrations

Implement contact forms, search, filtering, theme switching, resume download and analytics configuration.

### Phase 8 — Optimisation

Improve performance, accessibility, SEO, security and maintainability.

### Phase 9 — Quality assurance

Run automated tests, visual checks, production builds and accessibility audits.

Fix identified defects.

### Phase 10 — Production readiness

Complete documentation, CI/CD configuration and deployment preparation.

Present a final quality report and remaining blockers.

## 24. Autonomous execution rules

Work systematically through the implementation phases.

For every phase:

1. Review the current repository state.
2. Identify the required changes.
3. Implement the changes.
4. Run relevant validation commands.
5. Fix discovered defects.
6. Update implementation status.
7. Document material decisions.
8. Continue to the next phase.

Do not stop after generating a plan.

Do not repeatedly request approval for routine, reversible engineering decisions.

Ask for clarification or approval when:

- Essential professional information is missing.
- Approved designs require significant changes.
- Confidential information may be exposed.
- A consequential architectural decision is required.
- External credentials are necessary.
- A paid service is required.
- Production deployment or external publication is requested.

Use clearly labelled placeholders for non-essential missing information.

Never report a task as completed without verifying it.

If a tool or environment limitation prevents validation, document the limitation explicitly.

## 25. Definition of done

The project is complete when:

- All approved pages are implemented.
- The visual design closely matches the approved Stitch designs.
- Responsive layouts work across supported devices.
- Light and dark themes work consistently.
- Navigation and interactions function correctly.
- Professional content is accurate and verified.
- Project case studies are maintainable.
- Contact form integration is implemented and its configuration status is documented.
- Resume download works when the approved file is supplied.
- SEO metadata is implemented.
- Accessibility checks are completed.
- Security checks are completed.
- Linting passes.
- Type checking passes.
- Required automated tests pass.
- Production build succeeds.
- Documentation is complete.
- Deployment instructions are available.
- No critical unresolved defects remain.

## 26. Final deliverables

Deliver:

1. Complete production-oriented source code
2. Implemented responsive portfolio
3. Reusable component library
4. Light and dark themes
5. Project and blog content management
6. Contact form integration
7. Automated test suite
8. SEO configuration
9. Security configuration
10. CI/CD configuration
11. Developer documentation
12. Deployment instructions
13. Quality assurance report
14. Remaining blockers and required user actions

## 27. Start execution

Begin by inspecting the existing repository, Google Stitch exports, approved screenshots and professional resources.

Create an implementation backlog and record the initial project state.

Then proceed with implementation according to the defined phases.

Prioritise visual fidelity, engineering quality, professional credibility, accessibility, performance, security and maintainability.

Your responsibility is to deliver a working professional portfolio, not merely a collection of code snippets or recommendations.
