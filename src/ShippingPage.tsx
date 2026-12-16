import { useState } from 'react';
import { AlertTriangle, CheckCircle2, Clock, MapPin, Package, Plus, ShoppingBag, Truck, Users, X, Zap } from './icons';
import { type Order } from './data';
import { EmptyState, Field, LiveTrack, Modal } from './ui';
import { ProductArt } from './ProductArt';
import { IsoTruckRoute } from './illustrations';
import { CountVal } from './Count';
import { StatArt } from './StatArt';
import { TableShell } from './Table';
import { PageHead, type Ctx } from './pages2';

/* ---------------- Shipping ---------------- */
export function ShippingPage({ ctx }: { ctx: Ctx }) {
  const [carriers, setCarriers] = useState([
    { name: 'Delhivery', icon: Truck, bg: 'var(--info-bg)', fg: 'var(--info)', on: true, detail: '19,200 pincodes · 3.1d avg · RTO 6.2%' },
    { name: 'BlueDart', icon: Zap, bg: 'var(--brand-bg)', fg: 'var(--brand-d)', on: true, detail: '18,400 pincodes · 2.6d avg · RTO 4.8%' },
    { name: 'XpressBees', icon: Package, bg: 'var(--warn-bg)', fg: 'var(--warn)', on: false, detail: '16,900 pincodes · 3.4d avg · RTO 7.1%' },
  ]);
  const [zones, setZones] = useState([
    ['West (MH, GJ)', '₹39', '₹69', '₹799'],
    ['North (DL, UP, RJ)', '₹49', '₹79', '₹999'],
    ['South', '₹59', '₹89', '₹999'],
    ['East & NE', '₹79', '₹109', '₹1,499'],
    ['Remote pincodes', '+₹40', '+₹40', '—'],
  ]);
  const [zoneOpen, setZoneOpen] = useState(false);
  const [zForm, setZForm] = useState({ name: '', prepaid: '49', cod: '79', free: '999' });
  const rtoOrders = ctx.orders.filter(o => o.status === 'Returned');
  const [trackId, setTrackId] = useState('');
  const trackable = ctx.orders.filter(o => o.status === 'Shipped' || o.status === 'Returned');
  const tracked = trackable.find(o => o.id === trackId) ?? trackable[0];
  const restock = (o: Order) => {
    ctx.setProducts(ps => ps.map(p => p.sku === o.items[0].sku ? { ...p, stock: p.stock + o.items[0].qty } : p));
    const nextStatus = o.payment === 'COD' ? 'Cancelled' : 'Refunded';
    ctx.setOrders(os => os.map(x => x.id === o.id ? { ...x, status: nextStatus, timeline: [...x.timeline, { label: `RTO QC passed · Restocked ×${o.items[0].qty} to Pune WH`, time: 'Just now' }] } : x));
    ctx.toast({ title: 'Restocked to Pune WH', body: `${o.items[0].name} +${o.items[0].qty} back in inventory · order marked ${nextStatus}.` });
  };
  const setRate = (zi: number, ci: number, raw: string) => {
    const d = raw.replace(/\D/g, '');
    setZones(zs => zs.map((r, ri) => ri === zi ? r.map((c, i) => {
      if (i !== ci) return c;
      if (!d) return '—';
      return `${c.startsWith('+') ? '+' : ''}₹${Number(d).toLocaleString('en-IN')}`;
    }) : r));
  };

  return (
    <>
      <PageHead title="Shipping" sub="Carriers, zones, rates & RTO handling" art={<IsoTruckRoute size={46} />}>
        <button className="btn btn-primary" onClick={() => setZoneOpen(true)}><Plus size={16} /> Add zone</button>
      </PageHead>

      <div className="metric-band" style={{ marginBottom: 24 }}>
        <div className="metric-cell"><div className="k-head"><span className="row" style={{ gap: 7 }}><StatArt kind="carriers" size={28} />Active carriers</span></div><div className="k-val num" style={{ fontSize: 22 }}><CountVal value={carriers.filter(c => c.on).length} /> / {carriers.length}</div><div className="caption">auto AWB selection on</div></div>
        <div className="metric-cell"><div className="k-head"><span className="row" style={{ gap: 7 }}><StatArt kind="pincodes" size={28} />Serviceable pincodes</span></div><div className="k-val num" style={{ fontSize: 22 }}><CountVal value={19200} suffix="+" /></div><div className="caption">Delhivery + Blue Dart</div></div>
        <div className="metric-cell"><div className="k-head"><span className="row" style={{ gap: 7 }}><StatArt kind="rto" size={28} />RTO queue</span></div><div className="k-val num" style={{ fontSize: 22, color: rtoOrders.length > 0 ? 'var(--warn)' : undefined }}><CountVal value={rtoOrders.length} /></div><div className="caption">QC at Pune WH</div></div>
      </div>

      <section className="region" style={{ marginBottom: 22 }}>
        <div className="region-head">
          <div>
            <div className="row" style={{ gap: 8 }}><Truck size={18} /><h2>Live tracking</h2></div>
            <div className="caption">Warehouse → hub → city → doorstep</div>
          </div>
          {trackable.length > 1 && (
            <div className="row" style={{ flexWrap: 'wrap', gap: 6 }}>
              {trackable.map(o => (
                <button key={o.id} className={`chip ${tracked?.id === o.id ? 'active' : ''}`} aria-pressed={tracked?.id === o.id} onClick={() => setTrackId(o.id)}>{o.id} · {o.city}</button>
              ))}
            </div>
          )}
        </div>
        {tracked
          ? <LiveTrack order={tracked}
              onDelivered={() => { ctx.setOrders(os => os.map(x => x.id === tracked.id ? { ...x, status: 'Delivered', timeline: [...x.timeline, { label: 'Delivered · Signed by customer', time: 'Just now' }] } : x)); ctx.toast({ title: `Order ${tracked.id} delivered`, body: `${tracked.customer} · ${tracked.city} — signed (demo).` }); }}
              onRestock={() => restock(tracked)} />
          : <EmptyState kind="rto" title="Nothing in transit" body="Shipped and returned orders will appear here with live tracking." />}
      </section>

      <div className="grid-equal">
        <section className="region" style={{ marginBottom: 0 }}>
          <div className="region-head"><div><h2>Carriers</h2><div className="caption">Toggle couriers for automatic AWB selection</div></div></div>
          {carriers.map((c, i) => {
            const Icon = c.icon;
            return (
              <div className="alert-row" key={c.name}>
                <span className="alert-ic" style={{ background: c.bg, color: c.fg }}><Icon size={18} /></span>
                <div style={{ flex: 1, minWidth: 0 }}><b>{c.name}</b><div className="caption">{c.detail}</div></div>
                <button className={`switch ${c.on ? 'on' : ''}`} role="switch" aria-checked={c.on} aria-label={`Toggle ${c.name}`} onClick={() => { setCarriers(cs => cs.map((x, j) => j === i ? { ...x, on: !x.on } : x)); ctx.toast({ title: `${c.name} ${c.on ? 'disabled' : 'enabled'}` }); }} />
              </div>
            );
          })}
        </section>

        <TableShell>
          <div style={{ padding: '18px 20px 10px' }}><h2>Rates by zone</h2><div className="caption">Weight slabs 0.5kg · 1kg · 2kg+</div></div>
          <div className="tbl-wrap">
            <table className="tbl">
              <thead><tr><th><span className="th-lbl"><MapPin size={14} /> Zone</span></th><th><span className="th-lbl"><CheckCircle2 size={14} /> Prepaid</span></th><th><span className="th-lbl"><Clock size={14} /> COD</span></th><th><span className="th-lbl"><Truck size={14} /> Free above</span></th></tr></thead>
              <tbody>{zones.map((r, zi) => {
                const tile = [['var(--info-bg)', 'var(--info)'], ['var(--success-bg)', 'var(--success)'], ['var(--warn-bg)', 'var(--warn)'], ['var(--violet-bg)', 'var(--violet)'], ['var(--danger-bg)', 'var(--danger)']][zi] ?? ['var(--surface2)', 'var(--ink2)'];
                const codDiff = (parseInt(r[2].replace(/\D/g, ''), 10) || 0) - (parseInt(r[1].replace(/\D/g, ''), 10) || 0);
                return (
                <tr key={r[0]} className="ship-rate-row">
                  <td><span className="row" style={{ gap: 9 }}><span className="ship-zone-tile" aria-hidden="true" style={{ background: tile[0], color: tile[1] }}><MapPin size={15} /></span><b>{r[0]}</b></span></td>
                  {r.slice(1).map((c, i) => (
                    <td key={i} className="num">
                      <span className="rate-edit"><span aria-hidden="true">{c.startsWith('+') ? '+₹' : '₹'}</span><input aria-label={`${r[0]} ${['prepaid', 'cash on delivery', 'free shipping above'][i]} rate`} value={c.replace(/[^\d]/g, '')} placeholder="—" inputMode="numeric" onChange={e => setRate(zi, i + 1, e.target.value)} onBlur={() => ctx.toast({ title: 'Rate updated', body: `${r[0]} · ${['prepaid', 'COD', 'free above'][i]} → ${zones[zi][i + 1]}` })} /></span>
                      {i === 1 && codDiff > 0 && <span className="caption ship-cod-diff">+₹{codDiff} vs prepaid</span>}
                      {i === 2 && c.trim() !== '' && c.trim() !== '—' && <span className="caption ship-cod-diff">free ship</span>}
                    </td>
                  ))}
                </tr>
                );
              })}</tbody>
            </table>
          </div>
        </TableShell>
      </div>

      <TableShell>
        <div style={{ padding: '18px 20px 10px' }}><h2 className="row" style={{ gap: 8 }}><Truck size={18} /> RTO queue</h2><div className="caption">Inspect → restock updates inventory immediately</div></div>
        <div className="tbl-wrap">
          <table className="tbl">
            <thead><tr><th><span className="th-lbl"><ShoppingBag size={14} /> Order</span></th><th><span className="th-lbl"><Users size={14} /> Customer</span></th><th><span className="th-lbl"><Package size={14} /> Item</span></th><th><span className="th-lbl"><AlertTriangle size={14} /> Reason</span></th><th><span className="th-lbl"><Zap size={14} /> Action</span></th></tr></thead>
            <tbody>
              {rtoOrders.map(o => (
                <tr key={o.id}>
                  <td className="bold">{o.id}</td>
                  <td>{o.customer} · {o.city}</td>
                  <td className="small">{o.items[0] ? <span className="row" style={{ gap: 8 }}><ProductArt sku={o.items[0].sku} name={o.items[0].name} size={32} /><span>{o.items[0].name} ×{o.items[0].qty}</span></span> : '—'}</td>
                  <td>Refused at door</td>
                  <td>
                    <div className="row" style={{ flexWrap: 'wrap' }}>
                      <button className="btn btn-secondary btn-sm" onClick={() => restock(o)}><Package size={14} /> QC pass · Restock</button>
                      <button className="btn btn-ghost btn-sm" onClick={() => {
                        ctx.setOrders(os => os.map(x => x.id === o.id ? { ...x, status: 'Cancelled', timeline: [...x.timeline, { label: 'RTO written off as damaged', time: 'Just now' }] } : x));
                        ctx.toast({ title: 'Written off', body: `${o.id} moved to damage ledger & cleared from queue.` });
                      }}><X size={14} /> Write off</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {rtoOrders.length === 0 && <EmptyState kind="rto" title="RTO queue clear" body="Returned orders waiting for QC inspection will appear here." />}
      </TableShell>

      {zoneOpen && (
        <Modal title="Add shipping zone" onClose={() => setZoneOpen(false)} footer={<><button className="btn btn-secondary" onClick={() => setZoneOpen(false)}>Cancel</button><button className="btn btn-primary" onClick={() => { if (!zForm.name.trim()) { ctx.toast({ title: 'Enter a zone name', kind: 'error' }); return; } setZones(zs => [...zs, [zForm.name.trim(), `₹${zForm.prepaid}`, `₹${zForm.cod}`, `₹${zForm.free}`]]); ctx.toast({ title: 'Zone added', body: zForm.name.trim() }); setZoneOpen(false); setZForm({ name: '', prepaid: '49', cod: '79', free: '999' }); }}>Save zone</button></>}>
          <Field label="Zone name"><input className="input" value={zForm.name} onChange={e => setZForm({ ...zForm, name: e.target.value })} placeholder="e.g. Central (MP, CG)" autoFocus /></Field>
          <div className="grid-equal" style={{ margin: 0 }}>
            <Field label="Prepaid (₹)"><input className="input num" type="number" value={zForm.prepaid} onChange={e => setZForm({ ...zForm, prepaid: e.target.value })} /></Field>
            <Field label="COD (₹)"><input className="input num" type="number" value={zForm.cod} onChange={e => setZForm({ ...zForm, cod: e.target.value })} /></Field>
          </div>
          <Field label="Free shipping above (₹)"><input className="input num" type="number" value={zForm.free} onChange={e => setZForm({ ...zForm, free: e.target.value })} /></Field>
        </Modal>
      )}
    </>
  );
}

