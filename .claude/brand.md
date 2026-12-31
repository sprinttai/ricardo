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
  - h1: `text-5xl sm:text-6xl md:text-8xl tracking-tighter`
  - h2: `text-4xl`
  - h3: `text-lg`
- Body: `text-base leading-relaxed text-muted`
- Labels: sentence case, `text-sm`. No all-caps eyebrow labels above headings.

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

## The chevron
- Borrowed from the Sprintt logo, and the one device on the site. It always means "this became that" or "this led to that".
- `Chev` stands for "to" between a before and an after. `chev-shape` and `chev-notch` (globals.css) cut blocks into chevrons. `--tip` sets the point.
- Use it large and solid. Never as scattered decoration, a pattern or a field of small marks.

## Motion
- **One look per idea.** A reader should get each section without scrolling through steps. No pinned or scroll-played scenes.
- Entrances play once and quickly: the results board opens, the year lines up, career bars draw, the phones fan out.
- Page changes and the phone menu wipe across, led by a chevron.
- Easing: `cubic-bezier(0.65, 0, 0.15, 1)`, 0.3s to 0.9s.
- No dots, particles, circle reveals, loops or autoplay. No fade-up on every section. Everything must read with motion turned off.

## Visual Tone
Clean, editorial, minimal. Large type does the work — no decorative elements.
Lots of whitespace. Black CTAs, no color noise. Lists and rules over grids of cards. Signature elements: the before and after board, the career drawn to scale, and the deck that ships. Inspired by Notion, Framer, Linear light mode.

## Brand Assets

### Headshot
- `public/brand/headshots/ricardo-ramirez-product-builder.jpg` — primary photo, use in About section

### Sprintt Logos
Use the **black** variant on Chalk background (off-white). Use **white** on dark surfaces.

| Variant | SVG | PNG |
|---|---|---|
| Black (no bg) | `logos/svg/Black logo - no background.svg` | `logos/png/Black logo - no background.png` |
| Color (blue icon + dark text) | `logos/svg/Color logo - no background.svg` | `logos/png/Color logo - no background.png` |
| White (no bg) | `logos/svg/White logo - no background.svg` | `logos/png/White logo - no background.png` |
| Color with bg | `logos/svg/Color logo with background.svg` | `logos/png/Color logo with background.png` |

Prefer SVG for UI. Use PNG as fallback.

### Favicons
- `logos/Favicons/browser.png` — standard favicon
- `logos/Favicons/iPhone.png` — Apple touch icon
- `logos/Favicons/Android.png` — Android icon

### OG Image
- `public/brand/og-image.png` — 1200×630, used for social sharing previews
