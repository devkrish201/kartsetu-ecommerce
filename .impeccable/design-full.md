# KartSetu — Design System (impeccable init, 2026-06-15)

Theme: **#1 Midnight Commerce** (see ../11-ECOMMERCE-THEMES.md). Tokens live in `src/index.css` `:root`.

## Colors
- Canvas `#F4F7FB`, surface `#FFFFFF`, surface-2 `#EEF1F4`
- Ink `#0B1F3A`, ink-2 `#3D4E68`, ink-3 `#5B657A` (all ≥4.5:1 on their surfaces)
- Action `--brand #0E7C66` (white text ≈5:1), hover `#0A5C4C`; accent `--amber #F5A524` = fill/icon only, ink text on it
- Sidebar ink-navy `#0B1F3A` (always dark, both themes); semantic success/warning/danger/info/sky/violet tokenised light+dark (dark bgs are deep tints, fg lightened ≥7:1)
- Data: teal sequential ramp, amber = peak/highlight only, never colour-alone (icon+word always)

## Typography
Self-hosted **Manrope** (variable, `public/fonts/`, impeccable font-fetch) for everything:
800 tight for display/KPI numerals, 400–600 body. Tabular numerals on all money/counts.
Devanagari fallback in stack (हिंदी labels). Sentence case, plain verbs, buttons name their action.

## Shape, depth, motion
Radius: cards 16, buttons/inputs 10, pills 99, tiles 8-13 (concentric-ish). Borders do separation;
shadows only on hover/elevation (card lift). Motion tokens: press 120ms, hover 160ms,
enter 240ms, exit 180ms, expo-out easing; count-ups 700ms; chart draw 900ms;
`prefers-reduced-motion` collapses all of it.

## Components (src/ui.tsx, src/charts.tsx)
Buttons (primary/secondary/ghost/danger/WhatsApp), status pills (dot+word), KPI hero (navy) + standard,
RevenueChart (area), RadialProgress (goal), DonutChart (channel mix, hover-pop), Funnel (gloss bars),
Waterfall (finance), ProductArt (gradient SVG, theme-adaptive tint), WhatsAppPreview (realistic phone),
Modal/Drawer with exit animation, GlanceStrip (one-line page summaries), Toasts, ⌘K palette,
Setu Sahayak AI drawer. No side-tab borders, no gradient text, no emoji icons (impeccable detector: clean).

## Banned patterns (AGENTS.md enforcement)
- No purple/blue gradients, no gradient text, no glassmorphism chrome (blur only: modal backdrop, sticky bars)
- No centered hero + 3 equal cards as a template — hero shows the real product mock
- No rounded-2xl / identical radius + grey border + soft shadow on everything (border XOR shadow; tint or hairline instead)
- No "Inter" font (Manrope self-hosted in public/fonts), no stock-photo heroes, no emoji icons
- No infinite decorative animations; no `transition: all`; no side-tab accent borders

## Screenshot-compare loop (before "done")
1. Playwright screenshot at 1440px (and 390px mobile, dark where relevant)
2. Compare to closest `/references/` screen (stripe / linear / notion density) + tokens above
3. Table every difference: Element | Expected | Actual | Fix
4. Fix, re-screenshot, repeat until ≤ 2 differences remain
5. Impeccable detector on changed files must return `[]`

## Motion (extracted from references — see references/animations/)
- Easing: expo-out `cubic-bezier(.2,.8,.25,1)` (ours); Stripe rolls use `cubic-bezier(.78,0,.22,1)`, 1420ms, staggered 470ms steps; Stripe CTA opacity `.24s cubic-bezier(.45,.05,.55,.95)`
- Durations: micro 120–160ms, standard 240ms, page/enter 240ms, data (count-up 700ms, chart draw 900ms, ring sweep 1100ms, donut 900ms) — all ≤1100ms, exit faster than enter
- Stagger: 40–90ms between siblings (cards, funnel rows, orbit trails at 470ms in Stripe)
- Scroll reveals: clip-path inset or 40px rise settle (Linear patterns), triggered at ~80% viewport
- Live counters roll upward only, tabular, ~2s tick (Ramp/Stripe pattern) — landed in hero `.lp-live-stat`
- Reduced motion: spatial/loop animations off, opacity/color feedback stays legible (100–120ms)
- Banned: infinite decorative loops (skeleton shimmer + live dots are functional exceptions), `transition: all`
