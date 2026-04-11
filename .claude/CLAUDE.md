# Ricardo Ramirez — Portfolio

Personal portfolio for Ricardo Ramirez, Product Builder and Founder & Lead AI Consultant at Sprintt, with 10+ years of experience across B2C, B2B, and B2B2C SaaS.

## Tech Stack
- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS v4 (Chalk palette — off-white + rich black)
- Framer Motion for animations (homepage sections only)
- Geist font (via `geist` npm package)
- Resend for contact form email delivery

## Commands
- `npm run dev` — start dev server (localhost:3000)
- `npm run build` — production build
- `npm run lint` — run ESLint
- `npm run format` — run Prettier

## Routes
- `/` — Homepage (Hero, Work, About teaser, Sprintt, Resources teaser, Contact)
- `/about` — Dedicated About page (headshot, bio, full career timeline, skills, dual CTA)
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
- `NavBar` — fixed, scroll-aware, mobile drawer. About links to `/about`.
- `HeroSection` — dot grid bg, staggered animations, scroll indicator (fades on scroll)
- `WorkSection` — 4 case study cards, order driven by `src/lib/case-studies.ts`
- `AboutSection` — two-col: bio left, headshot right, Sprintt role
- `SprinttSection` — Sprintt logo + services, links to sprintt.ai
- `ResourcesTeaser` — featured card + 3 guide cards + "View all"
- `ContactSection` — form with name/email/message, calls /api/contact
- `CaseStudyNav` — prev/next between case studies, driven by `src/lib/case-studies.ts`
- `ResourceLayout` — shared layout for all resource guide pages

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
- Tailwind v4: use `@import "tailwindcss"` and `@theme` block in globals.css. Never use v3 directives (`@tailwind base` etc.)
- postcss.config.js uses `@tailwindcss/postcss` (not `tailwindcss` directly)

## Writing
- Never use em-dashes in any copy, comments, or documentation. Use commas, colons, or restructure instead.

## Design
Read `.claude/brand.md` before any UI work.
- Palette: Chalk (off-white bg, rich black text/accents)
- Motion: subtle, purposeful — entrance animations only, no loops, `whileInView` with `once: true`
- Typography: Geist Sans, tight tracking on headings (`tracking-tight`)
- Max content width: `max-w-5xl mx-auto`
- Section padding: `py-32` desktop, `py-24` on inner page sections
