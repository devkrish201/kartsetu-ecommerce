import { useState } from 'react';
import {
  Banknote, Calendar, Check, Copy, FileText, IndianRupee, Percent, ShieldCheck, ShoppingBag, Users, Wallet,
} from './icons';
import { downloadCSV, inr, type Order } from './data';
import { Delta, Field, Modal, Pill, StatusPill } from './ui';
import { Sparkline, Waterfall } from './charts';
import { IsoWallet } from './illustrations';
import { CountVal } from './Count';
import { StatArt } from './StatArt';
import { ProductArt } from './ProductArt';
import { TableShell } from './Table';
import { ExportBtn, PageHead, type Ctx } from './pages2';
import './FinancePage.css';

const PAYOUTS = [
  { period: '27 Jan', gross: 512400, fees: 30290, tds: 9640, net: 472470, utr: 'HDFC26012791F', status: 'Released · HDFC••4821' },
  { period: '20 Jan', gross: 468120, fees: 27640, tds: 8810, net: 431670, utr: 'HDFC26012044A', status: 'Released · HDFC••4821' },
  { period: '13 Jan', gross: 389550, fees: 23010, tds: 7330, net: 359210, utr: 'HDFC26011308C', status: 'Released' },
  { period: '6 Jan', gross: 421800, fees: 24920, tds: 7950, net: 388930, utr: 'HDFC26010677K', status: 'Released' },
];

export function FinancePage({ ctx }: { ctx: Ctx }) {
  const [refundFor, setRefundFor] = useState<Order | null>(null);
  const [amt, setAmt] = useState('');
  const totGross = PAYOUTS.reduce((s, p) => s + p.gross, 0);
  const totFees = PAYOUTS.reduce((s, p) => s + p.fees, 0);
  const totTds = PAYOUTS.reduce((s, p) => s + p.tds, 0);
  const totNet = PAYOUTS.reduce((s, p) => s + p.net, 0);
  const refundRows = ctx.orders.filter(o => o.status === 'Refunded' || o.status === 'Returned');
  const refundTotal = refundRows.reduce((s, o) => s + o.total, 0);

  return (
    <>
      <PageHead title="Finance" sub="Payouts · fees · refunds · GST" art={<IsoWallet size={46} />}>
        <ExportBtn name="gst-pack-jan.csv" rows={[['GSTIN', 'Invoice', 'Date', 'Customer', 'Taxable ₹', 'GST 18% ₹', 'Total ₹'], ...ctx.orders.map(o => ['27AAKCK1234F1Z5', 'INV' + o.id.slice(1), o.date, o.customer, Math.round(o.total / 1.18), o.gst, o.total])]} />
        <button className="btn btn-primary" onClick={() => { downloadCSV('gstr1-jan-2026.csv', [['GSTIN', 'Invoice', 'Taxable ₹', 'GST 18% ₹', 'Total ₹'], ...ctx.orders.map(o => ['27AAKCK1234F1Z5', 'INV' + o.id.slice(1), Math.round(o.total / 1.18), o.gst, o.total])]); ctx.toast({ title: 'GST pack downloaded', body: 'GSTR-1 + GSTR-3B summary + 214 invoices (demo CSV).' }); }}><FileText size={16} /> Download GST pack</button>
      </PageHead>

      <div className="fin-hero">
        <div className="fin-hero-main">
          <span className="fin-hero-ic"><Banknote size={20} /></span>
          <div>
            <div className="fin-hero-lbl">Next payout · Tue 27 Jan</div>
            <div className="fin-hero-amt num">₹<CountVal value={472470} format="num" /></div>
            <div className="caption">HDFC ••4821 · releases on schedule</div>
          </div>
        </div>
        <div className="fin-hero-facts">
          <span className="fin-chip"><b className="num">₹<CountVal value={86400} format="num" /></b> COD remittance included</span>
          <span className="fin-chip"><b className="num">₹<CountVal value={totNet} format="num" /></b> paid across 4 Jan cycles</span>
          <span className="fin-chip fin-chip-ok"><Check size={14} /> Reconciled 100%</span>
        </div>
      </div>

      <div className="metric-band-4">
        {[
          { l: 'Gross sales (Jan)', n: 2190400, fmt: 'inr' as const, art: 'revenue' as const, f: 'vs Dec', delta: '12%', spark: [14, 16, 15, 18, 20, 22], good: true },
          { l: 'Refunds & returns', n: 46210, fmt: 'inr' as const, art: 'refunds' as const, f: '2.1% of gross', spark: [3, 2.4, 2.8, 2.1, 2.3, 2.1], good: false },
          { l: 'Marketplace + gateway fees', n: 128540, fmt: 'inr' as const, art: 'fees' as const, f: '5.9% of gross', spark: [5, 5.4, 5.2, 5.7, 5.9, 5.9], good: true },
          { l: 'Reconciliation', n: 99.2, fmt: 'matched' as const, art: 'recon' as const, f: '2 unmapped txns', spark: [97, 98, 98.4, 98.9, 99.1, 99.2], good: true },
        ].map(k => (
          <div className="metric-cell" key={k.l}>
            <div className="k-head"><span className="row" style={{ gap: 7 }}><StatArt kind={k.art} size={28} />{k.l}</span><Sparkline data={k.spark} color={k.good ? 'var(--brand)' : 'var(--danger)'} w={72} h={24} /></div>
            <div className="k-val num" style={{ fontSize: 22 }}><CountVal value={k.n} format={k.fmt} /></div>
            <div className="k-foot">{k.delta ? <Delta value={k.delta} good suffix={k.f} /> : <span className="caption">{k.f}</span>}</div>
          </div>
        ))}
      </div>

      <div className="grid-main">
        <TableShell>
          <div style={{ padding: '18px 20px 10px' }}><h2>Payouts</h2><div className="caption">Gross − fees − TDS = net · click UTR to copy</div></div>
          <div className="tbl-wrap">
            <table className="tbl">
              <thead><tr><th><span className="th-lbl"><Calendar size={14} /> Period</span></th><th><span className="th-lbl"><IndianRupee size={14} /> Gross</span></th><th><span className="th-lbl"><Percent size={14} /> Fees</span></th><th><span className="th-lbl"><FileText size={14} /> TDS</span></th><th><span className="th-lbl"><Wallet size={14} /> Net paid</span></th><th><span className="th-lbl"><ShieldCheck size={14} /> Status &amp; UTR</span></th></tr></thead>
              <tbody>
                {PAYOUTS.map(p => (
                  <tr key={p.period}>
                    <td className="bold"><span className="row" style={{ gap: 7 }}><StatArt kind="revenue" size={24} />{p.period}</span></td>
                    <td className="num">{inr(p.gross)}</td>
                    <td className="num muted">−{inr(p.fees)}</td>
                    <td className="num muted">−{inr(p.tds)}</td>
                    <td className="num bold">{inr(p.net)}</td>
                    <td>
                      <div className="row" style={{ gap: 6, flexWrap: 'wrap' }}>
                        <Pill bg="var(--success-bg)" fg="var(--success)"><Check size={14} /> {p.status}</Pill>
                        <button className="btn btn-ghost btn-sm num" style={{ height: 28, padding: '0 6px', fontSize: 11.5 }} aria-label={`Copy UTR ${p.utr}`} onClick={() => { navigator.clipboard?.writeText(p.utr); ctx.toast({ title: 'UTR copied', body: p.utr }); }}><Copy size={14} /> {p.utr.slice(-5)}</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <td>Jan total (4 cycles)</td>
                  <td className="num">{inr(totGross)}</td>
                  <td className="num muted">−{inr(totFees)}</td>
                  <td className="num muted">−{inr(totTds)}</td>
                  <td className="num">{inr(totNet)}</td>
                  <td className="caption">Reconciled 100%</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </TableShell>

        <section className="region-tint">
          <div className="region-head"><div><h2>January money flow</h2><div className="caption">Gross to net revenue — ties out to ₹18,42,350</div></div></div>
          <Waterfall segs={[
            { label: 'Gross sales', start: 0, end: 100, color: 'linear-gradient(90deg,var(--chart-bar-a),var(--brand))', value: '₹21.90L' },
            { label: 'Refunds', start: 97.9, end: 100, color: 'var(--danger)', value: '−₹46k', hatch: true, chip: <span className="f-chip bad num">2.1%</span> },
            { label: 'Fees', start: 92.0, end: 97.9, color: 'var(--accent)', value: '−₹1.29L', chip: <span className="f-chip num" style={{ background: 'var(--warn-bg)', color: 'var(--warn)' }}>5.9%</span> },
            { label: 'TDS & TCS/GST', start: 84.1, end: 92.0, color: 'var(--ink3)', value: '−₹1.73L', hatch: true, chip: <span className="f-chip num" style={{ background: 'var(--surface)', color: 'var(--ink2)' }}>7.9%</span> },
            { label: 'Net revenue (Jan)', start: 0, end: 84.1, color: 'linear-gradient(90deg,var(--chart-bar-a),var(--success))', value: '₹18.42L' },
          ]} />
          <p className="caption" style={{ marginTop: 14, display: 'flex', alignItems: 'center', gap: 5 }}><ShieldCheck size={14} color="var(--success)" /> GSTR-1 due <b>11 Feb</b> · GSTIN 27AAKCK1234F1Z5 active</p>
        </section>
      </div>

      <TableShell>
        <div className="between" style={{ padding: '18px 20px 10px' }}>
          <div><h2>Refunds</h2><div className="caption">Partial refunds go back to source (UPI/card) or bank</div></div>
          <span className="caption num"><CountVal value={refundRows.length} /> refunds · <CountVal value={refundTotal} format="inr" /></span>
        </div>
        <div className="tbl-wrap">
          <table className="tbl">
            <thead><tr><th><span className="th-lbl"><ShoppingBag size={14} /> Order</span></th><th><span className="th-lbl"><Users size={14} /> Customer</span></th><th><span className="th-lbl"><IndianRupee size={14} /> Amount</span></th><th><span className="th-lbl"><Wallet size={14} /> Method</span></th><th><span className="th-lbl"><ShieldCheck size={14} /> Status</span></th><th style={{ position: 'relative' }}><span className="sr-only">Actions</span></th></tr></thead>
            <tbody>
              {refundRows.map(o => (
                <tr key={o.id}>
                  <td><span className="row" style={{ gap: 8 }}><ProductArt sku={o.items[0].sku} name={o.items[0].name} size={32} /><b>{o.id}</b></span></td>
                  <td>{o.customer}</td>
                  <td className="num">{inr(o.total)}</td>
                  <td>{o.payment === 'COD' ? 'Bank transfer' : 'Source · ' + o.payment}</td>
                  <td><StatusPill status={o.status} /></td>
                  <td>{o.status === 'Returned' && <button className="btn btn-secondary btn-sm" onClick={() => { setRefundFor(o); setAmt(String(o.total)); }}>Refund</button>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </TableShell>

      {refundFor && (
        <Modal title="Partial refund" sub={`${refundFor.id} · ${refundFor.customer} · paid ${inr(refundFor.total)}`} onClose={() => setRefundFor(null)} footer={<><button className="btn btn-secondary" onClick={() => setRefundFor(null)}>Cancel</button><button className="btn btn-primary" disabled={!Number(amt) || Number(amt) <= 0 || Number(amt) > refundFor.total} onClick={() => { ctx.setOrders(os => os.map(o => o.id === refundFor.id ? { ...o, status: 'Refunded', timeline: [...o.timeline, { label: `Refund of ${inr(Number(amt))} initiated`, time: 'Just now' }] } : o)); ctx.toast({ title: `Refund of ${inr(Number(amt))} initiated`, body: 'Credit note generated · arrives in 3–5 days (demo).' }); setRefundFor(null); }}>Confirm refund</button></>}>
          <Field label="Refund amount (₹)" error={Number(amt) > refundFor.total ? 'Cannot exceed amount paid.' : Number(amt) <= 0 ? 'Enter an amount above ₹0.' : undefined}><input className="input num" type="number" value={amt} onChange={e => setAmt(e.target.value)} autoFocus aria-invalid={Number(amt) > refundFor.total || Number(amt) <= 0} /></Field>
          <Field label="Reason"><select className="select"><option>Quality issue</option><option>Damaged in transit</option><option>Wrong item sent</option><option>Goodwill</option></select></Field>
        </Modal>
      )}
    </>
  );
}
