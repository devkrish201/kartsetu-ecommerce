# KartSetu — Product (impeccable init, 2026-06-15)

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Indian D2C / marketplace sellers (own store + Amazon/Flipkart/Meesho) doing ₹5L–₹50L/month.
Primary user: founder-operator checking numbers at 9 AM and shipping the 4 PM courier pickup.
Secondary: staff (warehouse/support) on mobile.

## Product Purpose
One calm screen for the seller's day: orders (COD confirm → pack → ship → RTO), GST invoices
and month-end GSTR pack, UPI payouts reconciled to the rupee, inventory that alerts before
stockouts, WhatsApp campaigns to opted-in lists, and analytics that explain dips.
Success = seller answers "what needs me?" in one glance and ships today's orders before pickup.

## Positioning
Own store + Amazon, Flipkart and Meesho run from one calm screen, with every rupee reconciled
across orders, GST and payouts — COD/RTO, GST and WhatsApp consent treated as first-class flows,
not afterthoughts.

## Operating Context
Founder-operator checks numbers at 9 AM and ships the 4 PM courier pickup; warehouse/support
staff work from mobile. Daily ritual: confirm COD orders → pack → ship → work the RTO queue;
month-end: one-click GSTR pack and payout reconciliation.

## Capabilities and Constraints
- Orders (COD confirm → pack → ship → RTO), GST invoices + month-end GSTR-1 pack, UPI payouts
  reconciled to the rupee, inventory alerts before stockouts, WhatsApp campaigns to opted-in
  lists, analytics that explain dips.
- Demo = frontend only, mock data, no backend, no real provider calls. All buttons work within the demo.

## Evidence on Hand
- Seed data (`src/data.ts`) ties out across Dashboard / Orders / Finance / Analytics.
- Category-matched reference screens in `references/` (shopify, stripe, mercury, ramp, linear)
  with `references/EXTRACTION-GUIDE.md`; before/after screenshots in `../qa/`.
- Absences not to fabricate: no real customers, testimonials or benchmarks — landing stories are
  labelled demo content.

## Product Principles
- Money is ₹ en-IN (lakh/crore grouping), never bare decimals; every KPI states its definition + comparison period.
- COD/RTO are first-class (confirmation flow, QC→restock), GST is one-click, WhatsApp consent is gated.
- Numbers reconcile everywhere (KPIs = orders − refunds; payouts = gross − fees − TDS).
- One-glance calm: the seller answers "what needs me?" immediately, without hunting.

## Accessibility & Inclusion
WCAG AA contrast targets (≥4.5:1 text, ≥3:1 UI/large), full keyboard paths, and
`prefers-reduced-motion` support — see DESIGN.md.

## Modes (legacy, preserved)
- Landing = Persuade. Dashboard = Operate (scanability, density, keyboard paths).
- Success = seller answers "what needs me?" in one glance and ships today's orders before pickup.
