# AGENTS.md — KartSetu (frontend-only demo)

## Design System
See @DESIGN.md (tokens are the single source of truth — Midnight Commerce theme).
Loaded skills: impeccable, ui-ux-pro-max, frontend-design, make-interfaces-feel-better, ponytail (full).
Before any UI edit: read DESIGN.md + the relevant impeccable playbook (`reference/craft-floor.md` minimum).

## Build commands
- Dev: `npm run dev` (http://127.0.0.1:5173)
- Build: `npm run build` (tsc + vite — must stay green)
- Preview: `npm run preview` (http://127.0.0.1:4173)

## Frontend rules
- Always use DESIGN.md tokens (Manrope, Midnight Commerce colours, spacing/motion scales).
  Never scatter raw hex in components — semantic tokens only (`var(--brand)`, `var(--ink)`, …).
- Before saying "done", use Playwright to:
  1. Navigate to the changed surface (1440px desktop, 390px mobile, dark where relevant)
  2. Screenshot it; compare against the closest file in `/references/` (stripe/linear/notion density) and DESIGN.md
  3. List every visual difference (Element | Expected | Actual | Fix table)
  4. Fix them, re-screenshot, repeat until ≤ 2 differences remain
- Run the impeccable detector on changed files; result must be `[]`:
  `~/.config/opencode/skills/impeccable/scripts/impeccable.cmd detect --json <changed files>`
- Every button must visibly work (toast/modal/navigation). No dead controls, no placeholder text_paragraphs.
- All flows must keep working: login (demo number → OTP 123456) → dashboard, order drawer → ship/invoice,
  finance downloads, RTO restock, ⌘K palette, notifications, AI drawer. Numbers must reconcile.

## Do NOT use (banned patterns)
- Purple/blue gradients, gradient text, glassmorphism chrome
- Centered hero + 3 equal cards as a template (hero must show the real product)
- Rounded-2xl / identical radius on everything; grey-box stacking (border XOR shadow)
- Inter font (Manrope is self-hosted), emoji as icons, side-tab accent borders
- Infinite decorative animations; `transition: all`; hover-only affordances

## Responsive rules (mobile-first, structure changes per breakpoint)
- ≤640px: hero tables become labelled cards; KPI hero full-width; modals → bottom sheets; drawers full-width
- ≤820px: bottom nav (5) + More sheet; sidebar hidden; 44px touch targets; inputs ≥16px (no iOS zoom)
- 821–1180px: 72px icon rail; tables scroll inside wrapper with sticky first column
- ≥1920px: content max-width holds; type does not balloon
- Overflow must be 0 at 360 / 390 / 768 / 1024 / 1440 / 1920

## References
See `/references/` — category-matched set for an ecommerce-seller × fintech product (3–5 refs, same
category, light/dark + dense/spacious contrast): `shopify.png` (seller vocabulary), `stripe.png`
(fintech density), `mercury.png` (premium minimal banking, spacing), `ramp.png` (hero + product
collage + live counter pattern), `linear.png` (dark dense dashboard contrast). Extraction method:
`references/EXTRACTION-GUIDE.md`. Match layout density and typography hierarchy — never copy
branding, logos, copy, or exact layouts.
Design review agent: `.opencode/agents/design-reviewer.md` (invoke for audits).
