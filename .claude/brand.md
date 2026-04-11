# Brand Identity — Ricardo Ramirez Portfolio

## Palette: Chalk

| Token       | Hex       | Usage                              |
|-------------|-----------|-------------------------------------|
| Background  | `#FAFAFA` | Page background                    |
| Surface     | `#F4F4F5` | Cards, lifted elements             |
| Accent      | `#18181B` | CTAs, active states, bold elements |
| Foreground  | `#09090B` | Primary text                       |
| Muted       | `#71717A` | Secondary text, labels             |
| Border      | `#E4E4E7` | Dividers, card borders             |

## Typography
- Font: Geist Sans (`font-sans`)
- Headings: `font-semibold tracking-tight`
  - h1: `text-6xl md:text-8xl`
  - h2: `text-4xl`
  - h3: `text-lg`
- Body: `text-base leading-relaxed text-muted`
- Labels: `text-xs tracking-widest uppercase text-muted`

## Spacing
- Page padding: `px-8`
- Max width: `max-w-5xl mx-auto`
- Section vertical padding: `py-32`
- Card padding: `p-8`
- Component gap: `gap-6`

## Border Radius
- Buttons: `rounded-lg`
- Cards: `rounded-xl`
- Small elements: `rounded-md`

## Motion (Framer Motion)
- Entrance: `initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}`
- Duration: `0.4s–0.6s`, easing: `easeOut`
- Stagger children: `0.1s` delay between items
- No loops, no autoplay — only on mount or scroll-into-view

## Visual Tone
Clean, editorial, minimal. Large type does the work — no decorative elements.
Lots of whitespace. Black CTAs, no color noise. Inspired by Notion, Framer, Linear light mode.

## Brand Assets
Assets live in `/public/brand/`. Run `/sprintt-dev:brand-sync` after adding files.

[This section is auto-populated by brand-sync]
