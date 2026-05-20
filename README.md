# Delight Digital

Marketing site for **Delight Digital** — premium AI-powered digital products for creators ready to scale what they know. Astro 6 + Tailwind v4, designed through the `impeccable` skill (brand register, light theme, restrained palette with clay accent).

Powered behind the scenes by the **Shadow Operator** method, which is the named internal operating model that combines creator insight, operator strategy, and AI execution. Shadow Operator is referenced on the mechanism section of the homepage, on the How It Works page, and in the FAQ — it is never the public headline.

- Public domain: `www.delightdigital.online`
- Cal.com handle: `solomon-digital/30min` (Fit Call event)

## Stack

- **Astro 6** static build
- **Tailwind CSS v4** (via `@tailwindcss/vite`)
- **General Sans** (Fontshare) + **JetBrains Mono** (Google Fonts) — no display serif by design
- **Cal.com** inline embed for the Apply page
- **Playwright** for visual verification in `scripts/`

## Develop

```bash
npm install
npm run dev    # http://localhost:4321/
npm run build  # production output → dist/
npm run preview
```

## Pages

| Route | File | Purpose |
|---|---|---|
| `/` | `src/pages/index.astro` | Long homepage, all 11 sections from the brief |
| `/how-it-works` | `src/pages/how-it-works.astro` | Mechanism deep-dive |
| `/offer` | `src/pages/offer.astro` | Partnership stack + economics |
| `/proof` | `src/pages/proof.astro` | Three scenarios + signal review |
| `/faq` | `src/pages/faq.astro` | Grouped FAQ |
| `/apply` | `src/pages/apply.astro` | Cal.com booking embed |

## Before going live — required edits

1. **Cal.com handle** is wired to `solomon-digital/30min` on `/apply`. To swap the event slug (e.g. once a dedicated `fit-call` event exists on your Cal.com account), edit the `calLink` prop on `<CalEmbed>` in `src/pages/apply.astro`.
2. **Site URL** is set to `https://www.delightdigital.online` in `astro.config.mjs`. Drives canonical URLs, OpenGraph, sitemap, and `robots.txt`.
3. **Contact email.** The `CalEmbed` fallback references `hello@delightdigital.online`. Verify that inbox exists (or swap to the real one you monitor).
4. **Real testimonials.** The Proof page ships with scenario-based cases. Add real testimonials to `src/content/proof.ts` once creators agree to be named.

## Editing copy

Most reused copy lives in `src/content/`:

- `faqs.ts` — homepage + `/faq` FAQ rows
- `proof.ts` — scenario cases
- `offer-stack.ts` — partnership stack
- `process.ts` — four-step engagement

Page-specific copy is inline in each page file.

## Design system

- `src/styles/global.css` defines all tokens (colors, fonts, type scale, motion curves) via Tailwind v4 `@theme`.
- `PRODUCT.md` and `DESIGN.md` (at project root) are the brand source of truth used by the `impeccable` skill.
- Components in `src/components/` are intentionally small and reused across pages.

## Visual verification

Take screenshots of any route:

```bash
node scripts/screenshot.mjs http://localhost:4321/ http://localhost:4321/offer
node scripts/crop.mjs   # per-section homepage screenshots
```

Output lands in `screenshots/` (gitignored if you want — currently checked in).
