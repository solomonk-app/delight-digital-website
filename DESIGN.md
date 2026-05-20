# DESIGN.md — Delight Digital

This file is the seed. Specifics (final font pair, color tokens, motion register) get locked during `impeccable shape` and committed back here.

## Register

**Brand.** This is a marketing surface where design IS the product. Apply [reference/brand.md](.agents/skills/impeccable/reference/brand.md) laws.

## Physical scene sentence

A creator with an existing audience, 32 to 45, looking at this on a 16-inch laptop in the late morning, deciding whether the team behind it understands their business well enough to trust them with audience monetisation. Mood: open but skeptical.

This scene forces a **light** primary theme, not dark. Dark would read "AI tool for engineers". Light reads "considered, calm, premium service business" — which is what the voice is.

## Color strategy

**Restrained** — tinted neutrals carrying 90%+ of the surface, one accent under 10% used for primary CTA, key emphasis, and the operator-layer node in the mechanism diagram.

Lock during shape:
- Neutral base hue (warm stone vs. cool slate vs. paper warm-white)
- Accent hue (the one decision that signals the brand)
- Both expressed in OKLCH per impeccable. No `#000` or `#fff`. All neutrals carry a 0.005–0.01 chroma tint toward the brand hue.

## Type

Distinctive pair, neither in the banned-by-impeccable list (no Inter, Roboto, Arial, system sans).

Working direction (final pick locked during shape):
- **Display + body lead:** a characterful serif with a real personality (Tiempos Headline, Fraunces with curated axes, GT Sectra, or Söhne if going grotesk-first)
- **Support / UI:** a quiet contemporary grotesk (Söhne, GT America Mono for accents, Geist if neutral)

Hierarchy through scale + weight contrast ≥ 1.25 ratio. Avoid flat type scales.

Body line length cap: 65–75ch.

## Layout

- Don't wrap everything in a container. Most blocks shouldn't have one.
- Vary spacing for rhythm. Same vertical padding on every section is monotony.
- Asymmetry is welcome where it helps (e.g., the mechanism diagram offset against the headline).
- No identical card grids. Belief pillars and offer stack are NOT four-up icon-card lockups — find the right shape for each.
- Cards are the lazy answer. Only use them where they're truly the best affordance.

## Motion

- Quiet by default. Reveal-on-scroll for major section heads, no parallax, no scroll-jacking.
- Exponential ease-out curves (`cubic-bezier(0.16, 1, 0.3, 1)` or `ease-out-quart`). No bounce, no elastic.
- Don't animate layout properties. Use `transform` and `opacity`.
- Respect `prefers-reduced-motion`.

## Components (to build as we go)

| Component | Where it lives | Notes |
|---|---|---|
| `Nav` | `src/components/Nav.astro` | How It Works · Who It's For · FAQ · Apply + top-right Book a Fit Call |
| `Footer` | `src/components/Footer.astro` | Short. Repeats CTA once. No social-link soup. |
| `CtaButton` | `src/components/CtaButton.astro` | Primary (accent fill) + Secondary (outline / quiet) variants |
| `SectionHeading` | `src/components/SectionHeading.astro` | Eyebrow + display heading + optional subhead |
| `MechanismDiagram` | `src/components/MechanismDiagram.astro` | Hand-authored SVG: You → AI → Operator → Outcome. Four nodes, accent on the Operator node. |
| `BeliefBlock` | `src/components/BeliefBlock.astro` | Numbered. Headline + body. Not a card. |
| `ProcessStep` | `src/components/ProcessStep.astro` | Numbered timeline row |
| `OfferStackItem` | `src/components/OfferStackItem.astro` | Heading + paragraph in a stack, separators between items |
| `FitColumn` | `src/components/FitColumn.astro` | Good fit vs. not a fit. Two columns. |
| `FaqItem` | `src/components/FaqItem.astro` | Native `<details>`/`<summary>`, no JS |
| `StickyCtaBar` | `src/components/StickyCtaBar.astro` | Appears after section 4, hides on `/apply` |
| `CalEmbed` | `src/components/CalEmbed.astro` | Cal.com inline embed wrapper |

## Content sources

| File | Used by |
|---|---|
| `src/content/faqs.json` | `/` (compact subset) and `/faq` (full set) |
| `src/content/proof.json` | `/` (3 scenarios) and `/proof` (full set + future testimonials) |
| `src/content/offer-stack.json` | `/` (compact) and `/offer` (full breakdown) |
| `src/content/process.json` | `/` and `/how-it-works` |

## Absolute bans (project-local)

In addition to impeccable's global bans:

- No "AI" word as visual decoration (no glowing label, no badge, no chip). Mention it in copy where it earns being there.
- No fake stats ("X% of ideas filtered", "X-day average") unless the user gives real numbers. Briefs flag this explicitly.
- No "Trusted by" logo strip. We do not have logos, and faking it would betray the operator voice.
- No emoji icons. If we need icons, Lucide via inline SVG.
- No purple gradient on white. No neon. No dark mode as default.

## AI-slop check (project-specific)

First-order trap: AI productivity tool → dark, neon green, monospace. **Avoid.**
Second-order trap: "AI tool that's not SaaS-cream → editorial-typographic black on warm paper". **This is the one we'll naturally drift toward.** Lock the visual direction during `shape` with awareness that the editorial-typographic family is the saturated escape route, and add at least one distinctive move that breaks the reflex (a signature shape, an unexpected color move, an unusual layout choice).
