# binelek-www

Marketing site for **Binelek Labs** — the parent company umbrella over the Vigil,
Signal, Compliance, and Treasury products.

## Stack

- Next.js 15 (App Router) + TypeScript
- Tailwind CSS 3 (HSL-CSS-var token pattern, shared with the Vigil repo)
- Fonts via `next/font/google`: Playfair Display, Inter, JetBrains Mono
- No external form/backend dependencies on day one

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Scripts:

- `npm run dev` &mdash; local dev server
- `npm run build` &mdash; production build
- `npm run start` &mdash; serve the production build
- `npm run lint` &mdash; ESLint (Next core-web-vitals + typescript rules)
- `npm run typecheck` &mdash; `tsc --noEmit`

## Routes

| Path | Purpose |
| --- | --- |
| `/` | Landing page |
| `/products` | Overview of the four-product family |
| `/products/vigil` | Full Vigil product page (Pulse is a Vigil feature) |
| `/products/{signal,compliance,treasury}` | Placeholder product pages |
| `/manifesto` | Why we build Binelek the way we do |
| `/roadmap` | Timeline: shipped / in-progress / planned |
| `/status` | Per-product operational status |
| `/legal/{privacy,terms,disclaimer}` | Legal copy |

## Content sources

- `lib/products.ts` &mdash; the four-product array (single source of truth)
- `content/roadmap.ts` &mdash; hand-edited roadmap entries (`lib/roadmap.ts` wraps this)
- `content/status.json` &mdash; per-product status (`lib/status.ts` wraps this)

See `CLAUDE.md` for voice rules, token discipline, asset rules, the planned swap
paths for status (to a hosted provider) and roadmap (to Linear), and
conventions for adding a new product.
