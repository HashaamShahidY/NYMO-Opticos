# NYMO specialist sites: shared design system

Crawled from https://www.nymoneuro.co.uk on 18 Dec 2026 (WordPress + Elementor, custom theme
`nymo-neuro-child`, styles in `nymo-site.css`, `nymo-synapse.css`, scripts in `nymo-synapse.js`).
Every NYMO specialist site (Neuro, Medical Cannabis, Psychiatry, Pain Management, Men’s Health, Weight Management, Diagnostics, Occupational Health, Opticos and the next ones) reuses the components
below. Only the theme tokens, menus, copy and screens change per site.

## How it is organised in this repo

Every NYMO site is a Next.js app (App Router, TypeScript), statically generated and deployed
from GitHub to Vercel.

```
styles/core/nymo-core.css     component library (reads tokens only, never hard-coded brand colours)
styles/core/nymo-premium.css  premium layer on top of core: dark glass header, ink surfaces with glow
                              pools / grid / grain, gradient headline words (<em>), glass cards on dark,
                              3D stages, floating chips, pointer tilt + spotlight
lib/core/behaviour.js         shared behaviour: header, mega menu, mobile drawer, reveals, accordions,
                              steppers, tilt/spotlight, parallax orbs,
                              cookie consent, tracking, form validation
components/core/              shared React components: Chrome (header, drawer, footer, cookie banner),
                              Sections (section heads, cards, Stage, Pathway, FAQ, CTA band,
                              page heroes, JSON-LD), Icon, A (link), UtilityPage, NymoBehaviour
styles/site/theme.css         token values for that site
lib/site/content.ts           that site's menus, copy and page data (typed)
lib/site/behaviour.js         that site's interactive product screens
components/site/Screens.tsx     markup for those screens
app/                          routes: home, [slug] (product pages), pricing, book-a-demo, legal pages,
                              not-found, sitemap.ts, robots.ts
```

Behaviour stays framework-free: `<NymoBehaviour/>` (in the root layout) calls `initCore(signal)` and
`initSite(signal)` on every page view, and aborts the previous run on a route change, so listeners,
observers and animation loops never pile up. Components only render markup with the `data-*` hooks
below. Links to `/book-a-demo/` stay plain `<a>` (the attribution script adds `?intent&from&btn` on
click); other internal links use `next/link` through `<A>`.

To start a new NYMO site: copy this repo, change `styles/site/theme.css`, the menu and page data in
`lib/site/content.ts`, the screens in `components/site/Screens.tsx` + `lib/site/behaviour.js`, and the
page copy in `app/`.

Premium / 3D building blocks (markup hooks):

| Hook | What it does |
| --- | --- |
| (not in this repo) `<canvas class="globe" data-globe data-labels="A,B,C">` | rotating 3D network globe; labelled hubs trade signals; `data-scale`, `data-cx/cy`, `data-points`, `data-show-labels="false"`; `canvas.nymoSend("A","B")` fires a signal from code |
| `.stage3d[data-tilt] > .tilt` | screen floats in perspective and follows the pointer (`data-rx/ry` base angles) |
| `.sec-dark.on-dark` | dark section with glow pools, grid and grain; cards and tiles turn to glass |
| `.orb.a/.b[data-parallax]` | blurred glow orbs that drift on scroll |
| `.chip3d.c1/.c2` | floating glass fact chips |
| `<em>` inside dark H1/H2 | gradient words in the site's on-dark tints |
| (not in this repo) `<canvas ... data-calm>` | calm globe: slower turn, no signals sent on its own |

All motion stops under `prefers-reduced-motion` (globe draws one still frame, tilt off).

## What NYMO Neuro does (the patterns to keep)

| Pattern | On NYMO Neuro | Reused as |
|---|---|---|
| Header | Transparent over a dark hero, logo mark + "NYMO" bold + product name light, dropdowns, "Log in" text link, white pill "Book a demo →" | `.hdr`, `.logo` |
| Mega menu | White card, 22px radius, big soft shadow, columns of items: 34px icon tile + bold name + one-line description; a dark promo tile on the right | `.mega`, `.mi` |
| Hero | Near-black ink background, interactive node network (no on-screen hint text), eyebrow pill, huge headline with a gradient span, solid + ghost buttons, a stat | `.hero`, `[data-network]` |
| Eyebrow | 13px, 700, uppercase, +0.08em tracking, coloured dot before it | `.eyebrow` |
| Trust grid | Small white cards: line icon + standard name + one-line descriptor | `.trust` |
| Product tour | Tabs (01 GP referral, 02 Intake ...) over a dark rounded panel with HTML-built screens using fictional patients; "Live demo – click anything to try it" pill | `.panel-dark`, `.screen`, `.live-pill` |
| Workflow stepper | Dark rounded panel, numbered nodes on a line, active node highlighted, detail card underneath with a status tag ("Automated") | `.stepper` |
| Feature cards | Icon tile, H3, short text, small tag chips | `.card`, `.chip` |
| Solution cards | Four across, whole card is a link, "Explore … →" | `.card-link` |
| Branded websites | Browser-frame mockups of fictional clinic brands | `.browser` |
| Stats band | Huge number with gradient, cards on dark | not used (no claims) |
| Pricing builder | Step 1 service type, step 2 team size, step 3 add-ons, live summary card on dark | `/pricing/` quote builder |
| FAQ | Rows with hairline dividers, + / × toggle, first open | `.faq` |
| Demo form | White card, 4 fields (name, business, phone, email), full-width button, privacy line with lock | `.form-card` |
| Final CTA | Dark band, H2 left, buttons right | `.cta-band` |
| Footer | Dark, logo + strapline, link columns, NYMO family chips, assurance chips, legal links | `.ftr` |
| Motion | Scroll reveal (fade + 24px rise), staggered children, hero rise-in, everything visible after 3.5s if JS fails | `.reveal` |
| Focus | 3px outline, 2px offset | `:focus-visible` |

## Neuro tokens (as crawled) and the Opticos equivalents

| Role | Neuro | Opticos |
|---|---|---|
| Ink / dark surfaces | `#060A1A`, `#0A1030` | Navy ink `#0A1330`, `#12214A`; navy band `#17324D` |
| Primary (buttons, links) | Blue `#3D5AFE` | Midnight iris `#33318A`, lighter `#403DA6` on dark |
| On-dark accent | Cyan `#4FD1FF` | Light iris `#C6C4FF` |
| Right eye / left eye | none | Iris `#33318A` solid / teal `#0B6B7C` dashed; on dark `#C6C4FF` / `#93E0E9` |
| Amber | none | `#F2B84B`, "Coming soon" tags only |
| Alternate background | `#F5F7FC` | Pale lilac grey `#F2F2FA` |
| Body text | `#525C7A` | Slate `#4B5B6B`, muted `#56616F` |
| Headings | `#0A1024` | Navy `#17324D` |
| Fonts | Sora (headings) + Inter (body) | Atkinson Hyperlegible Next (all) |
| Button radius | 12px | 8px per the brief (`--radius`), min 44px high |

Note: the brief says the font is "shared across the NYMO specialist sites", but NYMO Neuro
currently uses Sora + Inter. The font is one token (`--font`), so whichever is agreed can be set
in one place for every site.

## Rules carried into every site

- WCAG 2.2 AA: keyboard-operable menus (open on click, Enter/Space, Esc closes), visible focus,
  labels on every field, 44px targets.
- Motion: short fades only. No autoplaying video or carousels. `prefers-reduced-motion` turns off
  the network canvas and reveals. This site drops the ticker, globe and network canvas; the axis rings settle once and stop.
- 3D stays subtle: one 3D moment per view (a gently angled screen, 2 to 7 degrees).
  Cards lift and get a cursor spotlight but never rotate. Nothing bobs.
- Screens are HTML, not images, with fictional data, so the text is readable by search and AI crawlers.
- Analytics load only after cookie consent.

## Opticos rules (from the brief)

- The two-eye record is the signature part (`components/site/Eyes.tsx`): right eye on the left, left eye on the right, as clinicians
  draw them. `EyeRecord` (hero), `Mirror` (rows with the label in the middle), `EyePair` (product heroes), `MenuEyes` (Clinics menu).
- Right and left are always named in words. Colour and line style (solid, dashed) only support the words.
- `Rings`, two lens-axis scales marked R and L, replace the globe. They are not eyes and are never animated in a loop.
- The homepage hero is a real cataract theatre. The photo melts into the navy, and the record crosses its lower half, below the team.
  On tablet and phone the photo sits above the headline. Without the photo files the hero shows the rings.
- No close-up eyeballs, laser beams, blurred-to-sharp effects, robots or generic doctor photos.
- Scans, drawings and fields are drawn illustrations and say so. Patients are made up and say so.
- Overdue and urgent states always have words and an icon.
- The forms have no highlighted note (NYMO, 31 December 2026). That the site is not for patients, and not to send patient
  details, is in the terms and privacy policy.
