# CLAUDE.md

Operating guide for this repo. Read this before editing.

## What this site is

Marketing umbrella for **Binelek Labs**, the parent company over **Vigil**
(live), **Signal** (coming soon), **Compliance** (Q3 2026), and **Treasury**
(Q1 2027). **Pulse is a Vigil feature, not a standalone product.** Every Vigil
customer gets Pulse automatically. Never surface Pulse as a sibling product
tile.

## Voice

- No emoji. Ever. Not in UI, not in copy, not in commits.
- No exclamation points.
- No shots at competitors. Do not name Bloomberg, terminals as a pejorative,
  or specific vendors. Positioning is benefit-led, not adversarial.
- Sentence case for headlines; Title Case for product names.
- Small-caps eyebrows above every section (9.5px, `0.18em` tracking, uppercase).
- Numbers over adjectives. Institutional vocabulary, no translation layer.
- Em-dashes for asides, middle dots (`·`) for meta separators, diamond
  bullets (`◆`) for feature lists (always gold).

## Tokens and styling

- All design tokens are in `app/globals.css` (HSL custom properties) and
  mirrored in `tailwind.config.ts` (`theme.extend`). Do not introduce ad-hoc
  colors; add a token if the design calls for something new.
- Fonts are loaded via `next/font/google` in `app/layout.tsx` as the
  `--font-playfair`, `--font-inter`, `--font-jetbrains` CSS variables.
  Utility classes (`font-display`, `font-sans`, `font-mono`) pick those up.
- The marketing surface uses the deeper `#0A0C0F` background; the app shell
  uses `#0C0F1A`. This repo is marketing only.
- **No drop shadows on cards.** Elevation comes from border + background
  tint, not shadow. The gold CTA is the only element that casts a shadow.

## Assets

- `public/wordmark.svg` &mdash; Binelek wordmark, used in nav + footer.
- `public/logo.svg` &mdash; Vigil gold-pyramid mark. **Only** reference from
  `/products/vigil` and the Vigil tile on `ProductGrid`. Do not use on any
  other route or in the footer.
- `public/logo-lockup.svg` &mdash; reserved for press / OG only.
- `public/icons.svg` &mdash; sprite kept for parity; the primary icon source is
  the inline map in `components/icons/icons.ts`.

## Components

- All components are server components. No `'use client'` anywhere day one.
  Do not add client components unless you are also adding interactive state
  that genuinely requires them.
- The icon catalog lives in `components/icons/icons.ts`. Add new icons there;
  render with `<MIcon name="..." />`.
- Products are defined once in `lib/products.ts`. Everything reads from that
  array. Pulse is expressed as a feature on the Vigil entry&mdash;not as a
  separate entry.
- Each product's external marketing site lives on `Product.site`. Use `site`
  for primary "Visit X" CTAs; open them in a new tab with
  `rel="noopener noreferrer"` and the `external` glyph
  (`<MIcon name="external" />`). Internal links (the umbrella summary at
  `/products/<id>`, "Learn more", footer rows for products without their own
  site yet) keep using `href` and `next/link`. Never hardcode
  `https://vigil.binelek.io` in a component &mdash; read it from the product
  entry.

## Status

- `content/status.json` is the single source of truth. Shape: see
  `lib/status.ts` (`StatusDoc`).
- To update status: edit `content/status.json` and deploy. States:
  `operational | degraded | partial-outage | major-outage | maintenance | not-launched`.
- The `/status` page imports the JSON at build time (`resolveJsonModule`).
  There is no API, no polling, no env vars.
- When incident volume warrants a hosted provider (BetterStack, Instatus,
  Statuspage), replace the `getStatus()` implementation in `lib/status.ts`
  with a `fetch` call. The page code does not need to change.

## Roadmap

- `content/roadmap.ts` is the single source of truth. Shape: see
  `lib/roadmap.ts` (`RoadmapEntry`).
- The roadmap is hand-edited day one and designed to swap to **Linear** later.
  To migrate: replace the body of `getRoadmap()` in `lib/roadmap.ts` with a
  Linear fetcher that returns the same array shape. Suggested Linear mapping:
  - Linear project &rarr; `product` (or `"platform"` for cross-product work)
  - Linear state &rarr; `shipped` (Done) / `in-progress` (In Progress) /
    `planned` (Backlog or Triage with a target date)
  - Linear milestone or target date &rarr; `quarter`
  - Linear issue title &rarr; `title`; description first line &rarr; `blurb`
  - Filter to issues labeled `roadmap` so internal work stays hidden.
- The page (`app/(marketing)/roadmap/page.tsx`) and components
  (`components/roadmap/*`) do not need to change when the source swaps.

## Adding a new product

1. Add an entry to `PRODUCTS` in `lib/products.ts` with a unique `id`, `name`,
   `buyer`, `tagline`, `blurb`, `href`, `status`, `features`, `icon`.
2. Add the product to `content/status.json` with an appropriate `state`.
3. Create `app/(marketing)/products/<id>/page.tsx`. For placeholder products,
   reuse `<ProductPlaceholder product={product} />`. For full product pages,
   mirror the structure of `app/(marketing)/products/vigil/page.tsx`.
4. Add a footer link in `components/chrome/Footer.tsx` (Products column).
5. If needed, add roadmap entries in `content/roadmap.ts`.

## What not to do

- Do not add a waitlist form or email capture at the umbrella level. Sign-up
  flows live on product pages, not here.
- Do not introduce third-party SDKs (Resend, analytics, etc.) without an
  explicit ask.
- Do not rename `Pulse` into a top-level product.
- Do not reintroduce competitor references.
