# KartSetu — Design System (impeccable init, 2026-06-15)

Theme: **#1 Midnight Commerce** (see ../11-ECOMMERCE-THEMES.md). Tokens live in `src/index.css` `:root`.

## Colour roles
- Canvas `#F4F7FB`, surface `#FFFFFF`, surface-2 `#EEF1F4`
- Ink `#0B1F3A`, ink-2 `#3D4E68`, ink-3 `#5B657A` (all ≥4.5:1 on their surfaces)
- Action `--brand #0E7C66` (white text ≈5:1), hover `#0A5C4C`; accent `--amber #F5A524` = fill/icon only, ink text on it
- Sidebar ink-navy `#0B1F3A` (always dark, both themes); semantic success/warning/danger/info/sky/violet tokenised light+dark (dark bgs are deep tints, fg lightened ≥7:1)
- Data: teal sequential ramp, amber = peak/highlight only, never colour-alone (icon+word always)

## Type & voice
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
