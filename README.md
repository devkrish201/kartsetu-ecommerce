# KartSetu — Ecommerce Dashboard Demo (Project 1 of 2)

Fully working **frontend-only** demo (mock data, no backend). Built to
`../01-ECOMMERCE-DASHBOARD-SPEC.md`. Project 2 (PropSetu Real Estate CRM) will be a
separate sibling folder: `../propsetu-realestate/` — built after this one.

## Run

```bash
cd kartsetu-ecommerce
npm install   # already done once; safe to re-run
npm run dev   # http://127.0.0.1:5173
npm run build # production build -> dist/
npm run preview
```

## What's clickable (everything)

- **Landing page** (first screen): hero dashboard mock w/ floating chips, features,
  India strip, ₹ pricing (monthly/annual toggle), FAQ accordion, Book-a-demo modal.
- **Dashboard**: KPI cards, hoverable revenue chart (Republic Day spike annotated),
  goal progress, channel mix, recent orders, needs-attention, top products, today timeline.
- **Orders**: status tabs w/ counts, search, bulk-select bar (confirm/print labels),
  row → drawer (timeline, call/WhatsApp), **Ship** (carrier + AWB label), **Cancel**
  (reason), **Invoice** (real .txt download), WhatsApp template phone preview.
- **+ New order** (topbar / ⌘K): 3-step wizard (customer → items → payment).
- **Products**: search, quick-edit price/stock, add product, archive, bulk sync bar.
- **Inventory**: low-stock alerts, adjust stock modal (updates everywhere).
- **Customers**: RFM segment tabs, 360° drawer (tags, consents, order history).
- **Marketing**: create discount codes (live table), WhatsApp campaign → funnel stats.
- **Finance**: payout reconciliation table, money-flow bars, GST pack CSV download,
  partial-refund modal (updates order status).
- **Analytics / Reviews / Automations / Channels / Shipping / Help / Settings**:
  funnel + channel ROAS · publish replies · rule toggles + test runs · marketplace
  connect/sync · carrier toggles + RTO **QC restock (actually updates stock)** ·
  support tickets · GSTIN verify, notification toggles, team invite, API-key-once modal.
- **Shell**: ⌘K palette (keyboard ↑↓↵), date-range presets (KPIs rescale), store
  switcher, bell panel (mark-all-read, deep links), profile popover (**dark mode**),
  **Setu Sahayak AI drawer** (answers from demo data), toasts on every action,
  collapsible sidebar, mobile bottom nav.

## Stack

Vite 6 + React 18 + TypeScript + Lucide icons. Charts are hand-built SVG
(no chart lib). State = React `useState` + mock seed in `src/data.ts`.
Downloads (CSV/invoice) are real browser downloads of generated files.

## Notes / limits (by design)

- No backend, auth, or real Razorpay/WhatsApp/carrier APIs — all mocked behind buttons.
- Data resets on page reload (in-memory seed).
- Spec file: `../01-ECOMMERCE-DASHBOARD-SPEC.md` · Reference teardown: `../00-REFERENCE-ANALYSIS.md`
