# Ricardo Ramirez — Portfolio

Personal portfolio for Ricardo Ramirez, Product Builder and Founder & Lead AI Consultant at Sprintt, with 10+ years of experience across B2C, B2B, and B2B2C SaaS.

## Tech Stack
- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS v4 (Chalk palette — off-white + rich black)
- Framer Motion for the deck, demos and one-time entrances. Chevron wipes are CSS.
- Geist font (via `geist` npm package)
- Resend for contact form email delivery

## Commands
- `npm run dev` — start dev server (localhost:3000)
- `npm run build` — production build
- `npm run lint` — run ESLint
- `npm run format` — run Prettier

## Routes
- `/` — Homepage (Hero with before and after, Sprintt, Work timeline, Demos, Chasten, About teaser, Resources teaser, Contact)
- `/about` — Dedicated About page (headshot, bio, full career timeline, skills, dual CTA)
- `/work/govtech-delivery` — Case study: Give the Week Back (confidential client: never name the company, its people or its program)
- `/work/govtech-ai` — Case study: Government Simplified (Confidential via Sprintt)
- `/work/cloudbees` — Case study: Talk to Your Data
- `/work/netwitness` — Case study: Building a Product Org
- `/work/civix` — Case study: Go Elect
- `/resources` — Resources index
- `/resources/product-builder` — What Is a Product Builder (featured)
- `/resources/prompt-guide` — Prompt Engineering guide
- `/resources/data-governance` — Data Governance for AI guide
- `/resources/claude-code-getting-started` — Claude Code Getting Started
- `/resources/claude-code-guide` — Claude Code Advanced guide
- `/resources/claude-plugins` — Claude Plugins guide
- `/resources/claude-skills` — Claude Skills guide
- `/api/contact` — POST endpoint, sends email via Resend

## Key Components
- `PageShell`: skip link, `NavBar`, main landmark, `SiteFooter`. Wraps every page.
- `HeroSection` and `ResultsBoard`: who Ricardo is and three before and after results, on one screen
- `Chev`: the Sprintt double chevron, used for "to" between two figures
- `ChevronField`: quiet moving background for the hero, Sprintt, contact and closing bands. Engine in `src/lib/field/`. Needs `relative isolate` on its section.
- `chasten/ChastenSection`: Ricardo's own app. Screens in `public/chasten` must match the current release.
- `SprinttSection`: one confidential client's year (`sprintt/YearTrack`), then client websites (`sprintt/SiteStrip`, driven by `src/lib/sites.ts`)
- `PageTransitions`: page changes wipe across led by a chevron, using the View Transitions API
- `NavBar`: turns black over any section with `data-nav="dark"`
- `Timeline`: dated milestones on a case study
- `deck/Deck`: signature element. A slide deck whose "Ship it" button turns each slide into a working demo. Slide copy lives in `deck/slides.ts`.
- `demos/`: one interactive demo per case study (`PipelineDemo`, `IntakeDemo`, `AskDemo`, `PrioritizeDemo`, `FlagsDemo`), mapped by slug in `demos/index.tsx`. Used in the deck and on each case study page. Sample data only.
- `WorkSection`: career drawn to scale with the result of each role, driven by `src/lib/career.ts` and `src/lib/case-studies.ts`
- `DemoSection`: holds the deck
- `CaseStudyLayout`: shared layout for all `/work/*` pages. Pages supply content only.
- `CaseStudyNav`: prev/next between case studies, driven by `src/lib/case-studies.ts`
- `ContentSection`: sticky heading beside long-form content
- `GuideLayout`: shared layout for all guide pages, with contents, progress, share links and read next. `GuideBlocks` holds the quote, callout, list, table, code and prompt blocks.
- `lib/og.tsx`: link preview image for each guide
- `ResourceList`: guide rows, driven by `src/lib/resources.ts`
- `AboutSection`, `ResourcesTeaser`, `ContactSection`: homepage sections
- `SprinttCta`, `AboutCta`: black closing bands on inner pages
- `MotionProvider`: makes Framer Motion respect reduced motion
- About page data (experience, skills, certifications) lives in `src/lib/experience.ts`

## Environment Variables
Required in Vercel dashboard (Production + Preview + Development):
- `RESEND_API_KEY` — Resend API key (from resend.com dashboard)
- `CONTACT_TO_EMAIL` — destination email, currently `ricardo@sprintt.ai`

Committed (no secrets):
- `.env.production` — `NEXT_PUBLIC_SITE_URL=https://ricardobuilds.com`

## Resend Configuration
- From: `noreply@contact.sprintt.ai` (verified domain: contact.sprintt.ai)
- ReplyTo: sender's email from the form
- To: `CONTACT_TO_EMAIL` env var

## Git Workflow
- Branch from `main` as `feature/[name]` or `fix/[name]`
- Use conventional commits: `type(scope): description`
- PR into main, squash merge

## Code Style
- ESLint + Prettier enforced
- Named exports preferred
- Components in PascalCase, utilities in camelCase
- Keep files under 200 lines — split if larger
- Tailwind only — no inline styles
- Tailwind v4: use `@import "tailwindcss"` and `@theme` block in globals.css. Font tokens are `--font-sans` and `--font-mono`. Element defaults go in `@layer base` or they override utilities. Never use v3 directives (`@tailwind base` etc.)
- postcss.config.js uses `@tailwindcss/postcss` (not `tailwindcss` directly)

## Writing
- Never use em-dashes in any copy, comments, or documentation. Use commas, colons, or restructure instead.

## Design
Read `.claude/brand.md` before any UI work.
- Palette: Chalk (off-white bg, rich black text/accents)
- Motion: one look per idea, one-time entrances, chevron wipes. No dots, scroll-played scenes or autoplay. `ChevronField` is the only looping motion. See brand.md
- Typography: Geist Sans, tight tracking on headings (`tracking-tight`)
- Max content width: `max-w-5xl mx-auto`
- Section padding: `py-32` desktop, `py-24` on inner page sections
