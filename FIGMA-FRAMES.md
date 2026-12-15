# KartSetu — Figma Frames & Design Blueprint

> **Design-before-code authority** for `E:\DEMODASHBOARDS\kartsetu-ecommerce` (Midnight Commerce · Alive Premium Directive).  
> Reference spirit: Linear, Vercel, Stripe, Mercury, Ramp — instant 3-second comprehension, anti-box hairline/space architecture, earned navy elevation, physical press feedback, and a bespoke soft-3D isometric SVG illustration system.

---

## Frame 1 — Design Tokens

### 1.1 Colour Roles (Midnight Commerce — Locked, AA Verified)
| Role | Light Token | Dark Token | Min Contrast | Usage Rule |
|---|---|---|---|---|
| Canvas | `--bg: #F4F7FB` | `--bg: #0B1220` | — | Page ground; subtly tinted toward navy |
| Elevated Surface | `--surface: #FFFFFF` | `--surface: #121C2E` | — | Flush tables, modals, drawers, topbar |
| Tinted Inset | `--surface2: #EAF0F7` | `--surface2: #18253C` | — | Borderless inset summary strips, drawer blocks, metric tiles |
| Navy Anchor | `--sidebar: #0B1F3A` | `--sidebar: #091322` | — | Sidebar, Hero Net Revenue card, Goal panel, Floating bulk bar |
| Primary Ink | `--ink: #0B1F3A` | `--ink: #E8EDF5` | 16.5:1 / 14.5:1 | Headings, primary numerals, active labels |
| Secondary Ink | `--ink2: #354761` | `--ink2: #B0BDD1` | 8.4:1 / 8.0:1 | Descriptions, secondary table values (navy-tinted, never grey) |
| Muted Ink | `--ink3: #4C5E78` | `--ink3: #99A9C2` | 5.9:1 / 6.2:1 | Table headers, timestamps, captions |
| Hairline | `--line: #DCE5F0` | `--line: #22304A` | — | Section dividers, table rows, subtle borders |
| Action Emerald | `--brand: #0E7C66` | `--brand: #2DD4BF` | 5.1:1 / 8.9:1 | Primary CTAs, focus rings, active tabs, positive links |
| Marigold Accent | `--amber: #F5A524` | `--amber: #F5A524` | 8.4:1 (`#141C29`) | Rare peak/celebration/goal ring/badge fill ONLY; never small body text on light |
| Success | `--success: #146C34` / `#DCFCE7` | `#86EFAC` / `#052E16` | 5.6:1 / 10.6:1 | Delivered, Paid, Reconciled, On-track |
| Warning | `--warn: #92400E` / `#FEF3C7` | `#FCD34D` / `#451A03` | 6.4:1 / 10.4:1 | COD pending, Low stock, RTO alerts |
| Danger | `--danger: #B91C1C` / `#FEE2E2` | `#FCA5A5` / `#450A0A` | 5.3:1 / 8.5:1 | Cancelled, Refund deduction, Destructive actions |
| Info / Sky | `--info: #0369A1` / `#DBEAFE` | `#93C5FD` / `#172554` | 4.9:1 / 8.2:1 | New order, Shipped, Scheduled |

### 1.2 Typography Scale (≤ 6 Steps, Self-Hosted Manrope + Devanagari Fallback)
| Step | Size / LH | Weight | Tracking | Role |
|---|---|---|---|---|
| Display | `clamp(34px, 5vw, 56px)` / `1.06` | 800 | `-0.03em` | Landing H1, Login brand headline (`text-wrap: balance`) |
| KPI Hero | `30px` (26px mob) / `1.12` | 800 | `-0.025em` | Primary hero metric (`font-variant-numeric: tabular-nums`) |
| Page H1 | `24–26px` (22px mob) / `1.2` | 800 | `-0.02em` | App page titles |
| Section H2 | `16–18px` / `1.3` | 700 | `-0.01em` | Region & panel headings |
| Body | `14px` (16px mob inputs) / `1.5` | 400–600 | `0` (`0.005em` dark) | Controls, table cells, descriptions (`60–72ch` prose max) |
| Caption / Micro | `12px` (11px uppercase th) / `1.4` | 600–700 | `0` / `+0.06em` | Timestamps, table column heads, metric definitions |

### 1.3 Spacing, Concentric Radius & Anti-Box Elevation
- **Spacing Scale:** `4 · 8 · 12 · 16 · 20 · 28 · 36px` — tight inside component clusters (`8–12px`), generous between distinct functional regions (`28–36px`). Never repeat one uniform `16px` gap everywhere.
- **Concentric Radius Math (`outer = inner + pad`):**
  - Modal `20px` outer → `10px` inner fields/inset panels
  - Elevated Navy Anchor / Table Container `16px` outer → `6px` inset → `10px` inner chips/bars
  - Segmented Control `10px` outer → `3px` pad → `7px` active button
  - Pills / Badges `999px`
- **Elevation Hierarchy (Border XOR Shadow — Anti-Box Rule):**
  - **Tier 0 Open Region (`.region`)**: Transparent on canvas, separated by `border-top: 1px solid var(--line)` + `28px` breathing room. Used for Dashboard chart bands, Today activity feed, secondary sections.
  - **Tier 1 Tinted Inset (`.region-tint`)**: `var(--surface2)` background, `0px` border, `0px` shadow, `14px` radius. Used for KPI metric strips, contextual drawer blocks, quick-summary panels.
  - **Tier 2 Flush Surface (`.region-table` / `.surface-panel`)**: `var(--surface)` + `1px solid var(--line)`, **no resting drop-shadow** (border does separation). Used for data tables and focused form panels.
  - **Tier 3 Earned Elevation (`.anchor-navy`, `.modal`, `.drawer`, `.pop`, `.bulk-bar`, `.toast`)**: Deep navy surface or layered shadow (`--shadow-l` / `--shadow-xl`). Rare by design so attention lands immediately.

### 1.4 Motion Tokens
| Token / Effect | Duration | Easing | Reduced-Motion Fallback |
|---|---|---|---|
| `--dur-press` | `120ms` | `cubic-bezier(0.16, 1, 0.3, 1)` | Instant color/border feedback, no translate/scale |
| `--dur-hover` | `150ms` | `cubic-bezier(0.16, 1, 0.3, 1)` | Keep border/bg transition, disable icon translate |
| `--dur-exit` | `180ms` | `cubic-bezier(0.4, 0, 1, 1)` | `100ms` opacity fade only |
| `--dur-enter` | `240ms` | `cubic-bezier(0.16, 1, 0.3, 1)` | `120ms` opacity fade only |
| KPI Count-up | `700ms` | cubic ease-out (`requestAnimationFrame`) | Snap immediately to target value |
| Chart Draw / Donut Grow | `900ms` | expo-out (`cubic-bezier(0.16, 1, 0.3, 1)`) | Instant final stroke (`stroke-dashoffset: 0`) |
| Goal Ring Sweep | `1100ms` | cubic ease-out (`requestAnimationFrame`) | Instant final arc |
| Live Pulse Dot | `2.2s` | ease-in-out (urgent alerts only) | Static solid dot |

---

## Frame 2 — Component Specifications

| Component | Anatomy | States | Sizes & Padding |
|---|---|---|---|
| **Button (`.btn`)** | Optional `16px` Lucide icon + label + optional trailing arrow (shifts `+2px` on hover) | Default / Hover (deepen border or +7% brightness) / Active (`translateY(1px) scale(.98)` 120ms) / Focus (`2px solid var(--brand)` + 2px offset) / Disabled (`opacity .45`) / Loading | Default `40px` (`44px` mob), `0 16px`; Small `36px` (`44px` mob), `0 12px`; Large `48px`, `0 24px` |
| **Input / Select** | Label (`13px/600`) + Control (`40px` / `44px` mob, `16px` font mob) + Hint or Inline Error (`role="alert"`) | Default / Hover / Focus (`border: var(--brand)` + 3px halo) / Invalid (`border: var(--danger)`) / Disabled | `40px` desktop, `44px` mobile, `0 12px` pad, `10px` radius |
| **StatusPill** | `14px` Lucide semantic icon + word (never color alone) | Neutral / Info / Brand / Sky / Success / Warn / Danger | `24px` height, `0 9px` pad, `999px` radius |
| **MetricStrip (Anti-Box KPIs)** | 1 Navy Hero Anchor (`30px` numeral + 3D `IsoCoins` + `Sparkline` + `Delta`) + 3 Open Hairline-Divided Metric Cells (`24px` numeral + `Delta` + basis caption) | Default / Hover (hairline highlight + subtle arrow shift) / Focus / Loading (`SkeletonRows`) | Hero `20px` pad; Support cells `18px 20px` inside 1 unified `.metric-band` strip (replaces 4 detached identical boxes!) |
| **LiveDot (`.live-dot`)** | `8px` solid semantic circle + subtle expanding ring | Active pulsing / Reduced-motion static | `8×8px` core |
| **Table Row** | Checkbox + Primary ID/Meta + Tabular Numbers + StatusPill + Right Chevron | Default / Hover (`var(--surface2)`) / Active (`var(--surface-press)`) / Focus (`inset 2px var(--brand)`) / Selected | `52px` row rhythm desktop; Mobile `.tbl-m` stacked labelled card (`12px 14px`) |
| **Modal / Drawer** | Scrim (`rgba(10,16,28,.48)` + `blur(3px)`) + Sticky Header (title + `40px` close) + Scrollable Body + Sticky Action Footer | Enter `240ms` / Exit `180ms` / Esc + Scrim close / Focus restore | Modal `max-w 520–560px` (`bottom sheet` `<= 640px`); Drawer `520–640px` (`100vw` mob) |
| **Toast (with Undo)** | `20px` status icon + title + body + optional `Undo` / action button + `36px` dismiss | Spring enter `240ms` / Auto-dismiss `4.5s` (`8s` error) / Hover readable | `min(380px, 100vw-28px)`, `bottom: 20px` (`82px` mob) |
| **Popover** | Anchored inside `.anchor` (`.pop.abs` / `.pop.abs-left`) | Open `180ms` / Esc + outside-click close | `14px` radius, `6–8px` pad, `40px` menu rows |

---

## Frame 3 — 3D Isometric SVG Illustration System (`src/illustrations.tsx`)

Unified geometry grammar across all 10 story illustrations (`viewBox="0 0 64 64"`) and 4 empty-state scenes (`viewBox="0 0 180 110"`):
- **Projection:** Soft 30° isometric planes — top face brightest highlight, left face mid-tone, right face shaded tone, `1.5px` keyline stroke (`var(--iso-stroke)`), `strokeLinecap="round"`, `strokeLinejoin="round"`.
- **Theme Adaptation:** Every fill & keyline binds to CSS variables (`--iso-top`, `--iso-left`, `--iso-right`, `--iso-accent`, `--iso-emerald`, `--iso-stroke`), adapting cleanly between Light (`#F4F7FB`) and Dark (`#0B1220`) without neon/pastel glare.
- **Catalogue:**
  1. `IsoCoins` — Stacked ₹ rupee coins with marigold bevel (KPI Hero / Finance)
  2. `IsoDeliveryBox` — Taped shipping parcel + dotted courier route (Orders)
  3. `IsoShelf` — Isometric warehouse rack with stocked cartons (Inventory)
  4. `IsoWallet` — Folded merchant ledger wallet + coin drop (Finance)
  5. `IsoGstSeal` — Tax invoice sheet with emerald verified seal (GST / Landing)
  6. `IsoChatBubbles` — Layered WhatsApp message bubbles with ticks (Marketing / WhatsApp)
  7. `IsoAnalyticsBlocks` — Rising 3D isometric bar pillars + peak cap (Analytics)
  8. `IsoTruckRoute` — Delivery van on curved pin-to-pin route (Shipping)
  9. `IsoStarCluster` — Faceted 3D review stars cluster (Reviews)
  10. `IsoDashboardPlanes` — Layered floating UI planes with emerald/amber accents (Login Brand Panel)
  11. `EmptyScene` — Full isometric empty-state illustrations (`orders`, `products`, `customers`, `rto`, `search`) replacing generic icon-in-circle placeholders.

---

## Frame 4 — Screen Wireframes (All 16 Screens × 1440 / 1024 / 390)

| # | Screen | ONE Hero Element | Desktop `1440` Layout | Tablet `1024` | Mobile `390` |
|---|---|---|---|---|---|
| 1 | **Landing** | Interactive tilted 1:1 `DashboardMock` browser frame | Sticky nav → Centered H1 + dual CTA + Mock w/ floating chips → Asymmetric bento features (Navy anchor + tinted cards w/ 3D SVGs) → Navy stats → 3-step connector → Testimonials → Pricing → 2-col FAQ → Navy CTA → 5-col Footer | Full nav, 2-col bento/footer | Visible `Log in` + CTA nav, flat mock, 1-col stack, fixed sticky bottom CTA |
| 2 | **Login** | Split Navy brand story (`IsoDashboardPlanes`) + `+91`/6-box OTP form | 2-col `1.05fr / 1fr` split | 2-col compact padding | Stacked compact navy header + full-width form |
| 3 | **Dashboard** | **Navy Net Revenue Hero** (`₹18,42,350` + `IsoCoins` + Sparkline) | `248px` sidebar + de-boxed topbar → Hero Navy + 3-cell hairline MetricBand → Tinted Insight Strip (`live-dot`) → Open 2fr Daily Revenue Chart + 1fr Navy Goal Ring & Channel Donut → Flush Recent Orders + Open Hairline Attention & Top Products → Open Today Live Feed | `72px` icon-rail sidebar, 2×2 KPI band, 1-col main | Bottom nav + More sheet, Hero full-width + 2-col KPIs, stacked open sections |
| 4 | **Orders** | **Flush Sortable Orders Table** + Slide-over Ship/Invoice Drawer | PageHead (`IsoDeliveryBox`) + Tinted GlanceStrip → Tabs + Toolbar → Flush Sortable Table → Floating Navy Bulk Bar | Icon-rail + full sortable table | Labelled `.tbl-m` cards (Status & Amount visible, never sideways-hidden) |
| 5 | **Products** | **Flush Sortable SKU Catalogue** w/ 3D `ProductArt` | PageHead + Tinted GlanceStrip → Toolbar → Flush Sortable Table → Quick Edit / Add Modals | Icon-rail + full sortable table | Labelled `.tbl-m` product cards + bottom-sheet modals |
| 6 | **Inventory** | **Low-Stock Reorder Alert** + Pune WH Stock Ledger | PageHead (`IsoShelf`) + MetricBand (4) → Amber Low-Stock Banner → Flush Stock Table + Record PO / Adjust Modals | Icon-rail + 2×2 MetricBand | 2-col KPIs + sticky-first-column scrollable stock ledger |
| 7 | **Customers** | **RFM Segment List** + Customer History Drawer | PageHead + GlanceStrip → RFM Tabs → Search → Flush Table + Right Drawer | Icon-rail + full table | Sticky-first-column scroll + full-width drawer |
| 8 | **Marketing** | **WhatsApp Abandoned-Cart Phone Mock** + Live Campaign Funnel | PageHead (`IsoChatBubbles`) + GlanceStrip → 2fr Flush Coupons Table + 1fr WhatsApp Phone + Live Funnel → Storefront Banner Preview | Icon-rail + stacked 1-col | Stacked phone preview + editable banner |
| 9 | **Finance** | **January Money Flow Waterfall** (`₹21.9L → ₹18.42L` reconciled) | PageHead (`IsoWallet` + `IsoGstSeal`) + Next Payout Banner + 4-cell MetricBand → 2fr Payouts Table (w/ Totals + Copy UTR) + 1fr Waterfall → Flush Refunds Table | Icon-rail + 2×2 KPIs + 1-col stack | Stacked MetricBand + single-line Waterfall + sticky-col Payouts |
| 10 | **Analytics** | **Checkout Conversion Funnel** (bottleneck highlighted) | PageHead (`IsoAnalyticsBlocks`) + GlanceStrip → 2-col Open Funnel + Channel Donut & Top States → Flush Channel Performance Table | Icon-rail + 1-col stack | Stacked Funnel + 2-col Donut legend + sticky-col table |
| 11 | **Reviews** | **4.6 Rating Hero** + Inline AI-Draft Reply Queue | PageHead (`IsoStarCluster`) + 3-cell MetricBand → Hairline-divided Review Feed w/ per-review AI draft & publish | Icon-rail + 3-col strip | Stacked MetricBand + wrapped full-width reply input |
| 12 | **Automations** | **Live Trigger → Action Rules** w/ Instant Test Runner | PageHead + GlanceStrip → Hairline Rule List (Test + Switch) → Flush Recent Runs Table | Icon-rail + full rows | Wrapped rows + 44px switches |
| 13 | **Channels** | **2×2 Marketplace Sync Grid** + Own Storefront Goal | PageHead + GlanceStrip → 2×2 Tinted Marketplace Panels → Own Storefront Progress Bar | Icon-rail + 2-col | 1-col stacked marketplace panels |
| 14 | **Shipping** | **RTO QC Restock Queue** (updates Inventory live) | PageHead (`IsoTruckRoute`) + GlanceStrip → 2-col Carriers + Compact Rates Table → Flush RTO Queue | Icon-rail + 1-col stack | Stacked carriers, full rates table, RTO actions |
| 15 | **Settings** | **GSTIN Live Verifier** + Store/Team/API Controls | PageHead + GlanceStrip → 2-col Store Profile + Stacked Notifications & Team → API Key Panel | Icon-rail + 1-col stack | Full-width form fields (`16px`), 44px switches |
| 16 | **Help** | **3 Quick-Start Guides** + Live Support Tickets | PageHead + GlanceStrip → 3-col Tinted Guide Panels → Hairline Ticket List + New Ticket Modal | Icon-rail + 3-col guides | Stacked 1-col guides + bottom-sheet ticket modal |

---

## Frame 5 — Interaction Prototype Notes

1. **Physical Button & Row Physics:** `150ms` hover deepens border and shifts trailing `ChevronRight`/`ArrowRight` by `+2px`; `120ms` active press applies `translateY(1px) scale(.98)`.
2. **Optimistic Updates with Undo:** Archiving/restoring a product, cancelling an order, or marking all notifications read mutates state immediately and fires a spring toast carrying a live **`Undo`** button that cleanly reverts the state.
3. **Alive Data Transitions:** Switching the topbar date range (`Today`, `7d`, `30d`, `90d`) triggers `700ms` KPI count-ups across Net Revenue, Orders, and AOV alongside a brief non-blocking chart refresh transition.
4. **Live Awareness:** A calm pulsing emerald/amber `.live-dot` marks active alerts (`Needs attention`, `Today so far`, `All systems normal`), pausing cleanly under `prefers-reduced-motion: reduce`.
5. **Overlay & Keyboard Discipline:** Every popover is anchored inside `.anchor`, closes on outside click and `Escape`; every `Modal` and `Drawer` animates in (`240ms`) and out faster (`180ms`), restores previous keyboard focus on unmount, and never swallows background clicks (`palette` wrapper `pointer-events: none`).

---

## Frame 6 — Live Tracking Canvas (Orders Drawer + Shipping, added round 3)

**One hero element:** the route itself — Warehouse → Hub → City → Doorstep as a dashed SVG path
(`viewBox 0 0 560 140`) that fills with the brand colour as the parcel advances.

| Part | Spec |
|---|---|
| Panel | Tinted inset (`--surface2`, `--r-inner`), 14/16px padding; header row: pulsing live dot + "Live tracking" + ETA pill (`aria-live=polite`) + carrier · AWB telemetry |
| Route | 2.5px dashed base (`--line-strong`), 3.5px travelled overlay (brand / success when delivered / violet when returned), dasharray driven by path length × stage fraction |
| Rider marker | 9r brand disc + 12r pulsing ring (`trackPulse` 1.8s — functional live exception, killed under reduced-motion); glides node-to-node 800ms ease-out-cubic via rAF; jumps instantly under `prefers-reduced-motion` |
| Nodes | Completed = filled disc + white check; current = larger filled disc; upcoming = surface disc, `--line-strong` ring. Below: 4-col icon chips (`Package/Truck/MapPin/CheckCircle2`, 30px capsules) with name + state word (Done / Now / Next / Pending / Signed / Returned) |
| ETA pill states | `4 PM pickup · {warehouse}` → `Arriving in 2 days · at hub` → `Arriving in 18 min` → `Delivered · signed` / `RTO received · QC pending` |
| Triggers | `Dispatch rider` (primary, opens ShipModal) → `Simulate transit` (secondary, animates hub→city) → `Mark delivered` (primary, syncs order status) → `QC restock` (primary, returned only; restocks inventory + marks Cancelled/Refunded) |
| Responsive | SVG scales 100% width; node row stays 4-col (labels ellipsise); Shipping adds order chips (`{id} · {city}`) — delivered orders leave the queue and the next in-transit order takes the stage |
| A11y | Route `role=img` with from→to + current-node label; ETA in `aria-live`; all triggers are real `<button>`s (44px touch targets ≤820px via `.btn` rule) |
