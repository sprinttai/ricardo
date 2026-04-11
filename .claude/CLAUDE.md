# Ricardo Ramirez — Portfolio

Personal portfolio for Ricardo Ramirez, Product Manager with 10+ years of experience across B2C, B2B, and B2B2C SaaS.

## Tech Stack
- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS (Chalk palette — off-white + rich black)
- Framer Motion for animations
- Geist font (Vercel)

## Commands
- `npm run dev` — start dev server (localhost:3000)
- `npm run build` — production build
- `npm run lint` — run ESLint
- `npm run format` — run Prettier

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

## Design
Read `.claude/brand.md` before any UI work.
- Palette: Chalk (off-white bg, rich black text/accents)
- Motion: subtle, purposeful — entrance animations only, no loops
- Typography: Geist Sans, tight tracking on headings (`tracking-tight`)
- Max content width: `max-w-5xl mx-auto`
- Section padding: `py-32` desktop
