import { useState } from 'react';
import {
  AlertTriangle, Boxes, CheckCircle2, CircleDot, Clock, Package, Plus, ShieldCheck, Store,
} from './icons';
import { type Product } from './data';
import { Field, Modal, Pill } from './ui';
import { ProductArt } from './ProductArt';
import { IsoShelf } from './illustrations';
import { CountVal } from './Count';
import { SegBar } from './SegBar';
import { StatArt } from './StatArt';
import { TableShell } from './Table';
import { PageHead, type Ctx } from './pages2';
import './InventoryPage.css';

export function InventoryPage({ ctx }: { ctx: Ctx }) {
  const [adj, setAdj] = useState<Product | null>(null);
  const [delta, setDelta] = useState('50');
  const [reason, setReason] = useState('Purchase received');
  const [poOpen, setPoOpen] = useState(false);
  const [poSku, setPoSku] = useState(ctx.products[5]?.id ?? ctx.products[0]?.id ?? '');
  const [poQty, setPoQty] = useState('150');
  const [wh, setWh] = useState<Record<string, string>>({});

  const low = ctx.products.filter(p => p.status === 'Active' && p.stock <= p.reorder);
  const value = ctx.products.reduce((s, p) => s + p.stock * p.cost, 0);
  const [invSeg, setInvSeg] = useState('All');
  const healthyCount = ctx.products.filter(p => p.status === 'Active' && p.stock > p.reorder).length;
  const liveCount = ctx.products.filter(p => p.status !== 'Archived').length;
  const invList = ctx.products.filter(p => p.status !== 'Archived' && (invSeg === 'All'
    || (invSeg === 'Healthy' ? p.status === 'Active' && p.stock > p.reorder
      : invSeg === 'Low' ? p.status === 'Active' && p.stock <= p.reorder
      : p.status === 'Draft')));

  const bump = (p: Product, d: number) => {
    ctx.setProducts(ps => ps.map(x => x.id === p.id ? { ...x, stock: Math.max(0, x.stock + d) } : x));
  };
  const setWarehouse = (p: Product, w: string) => {
    setWh(prev => ({ ...prev, [p.id]: w }));
    ctx.toast({ title: 'Warehouse updated', body: `${p.sku} → ${w} (demo).` });
  };

  return (
    <>
      <PageHead title="Inventory" sub="Pune warehouse · available = on-hand − reserved" art={<IsoShelf size={46} />}>
        <button className="btn btn-primary" onClick={() => setPoOpen(true)}><Plus size={16} /> Record purchase</button>
      </PageHead>

      <div className="metric-band" style={{ marginBottom: 24 }}>
        {([
          { l: 'Stock value', art: 'stock' as const, node: <CountVal value={value} format="inr" />, f: 'at cost' },
          { l: 'Reserved for orders', art: 'reserved' as const, node: <CountVal value={ctx.products.reduce((s, p) => s + p.reserved, 0)} />, f: 'ship today' },
          { l: 'Dead stock (90d)', art: 'dead' as const, node: <><CountVal value={2} /> SKUs</>, f: 'no sale in 90 days' },
        ]).map(k => (
          <div className="metric-cell" key={k.l}><div className="k-head"><span className="row" style={{ gap: 7 }}><StatArt kind={k.art} size={28} />{k.l}</span></div><div className="k-val num">{k.node}</div><div className="caption">{k.f}</div></div>
        ))}
      </div>

      {low.length > 0 && <div className="banner"><AlertTriangle size={18} /><span><b>{low.length} SKUs below reorder point</b> — {low.map(p => p.name).join(', ')}. Restock before the weekend sale.</span></div>}

      <SegBar
        noun="SKUs"
        total={liveCount}
        active={invSeg}
        onSelect={setInvSeg}
        segments={[
          { key: 'Healthy', label: 'Healthy', count: healthyCount, bg: 'var(--success-bg)', fg: 'var(--success)' },
          { key: 'Low', label: 'Low', count: low.length, bg: 'var(--warn-bg)', fg: 'var(--warn)' },
          { key: 'Draft', label: 'Draft', count: ctx.products.filter(p => p.status === 'Draft').length, bg: 'var(--surface2)', fg: 'var(--ink2)' },
        ]}
      />

      <TableShell>
        <div className="tbl-wrap">
          <table className="tbl tbl-wide">
            <thead><tr><th><span className="th-lbl"><Package size={14} /> SKU</span></th><th><span className="th-lbl"><Store size={14} /> Warehouse</span></th><th><span className="th-lbl"><Boxes size={14} /> On-hand</span></th><th><span className="th-lbl"><Clock size={14} /> Reserved</span></th><th><span className="th-lbl"><CheckCircle2 size={14} /> Available</span></th><th><span className="th-lbl"><AlertTriangle size={14} /> Reorder</span></th><th><span className="th-lbl"><ShieldCheck size={14} /> Status</span></th><th style={{ position: 'relative' }}><span className="sr-only">Actions</span></th></tr></thead>
            <tbody>
              {invList.map(p => (
                <tr key={p.id}>
                  <td>
                    <div className="row">
                      <ProductArt sku={p.sku} name={p.name} kind={p.art} size={36} />
                      <div><b>{p.sku}</b><div className="caption">{p.name}</div></div>
                    </div>
                  </td>
                  <td>
                    <select
                      className="select wh-select"
                      value={wh[p.id] ?? 'Pune WH'}
                      aria-label={`Warehouse for ${p.name}`}
                      onChange={e => setWarehouse(p, e.target.value)}
                    >
                      <option>Pune WH</option>
                      <option>Indore WH</option>
                    </select>
                  </td>
                  <td>
                    <span className="stepper" role="group" aria-label={`Adjust stock for ${p.name}`}>
                      <button type="button" className="step-btn minus" aria-label={`Decrease ${p.name} stock by 1`} disabled={p.stock <= 0} onClick={() => bump(p, -1)} />
                      <span className="num step-val">{p.stock}</span>
                      <button type="button" className="step-btn plus" aria-label={`Increase ${p.name} stock by 1`} onClick={() => bump(p, 1)} />
                    </span>
                  </td>
                  <td className="num">{p.reserved}</td>
                  <td className="num bold" style={{ color: p.status === 'Active' && p.stock - p.reserved <= p.reorder ? 'var(--warn)' : undefined }}>{Math.max(0, p.stock - p.reserved)}</td>
                  <td className="num">{p.reorder}</td>
                  <td>
                    {p.status === 'Draft'
                      ? <Pill bg="var(--surface2)" fg="var(--ink2)"><CircleDot size={14} /> Draft</Pill>
                      : p.stock <= p.reorder
                        ? <Pill bg="var(--warn-bg)" fg="var(--warn)"><AlertTriangle size={14} /> Low</Pill>
                        : <Pill bg="var(--success-bg)" fg="var(--success)"><CheckCircle2 size={14} /> Healthy</Pill>}
                  </td>
                  <td><button className="btn btn-secondary btn-sm" onClick={() => { setAdj(p); setDelta('50'); }}>Adjust</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </TableShell>

      {adj && (
        <Modal title="Adjust stock" sub={`${adj.name} · ${adj.sku}`} onClose={() => setAdj(null)} footer={<><button className="btn btn-secondary" onClick={() => setAdj(null)}>Cancel</button><button className="btn btn-primary" onClick={() => { ctx.setProducts(ps => ps.map(p => p.id === adj.id ? { ...p, stock: Math.max(0, p.stock + Number(delta)) } : p)); ctx.toast({ title: 'Stock adjusted', body: `${adj.sku} ${Number(delta) >= 0 ? '+' : ''}${delta} · ${reason}` }); setAdj(null); }}>Save adjustment</button></>}>
          <Field label="Change (+ add / − remove)"><input className="input num" type="number" value={delta} onChange={e => setDelta(e.target.value)} autoFocus /></Field>
          <Field label="Reason"><select className="select" value={reason} onChange={e => setReason(e.target.value)}>{['Purchase received', 'Damage / breakage', 'Return QC pass', 'Stock count correction', 'Transfer in'].map(r => <option key={r}>{r}</option>)}</select></Field>
          <div className="caption">New on-hand: <b className="num">{Math.max(0, adj.stock + (Number(delta) || 0))}</b> · every movement is written to the stock ledger.</div>
        </Modal>
      )}

      {poOpen && (
        <Modal title="Record purchase order" sub="Adds received units directly to Pune WH stock" onClose={() => setPoOpen(false)} footer={<><button className="btn btn-secondary" onClick={() => setPoOpen(false)}>Cancel</button><button className="btn btn-primary" onClick={() => { const qty = Math.max(1, Number(poQty) || 0); const prod = ctx.products.find(p => p.id === poSku); ctx.setProducts(ps => ps.map(p => p.id === poSku ? { ...p, stock: p.stock + qty } : p)); ctx.toast({ title: 'Purchase recorded', body: `PO-118 · +${qty} units added to ${prod?.name ?? 'SKU'}.` }); setPoOpen(false); }}>Receive stock</button></>}>
          <Field label="SKU"><select className="select" value={poSku} onChange={e => setPoSku(e.target.value)}>{ctx.products.filter(p => p.status !== 'Archived').map(p => <option key={p.id} value={p.id}>{p.sku} — {p.name} ({p.stock} on-hand)</option>)}</select></Field>
          <Field label="Quantity received"><input className="input num" type="number" min={1} value={poQty} onChange={e => setPoQty(e.target.value)} /></Field>
        </Modal>
      )}
    </>
  );
}
