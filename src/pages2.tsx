import { useMemo, useState, type Dispatch, type SetStateAction } from 'react';
import { AlertTriangle, Banknote, Download, Eye, FileText, Image as ImageIcon, MessageCircle, Pencil, Plus, RefreshCw, Search, Sparkles, Star, Trash2, Truck, Upload, X, Zap } from 'lucide-react';
import { downloadCSV, downloadText, inr, seedCoupons, seedCustomers, type Coupon, type Order, type Product } from './data';
import { Avatar, Drawer, EmptyState, Field, GlanceStrip, Modal, Pill, ProductArt, StatusPill, WhatsAppPreview, useToast, type ToastInput } from './ui';
import { DonutChart, Funnel, HBar, Sparkline, Waterfall } from './charts';

export interface Ctx {
  toast: (t: ToastInput) => void;
  navigate: (p: string) => void;
  openOrder: (id: string) => void;
  orders: Order[]; setOrders: Dispatch<SetStateAction<Order[]>>;
  products: Product[]; setProducts: Dispatch<SetStateAction<Product[]>>;
}
const PageHead = ({ title, sub, children }: any) => (
  <div className="page-head"><div><h1 className="h1">{title}</h1><div className="sub">{sub}</div></div><div className="row" style={{ flexWrap: 'wrap' }}>{children}</div></div>
);
export function ExportBtn({ name, rows }: { name: string; rows: any[][] }) {
  const toast = useToast();
  return <button className="btn btn-secondary" onClick={() => { downloadCSV(name, rows); toast({ title: 'Report downloaded', body: `${name} saved to your device.` }); }}><Download size={16} /> Export</button>;
}

/* ---------------- Products ---------------- */
export function ProductsPage({ ctx }: { ctx: Ctx }) {
  const [q, setQ] = useState(''); const [sel, setSel] = useState<string[]>([]);
  const [edit, setEdit] = useState<Product | null>(null); const [addOpen, setAddOpen] = useState(false);
  const [form, setForm] = useState({ name: '', price: '', mrp: '', stock: '50' });
  const list = ctx.products.filter(p => (p.name + p.sku).toLowerCase().includes(q.toLowerCase()));
  const saveQuick = () => { if (!edit) return; ctx.setProducts(ps => ps.map(p => p.id === edit.id ? { ...p, price: edit.price, mrp: Math.max(edit.mrp, edit.price), stock: edit.stock } : p)); ctx.toast({ title: 'Product updated', body: `${edit.name} · ${inr(edit.price)} · ${edit.stock} in stock` }); setEdit(null); };
  const addProduct = () => {
    if (!form.name.trim() || !Number(form.price)) { ctx.toast({ title: 'Add a name & price first', kind: 'error' }); return; }
    const p: Product = { id: 'p' + Date.now(), name: form.name, sku: 'KC-NEW-' + Math.floor(Math.random() * 900 + 100), mrp: Number(form.mrp) || Number(form.price), price: Number(form.price), cost: Math.round(Number(form.price) * 0.4), gst: 18, stock: Number(form.stock) || 0, reserved: 0, reorder: 25, status: 'Active', channels: ['Own'], units: 0, revenue: 0, art: 'bottle' };
    ctx.setProducts(ps => [p, ...ps]); setAddOpen(false); setForm({ name: '', price: '', mrp: '', stock: '50' });
    ctx.toast({ title: 'Product created', body: `${p.name} is live on your store.`, actionLabel: 'View', onAction: () => ctx.navigate('products') });
  };
  return (
    <>
      <PageHead title="Products" sub={`${ctx.products.length} products · prices include GST · margin auto-calculated`}>
        <button className="btn btn-secondary" onClick={() => ctx.toast({ title: 'Import started', body: 'Demo CSV: 62 rows imported, 0 errors. (Mock — no file uploaded)' })}><Upload size={16} /> Import CSV</button>
        <button className="btn btn-primary" onClick={() => setAddOpen(true)}><Plus size={16} /> Add product</button>
      </PageHead>
      <GlanceStrip items={[
        { label: 'Active', value: String(ctx.products.filter(p => p.status === 'Active').length), dot: 'var(--success)' },
        { label: 'Low stock', value: String(ctx.products.filter(p => p.status === 'Active' && p.stock <= p.reorder).length), dot: 'var(--amber)', onClick: () => ctx.navigate('inventory') },
        { label: 'Drafts', value: String(ctx.products.filter(p => p.status === 'Draft').length) },
        { label: 'Total SKUs', value: String(ctx.products.length) },
      ]} />
      <div className="toolbar"><div className="search-wrap"><Search size={16} /><input className="input" placeholder="Search name or SKU…" value={q} onChange={e => setQ(e.target.value)} aria-label="Search products" /></div>
        <span className="caption">{list.length} results</span></div>
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}><div className="tbl-wrap"><table className="tbl">
        <thead><tr><th><input type="checkbox" aria-label="Select all" onChange={e => setSel(e.target.checked ? list.map(p => p.id) : [])} /></th><th>Product</th><th>Price</th><th>Margin</th><th>Stock</th><th>Channels</th><th>Status</th><th></th></tr></thead>
        <tbody>{list.map(p => (
          <tr key={p.id}>
            <td><input type="checkbox" checked={sel.includes(p.id)} onChange={e => setSel(s => e.target.checked ? [...s, p.id] : s.filter(x => x !== p.id))} aria-label={`Select ${p.name}`} /></td>
            <td><div className="row"><ProductArt sku={p.sku} name={p.name} kind={p.art} /><div><div className="bold">{p.name}</div><div className="caption">{p.sku} · GST {p.gst}% · {p.units} sold</div></div></div></td>
            <td className="num"><span className="price">{p.price ? inr(p.price) : '—'}</span>{p.price > 0 && p.mrp > p.price && <><span className="mrp"> {inr(p.mrp)}</span><span className="disc">−{Math.round((1 - p.price / p.mrp) * 100)}%</span></>}</td>
            <td className="num">{p.price ? Math.round((1 - p.cost / p.price) * 100) + '%' : '—'}</td>
            <td className="num"><b style={{ color: p.stock <= p.reorder ? 'var(--warn)' : undefined }}>{p.stock}</b> <span className="caption">/ {p.reorder} reorder</span>{p.stock <= p.reorder && p.status === 'Active' && <Pill bg="var(--warn-bg)" fg="var(--warn)">Low</Pill>}</td>
            <td>{p.channels.join(' · ') || '—'}</td>
            <td><Pill bg={p.status === 'Active' ? 'var(--success-bg)' : p.status === 'Draft' ? 'var(--warn-bg)' : 'var(--surface2)'} fg={p.status === 'Active' ? 'var(--success)' : p.status === 'Draft' ? 'var(--warn)' : 'var(--ink2)'}>{p.status}</Pill></td>
            <td><div className="row" style={{ gap: 2 }}><button className="icon-btn quiet" style={{ width: 32, height: 32 }} aria-label={`Edit ${p.name}`} onClick={() => setEdit({ ...p })}><Pencil size={14} /></button>
              <button className="icon-btn quiet danger" style={{ width: 32, height: 32 }} aria-label={`Archive ${p.name}`} onClick={() => { ctx.setProducts(ps => ps.map(x => x.id === p.id ? { ...x, status: x.status === 'Archived' ? 'Active' : 'Archived' } : x)); ctx.toast({ title: p.status === 'Archived' ? 'Product restored' : 'Product archived', body: p.name }); }}><Trash2 size={14} /></button></div></td>
          </tr>))}
        </tbody></table></div>
        {list.length === 0 && <EmptyState title="No products match" body="Try a different search, or add your first product." action={<button className="btn btn-primary" onClick={() => setAddOpen(true)}><Plus size={16} /> Add product</button>} />}
      </div>
      {sel.length > 0 && <div className="bulk-bar"><span className="bold small">{sel.length} selected</span><button className="btn btn-ghost btn-sm" onClick={() => { ctx.toast({ title: `${sel.length} products updated`, body: 'Prices synced to Amazon & Flipkart.' }); setSel([]); }}>Sync prices</button><button className="btn btn-ghost btn-sm" onClick={() => setSel([])}>Clear</button></div>}
      {edit && (
        <Modal title="Quick edit" sub={edit.name} onClose={() => setEdit(null)} footer={<><button className="btn btn-secondary" onClick={() => setEdit(null)}>Cancel</button><button className="btn btn-primary" onClick={saveQuick}>Save changes</button></>}>
          <Field label="Selling price (₹)"><input className="input num" type="number" value={edit.price} onChange={e => setEdit({ ...edit, price: Number(e.target.value) })} /></Field>
          <Field label="MRP (₹)"><input className="input num" type="number" value={edit.mrp} onChange={e => setEdit({ ...edit, mrp: Number(e.target.value) })} /></Field>
          <Field label="Stock — Pune warehouse" hint={`Reserved ${edit.reserved} · Reorder point ${edit.reorder}`}><input className="input num" type="number" value={edit.stock} onChange={e => setEdit({ ...edit, stock: Number(e.target.value) })} /></Field>
          <div className="caption">HSN & channels sync automatically. Margin: <b className="num">{edit.price ? Math.round((1 - edit.cost / edit.price) * 100) + '%' : '—'}</b></div>
        </Modal>
      )}
      {addOpen && (
        <Modal title="Add product" sub="It goes live on your store instantly. Edit details later." onClose={() => setAddOpen(false)} footer={<><button className="btn btn-secondary" onClick={() => setAddOpen(false)}>Cancel</button><button className="btn btn-primary" onClick={addProduct}>Save & publish</button></>}>
          <Field label="Product name"><input className="input" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="e.g. Kesar Hair Oil 200ml" autoFocus /></Field>
          <div className="grid-equal" style={{ margin: 0 }}>
            <Field label="Selling price (₹)"><input className="input num" type="number" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} placeholder="649" /></Field>
            <Field label="MRP (₹)"><input className="input num" type="number" value={form.mrp} onChange={e => setForm({ ...form, mrp: e.target.value })} placeholder="799" /></Field>
          </div>
          <Field label="Opening stock" hint="SKU auto-generated · GST 18% default"><input className="input num" type="number" value={form.stock} onChange={e => setForm({ ...form, stock: e.target.value })} /></Field>
          <button className="btn btn-ghost btn-sm" onClick={() => ctx.toast({ title: 'AI draft ready', body: '“Gentle Ayurvedic care with kesar & bhringraj — visible shine in 4 weeks.” Copied to clipboard (demo).' })}><Sparkles size={14} /> Draft description with AI</button>
        </Modal>
      )}
    </>
  );
}

/* ---------------- Inventory ---------------- */
export function InventoryPage({ ctx }: { ctx: Ctx }) {
  const [adj, setAdj] = useState<Product | null>(null); const [delta, setDelta] = useState('50'); const [reason, setReason] = useState('Purchase received');
  const low = ctx.products.filter(p => p.status === 'Active' && p.stock <= p.reorder);
  const value = ctx.products.reduce((s, p) => s + p.stock * p.cost, 0);
  return (
    <>
      <PageHead title="Inventory" sub="Pune warehouse · available = on-hand − reserved">
        <button className="btn btn-primary" onClick={() => ctx.toast({ title: 'Purchase recorded (demo)', body: 'PO #PO-118 · 200 units expected in 3 days. Stock ledger updated.' })}><Plus size={16} /> Record purchase</button>
      </PageHead>
      <div className="grid-kpi">
        {[['Stock value', inr(value), 'at cost'], ['Low stock SKUs', String(low.length), 'below reorder point'], ['Reserved for orders', String(ctx.products.reduce((s, p) => s + p.reserved, 0)), 'ship today'], ['Dead stock (90d)', '2 SKUs', 'no sale in 90 days']].map(([l, v, f]) => (
          <div className="card kpi" key={l}><div className="k-head">{l}</div><div className="k-val num">{v}</div><div className="caption">{f}</div></div>
        ))}
      </div>
      {low.length > 0 && <div className="banner"><AlertTriangle size={18} /><span><b>{low.length} SKUs below reorder point</b> — {low.map(p => p.name).join(', ')}. Restock before the weekend sale.</span></div>}
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}><div className="tbl-wrap"><table className="tbl">
        <thead><tr><th>SKU</th><th>Warehouse</th><th>On-hand</th><th>Reserved</th><th>Available</th><th>Reorder</th><th>Status</th><th></th></tr></thead>
        <tbody>{ctx.products.filter(p => p.status !== 'Archived').map(p => (
          <tr key={p.id}><td><b>{p.sku}</b><div className="caption">{p.name}</div></td><td>Pune WH</td><td className="num">{p.stock}</td><td className="num">{p.reserved}</td>
            <td className="num bold" style={{ color: p.stock - p.reserved <= p.reorder ? 'var(--warn)' : undefined }}>{Math.max(0, p.stock - p.reserved)}</td><td className="num">{p.reorder}</td>
            <td>{p.stock <= p.reorder ? <Pill bg="var(--warn-bg)" fg="var(--warn)">⚠ Low</Pill> : <Pill bg="var(--success-bg)" fg="var(--success)">✓ Healthy</Pill>}</td>
            <td><button className="btn btn-secondary btn-sm" onClick={() => { setAdj(p); setDelta('50'); }}>Adjust</button></td></tr>
        ))}</tbody></table></div></div>
      {adj && (
        <Modal title="Adjust stock" sub={`${adj.name} · ${adj.sku}`} onClose={() => setAdj(null)} footer={<><button className="btn btn-secondary" onClick={() => setAdj(null)}>Cancel</button><button className="btn btn-primary" onClick={() => { ctx.setProducts(ps => ps.map(p => p.id === adj.id ? { ...p, stock: Math.max(0, p.stock + Number(delta)) } : p)); ctx.toast({ title: 'Stock adjusted', body: `${adj.sku} ${Number(delta) >= 0 ? '+' : ''}${delta} · ${reason}` }); setAdj(null); }}>Save adjustment</button></>}>
          <Field label="Change (+ add / − remove)"><input className="input num" type="number" value={delta} onChange={e => setDelta(e.target.value)} autoFocus /></Field>
          <Field label="Reason"><select className="select" value={reason} onChange={e => setReason(e.target.value)}>{['Purchase received', 'Damage / breakage', 'Return QC pass', 'Stock count correction', 'Transfer in'].map(r => <option key={r}>{r}</option>)}</select></Field>
          <div className="caption">New on-hand: <b className="num">{Math.max(0, adj.stock + (Number(delta) || 0))}</b> · every movement is written to the stock ledger.</div>
        </Modal>
      )}
    </>
  );
}

/* ---------------- Customers ---------------- */
export function CustomersPage({ ctx }: { ctx: Ctx }) {
  const [seg, setSeg] = useState('All'); const [q, setQ] = useState(''); const [open, setOpen] = useState<any>(null);
  const segs = ['All', 'New', 'Repeat', 'VIP', 'Churn risk'];
  const list = seedCustomers.filter(c => (seg === 'All' || c.segment === seg) && (c.name + c.city).toLowerCase().includes(q.toLowerCase()));
  const segColor: any = { New: ['var(--info-bg)', 'var(--info)'], Repeat: ['var(--success-bg)', 'var(--success)'], VIP: ['var(--warn-bg)', 'var(--warn)'], 'Churn risk': ['var(--danger-bg)', 'var(--danger)'] };
  return (
    <>
      <PageHead title="Customers" sub="RFM segments refresh nightly · WhatsApp opt-in respected on every send">
        <button className="btn btn-primary" onClick={() => ctx.toast({ title: 'Add customer', body: 'Use “+ New → Customer” in checkout, or import CSV with mobile + consent flag.' })}><Plus size={16} /> Add customer</button>
      </PageHead>
      <div className="tabs">{segs.map(s => <button key={s} className={seg === s ? 'on' : ''} onClick={() => setSeg(s)}>{s}<span className="cnt">{s === 'All' ? seedCustomers.length : seedCustomers.filter(c => c.segment === s).length}</span></button>)}</div>
      <div className="toolbar"><div className="search-wrap"><Search size={16} /><input className="input" placeholder="Search name or city…" value={q} onChange={e => setQ(e.target.value)} /></div></div>
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}><div className="tbl-wrap"><table className="tbl">
        <thead><tr><th>Customer</th><th>City</th><th>Orders</th><th>Lifetime value</th><th>Last order</th><th>Segment</th><th>WhatsApp</th><th></th></tr></thead>
        <tbody>{list.map(c => (
          <tr key={c.id} className="clickable" onClick={() => setOpen(c)}>
            <td><div className="row"><Avatar name={c.name} size={28} className="sm" /><div><div className="bold">{c.name}</div><div className="caption">{c.phone}</div></div></div></td>
            <td>{c.city}</td><td className="num">{c.orders}</td><td className="num bold">{inr(c.ltv)}</td><td>{c.lastOrder}</td>
            <td><Pill bg={segColor[c.segment][0]} fg={segColor[c.segment][1]}>{c.segment}</Pill></td>
            <td>{c.whatsapp ? <span style={{ color: 'var(--wa)' }}><MessageCircle size={16} style={{ verticalAlign: -3 }} /> Opted in</span> : <span className="caption">No consent</span>}</td>
            <td><button className="btn btn-ghost btn-sm" onClick={e => { e.stopPropagation(); setOpen(c); }}>View →</button></td>
          </tr>))}
        </tbody></table></div>{list.length === 0 && <EmptyState title="No customers here" body="No one matches this segment + search." />}</div>
      {open && (
        <Drawer title={open.name} sub={`${open.city} · ${open.phone}`} onClose={() => setOpen(null)} footer={<>
          <button className="btn btn-wa" disabled={!open.whatsapp} onClick={() => ctx.toast({ title: 'WhatsApp message queued', body: `To ${open.name} · template order_followup (demo send)` })}><MessageCircle size={16} /> WhatsApp</button>
          <button className="btn btn-secondary" onClick={() => ctx.toast({ title: 'Call started (demo)', body: `Calling ${open.phone}…` })}>Call</button>
        </>}>
          <div className="grid-equal" style={{ marginBottom: 16 }}>
            <div className="card" style={{ padding: 14 }}><div className="caption">Orders</div><div className="num" style={{ fontSize: 20, fontWeight: 800 }}>{open.orders}</div></div>
            <div className="card" style={{ padding: 14 }}><div className="caption">Lifetime value</div><div className="num" style={{ fontSize: 20, fontWeight: 800 }}>{inr(open.ltv)}</div></div>
          </div>
          <div className="field"><label>Segment</label><Pill bg={segColor[open.segment][0]} fg={segColor[open.segment][1]}>{open.segment}</Pill> <span className="caption">auto from RFM</span></div>
          <div className="field"><label>Tags</label><div className="row" style={{ flexWrap: 'wrap' }}>{open.tags.length ? open.tags.map((t: string) => <span key={t} className="chip static">{t}</span>) : <span className="caption">No tags yet</span>}<button className="btn btn-ghost btn-sm" onClick={() => ctx.toast({ title: 'Tag added', body: 'Tag saved to this customer.' })}><Plus size={14} /> Tag</button></div></div>
          <div className="field"><label>Consents</label><div className="small muted">WhatsApp: <b>{open.whatsapp ? 'Opted in · 12 Jan 2026' : 'Not given'}</b><br />SMS: Opted in · Email: Opted in</div></div>
          <div className="field"><label>Recent orders</label>{ctx.orders.filter(o => o.customer === open.name).slice(0, 3).map(o => (
            <div key={o.id} className="between" style={{ padding: '8px 0', borderBottom: '1px solid var(--line)' }}><button className="btn btn-ghost btn-sm" style={{ paddingLeft: 0 }} onClick={() => { setOpen(null); ctx.openOrder(o.id); }}>{o.id}</button><span className="num bold">{inr(o.total)}</span><StatusPill status={o.status} /></div>
          ))}{ctx.orders.filter(o => o.customer === open.name).length === 0 && <div className="caption">No orders in demo list.</div>}</div>
        </Drawer>
      )}
    </>
  );
}

/* ---------------- Marketing ---------------- */
export function MarketingPage({ ctx }: { ctx: Ctx }) {
  const [coupons, setCoupons] = useState<Coupon[]>(seedCoupons); const [create, setCreate] = useState(false);
  const [f, setF] = useState({ code: '', type: '10% off', min: '499' }); const [campSent, setCampSent] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  return (
    <>
      <PageHead title="Marketing" sub="Discounts, WhatsApp campaigns & storefront banners">
        <button className="btn btn-primary" onClick={() => setCreate(true)}><Plus size={16} /> Create discount</button>
      </PageHead>
      <GlanceStrip items={[
        { label: 'Active codes', value: String(coupons.filter(c => c.status === 'Active').length), dot: 'var(--success)' },
        { label: 'Last campaign read', value: '61%' },
        { label: 'Revenue attributed', value: '₹17,240' },
      ]} />
      <div className="grid-main">
        <div className="card"><div className="card-head"><div><h3>Discount codes</h3><div className="caption">Usage counts update live in this demo</div></div></div>
          <div className="tbl-wrap"><table className="tbl"><thead><tr><th>Code</th><th>Type</th><th>Used</th><th>Validity</th><th>Status</th><th></th></tr></thead>
            <tbody>{coupons.map(c => (
              <tr key={c.code}><td><b>{c.code}</b><div className="caption">Min {inr(c.minOrder)}</div></td><td>{c.type}</td>
                <td><div className="num small">{c.used}/{c.limit}</div><div className="progress" style={{ width: 90, marginTop: 4 }}><i style={{ width: `${Math.min(100, c.used / c.limit * 100)}%`, background: c.status === 'Active' ? 'linear-gradient(90deg,#14B8A6,var(--brand))' : c.status === 'Scheduled' ? 'var(--info)' : '#94A3B8' }} /></div></td>
                <td className="small">{c.validity}</td>
                <td><Pill bg={c.status === 'Active' ? 'var(--success-bg)' : c.status === 'Scheduled' ? 'var(--info-bg)' : 'var(--surface2)'} fg={c.status === 'Active' ? 'var(--success)' : c.status === 'Scheduled' ? 'var(--info)' : 'var(--ink2)'}>{c.status}</Pill></td>
                <td><button className="icon-btn" style={{ width: 34, height: 34 }} aria-label={`Preview ${c.code}`} onClick={() => setPreview(c.code)}><Eye size={14} /></button></td></tr>
            ))}</tbody></table></div>
        </div>
        <div className="card"><div className="card-head"><div><h3>Abandoned-cart campaign</h3><div className="caption">WhatsApp · 240 carts · opt-in list only</div></div></div>
          <WhatsAppPreview time="11:42 AM">Namaste Priya, your cart is waiting — Kesar Hair Oil ×2. Use <b>WELCOME10</b> for 10% off today.</WhatsAppPreview>
          {campSent ? <><div className="bold small" style={{ color: 'var(--success)' }}>✓ Sent · 61% read · 18 orders attributed ({inr(17240)})</div><div style={{ marginTop: 12 }}><Funnel steps={[{ label: 'Sent', value: 240 }, { label: 'Read', value: 146 }, { label: 'Clicked', value: 58 }, { label: 'Ordered', value: 18 }]} /></div></>
            : <button className="btn btn-wa" style={{ width: '100%', justifyContent: 'center' }} onClick={() => { setCampSent(true); ctx.toast({ title: 'Campaign sent', body: '240 WhatsApp messages queued (demo).' }); }}><MessageCircle size={16} /> Send campaign</button>}
        </div>
      </div>
      <div className="card"><div className="card-head"><div><h3>Storefront banner</h3><div className="caption">Republic Day Sale — live on your store homepage</div></div><button className="btn btn-secondary btn-sm" onClick={() => ctx.toast({ title: 'Banner editor', body: 'Demo: banner text updated to “Republic Day Sale — up to 40% off”.' })}>Edit</button></div>
        <div style={{ background: 'var(--sidebar)', color: '#fff', borderRadius: 8, padding: '20px', fontFamily: '"Manrope"', fontWeight: 800, fontSize: 20, letterSpacing: '-0.01em' }}>Republic Day Sale — up to 40% off <span style={{ color: 'var(--amber)' }}>ends tonight</span></div></div>
      {create && (
        <Modal title="Create discount" onClose={() => setCreate(false)} footer={<><button className="btn btn-secondary" onClick={() => setCreate(false)}>Cancel</button><button className="btn btn-primary" onClick={() => { if (!f.code.trim()) { ctx.toast({ title: 'Enter a code first', kind: 'error' }); return; } setCoupons(cs => [{ code: f.code.toUpperCase(), type: f.type, value: f.type, minOrder: Number(f.min) || 0, used: 0, limit: 1000, validity: '31 Dec 2026', status: 'Active' }, ...cs]); ctx.toast({ title: `Code ${f.code.toUpperCase()} created`, body: 'Share it on WhatsApp or your store banner.' }); setCreate(false); }}>Create code</button></>}>
          <Field label="Code"><input className="input" value={f.code} onChange={e => setF({ ...f, code: e.target.value.toUpperCase() })} placeholder="WELCOME10" autoFocus /></Field>
          <Field label="Type"><select className="select" value={f.type} onChange={e => setF({ ...f, type: e.target.value })}>{['10% off', '25% off', '₹200 off', 'Free shipping', 'Buy 1 Get 1'].map(t => <option key={t}>{t}</option>)}</select></Field>
          <Field label="Minimum order (₹)"><input className="input num" type="number" value={f.min} onChange={e => setF({ ...f, min: e.target.value })} /></Field>
        </Modal>
      )}
      {preview && (
        <Modal title={`Preview · ${preview}`} onClose={() => setPreview(null)} footer={<button className="btn btn-secondary" onClick={() => setPreview(null)}>Close</button>}>
          <WhatsAppPreview time="now">Use code <b>{preview}</b> on your next Kesar &amp; Co. order. Shop now → kesar.example/shop</WhatsAppPreview>
          <button className="btn btn-wa" style={{ width: '100%', justifyContent: 'center' }} onClick={() => { ctx.toast({ title: 'Message sent (demo)', body: `Coupon ${preview} sent to 1 customer.` }); setPreview(null); }}><MessageCircle size={16} /> Send test</button>
        </Modal>
      )}
    </>
  );
}

/* ---------------- Finance ---------------- */
export function FinancePage({ ctx }: { ctx: Ctx }) {
  const [refundFor, setRefundFor] = useState<Order | null>(null); const [amt, setAmt] = useState('');
  const payouts = [
    ['27 Jan', 512400, 30290, 9640, 472470, 'Released · HDFC••4821'], ['20 Jan', 468120, 27640, 8810, 431670, 'Released · HDFC••4821'],
    ['13 Jan', 389550, 23010, 7330, 359210, 'Released'], ['6 Jan', 421800, 24920, 7950, 388930, 'Released'],
  ];
  return (
    <>
      <PageHead title="Finance" sub="Payouts, fees, refunds & GST — every rupee reconciles">
        <ExportBtn name="gst-pack-jan.csv" rows={[['GSTIN', 'Invoice', 'Date', 'Customer', 'Taxable ₹', 'GST 18% ₹', 'Total ₹'], ...ctx.orders.map(o => ['27AAKCK1234F1Z5', 'INV' + o.id.slice(1), o.date, o.customer, Math.round(o.total / 1.18), o.gst, o.total])]} />
        <button className="btn btn-primary" onClick={() => ctx.toast({ title: 'GST pack downloading', body: 'GSTR-1 + GSTR-3B summary + 214 invoices (demo ZIP contents as CSV).' })}><FileText size={16} /> Download GST pack</button>
      </PageHead>
      <div className="banner"><Banknote size={18} /><span><b>Next payout {inr(472470)}</b> · Tue 27 Jan · HDFC ••4821 · includes COD remittance {inr(86400)}</span></div>
      <div className="grid-kpi">
        {[
          { l: 'Gross sales (Jan)', v: '₹21,90,400', f: '▲ 12% vs Dec', spark: [14, 16, 15, 18, 20, 22], good: true },
          { l: 'Refunds & returns', v: '₹46,210', f: '2.1% of gross', spark: [3, 2.4, 2.8, 2.1, 2.3, 2.1], good: false },
          { l: 'Marketplace + gateway fees', v: '₹1,28,540', f: '5.9% of gross', spark: [5, 5.4, 5.2, 5.7, 5.9, 5.9], good: true },
          { l: 'Reconciliation', v: '99.2% matched', f: '2 unmapped txns', spark: [97, 98, 98.4, 98.9, 99.1, 99.2], good: true },
        ].map(k => (
          <div className="card kpi" key={k.l}><div className="k-head">{k.l}<Sparkline data={k.spark} color={k.good ? '#0F766E' : '#B91C1C'} w={84} h={28} /></div><div className="k-val num" style={{ fontSize: 22 }}>{k.v}</div><div className="caption">{k.f}</div></div>
        ))}
      </div>
      <div className="grid-main">
        <div className="card"><div className="card-head"><div><h3>Payouts</h3><div className="caption">Gross − fees − TDS = net · UTR copyable</div></div></div>
          <div className="tbl-wrap"><table className="tbl"><thead><tr><th>Period</th><th>Gross</th><th>Fees</th><th>TDS</th><th>Net paid</th><th>Status</th></tr></thead>
            <tbody>{payouts.map(p => <tr key={String(p[0])}><td className="bold">{p[0]}</td><td className="num">{inr(p[1] as number)}</td><td className="num muted">−{inr(p[2] as number)}</td><td className="num muted">−{inr(p[3] as number)}</td><td className="num bold">{inr(p[4] as number)}</td><td><Pill bg="var(--success-bg)" fg="var(--success)">✓ {p[5]}</Pill></td></tr>)}</tbody></table></div>
        </div>
        <div className="card"><div className="card-head"><div><h3>January money flow</h3><div className="caption">Gross to net payout — each step takes its cut</div></div></div>
          <Waterfall segs={[
            { label: 'Gross sales', start: 0, end: 100, color: 'linear-gradient(90deg,#14B8A6,#0F766E)', value: '₹21.9L' },
            { label: 'Refunds', start: 97.9, end: 100, color: '#DC2626', value: '−₹46k', hatch: true, chip: <span className="f-chip bad num">−₹46,210 · 2.1%</span> },
            { label: 'Fees', start: 92.0, end: 97.9, color: '#B45309', value: '−₹1.29L', chip: <span className="f-chip num" style={{ background: 'var(--warn-bg)', color: 'var(--warn)' }}>−₹1,28,540 · 5.9%</span> },
            { label: 'TDS · adjustments ?', start: 84.1, end: 92.0, color: '#64748B', value: '−₹1.73L', hatch: true, chip: <span className="caption num" title="₹1,73,300 — breakup not in demo data">₹1,73,300 · not in demo data</span> },
            { label: 'Net payout (Jan)', start: 0, end: 84.1, color: 'linear-gradient(90deg,#22C55E,#15803D)', value: '₹18.4L' },
          ]} />
          <p className="caption" style={{ marginTop: 10 }}>Filing reminder: GSTR-1 due <b>11 Feb</b>. GSTIN 27AAKCK1234F1Z5 · Active ✓</p>
        </div>
      </div>
      <div className="card"><div className="card-head"><div><h3>Refunds</h3><div className="caption">Partial refunds go back to source (UPI/card) or bank</div></div></div>
        <div className="tbl-wrap"><table className="tbl"><thead><tr><th>Order</th><th>Customer</th><th>Amount</th><th>Method</th><th>Status</th><th></th></tr></thead>
          <tbody>{ctx.orders.filter(o => o.status === 'Refunded' || o.status === 'Returned').map(o => (
            <tr key={o.id}><td className="bold">{o.id}</td><td>{o.customer}</td><td className="num">{inr(o.total)}</td><td>{o.payment === 'COD' ? 'Bank transfer' : 'Source · ' + o.payment}</td><td><StatusPill status={o.status} /></td>
              <td>{o.status === 'Returned' && <button className="btn btn-secondary btn-sm" onClick={() => { setRefundFor(o); setAmt(String(o.total)); }}>Refund</button>}</td></tr>
          ))}</tbody></table></div>
      </div>
      {refundFor && (
        <Modal title="Partial refund" sub={`${refundFor.id} · ${refundFor.customer} · paid ${inr(refundFor.total)}`} onClose={() => setRefundFor(null)} footer={<><button className="btn btn-secondary" onClick={() => setRefundFor(null)}>Cancel</button><button className="btn btn-primary" onClick={() => { ctx.setOrders(os => os.map(o => o.id === refundFor.id ? { ...o, status: 'Refunded' } : o)); ctx.toast({ title: `Refund of ${inr(Number(amt) || refundFor.total)} initiated`, body: 'Credit note generated · arrives in 3–5 days (demo).' }); setRefundFor(null); }}>Confirm refund</button></>}>
          <Field label="Refund amount (₹)" error={Number(amt) > refundFor.total ? 'Cannot exceed amount paid' : undefined}><input className="input num" type="number" value={amt} onChange={e => setAmt(e.target.value)} autoFocus /></Field>
          <Field label="Reason"><select className="select"><option>Quality issue</option><option>Damaged in transit</option><option>Wrong item sent</option><option>Goodwill</option></select></Field>
        </Modal>
      )}
    </>
  );
}

/* ---------------- Analytics / Reviews / Automations / Channels / Shipping / Help / Settings ---------------- */
export function AnalyticsPage({ ctx }: { ctx: Ctx }) {
  return (
    <>
      <PageHead title="Analytics" sub="Sales, funnel, channels & cohorts — inherits the global date range">
        <ExportBtn name="analytics.csv" rows={[['Channel', 'Revenue ₹', 'Orders', 'ROAS'], ['Own store', 848000, 860, '—'], ['Amazon', 516000, 520, '4.1×'], ['Flipkart', Multi(296), 300, '3.2×'], ['Meesho', 184000, 184, '2.6×']]} />
      </PageHead>
      <GlanceStrip items={[
        { label: 'Best day', value: '₹2,84,600 · 19 Jan', dot: 'var(--amber)' },
        { label: 'Conversion', value: '3.24% ▼' },
        { label: 'Top state', value: 'Maharashtra 46%' },
        { label: 'Repeat rate', value: '31%' },
      ]} />
      <div className="grid-equal">
        <div className="card"><div className="card-head"><div><h3>Checkout funnel</h3><div className="caption">Sessions → paid orders · last 30 days</div></div></div>
          <Funnel steps={[{ label: 'Sessions', value: 57540 }, { label: 'Product views', value: 28900 }, { label: 'Add to cart', value: 6120 }, { label: 'Checkout', value: 2980 }, { label: 'Paid orders', value: 1864 }]} />
          <div className="banner" style={{ margin: '18px 0 0' }}><AlertTriangle size={17} /><span style={{ flex: 1 }}><b>Fix first:</b> sticky “Buy” on mobile product pages — 22,780 sessions leak at Product → Cart. At 30% cart rate that’s ~₹1.9L/month.</span><button className="btn btn-secondary btn-sm" onClick={() => ctx.toast({ title: 'Experiment created (demo)', body: 'Sticky Buy on mobile PDP · starts tomorrow, measure cart rate for 7 days.' })}>Create test</button></div></div>
        <div className="card"><div className="card-head"><div><h3>Sales by channel</h3><div className="caption">Revenue share · hover a slice</div></div></div>
          <DonutChart totalLabel="₹18.4L" totalSub="net revenue" segments={[
            { label: 'Own store', pct: 46, color: '#0F766E', value: '₹8.5L' },
            { label: 'Amazon', pct: 28, color: '#D97706', value: '₹5.2L' },
            { label: 'Flipkart', pct: 16, color: '#0369A1', value: '₹2.9L' },
            { label: 'Meesho', pct: 10, color: '#DB2777', value: '₹1.8L' },
          ]} />
          <div className="small bold" style={{ marginTop: 20, marginBottom: 10 }}>Top states</div>
          <div>
            <HBar label="Maharashtra · ₹8.5L" value={46} max={46} display="46%" color="#0F766E" />
            <HBar label="Karnataka · ₹3.1L" value={17} max={46} display="17%" color="#4E9A8F" />
            <HBar label="Delhi NCR · ₹2.2L" value={12} max={46} display="12%" color="#7FB3A7" />
            <HBar label="Tamil Nadu · ₹1.7L" value={9} max={46} display="9%" color="#A9CABF" />
          </div></div>
      </div>
      <div className="card"><div className="card-head"><div><h3>Channel performance</h3><div className="caption">Ad spend returns — “—” means no ads run, not zero</div></div></div>
        <div className="tbl-wrap"><table className="tbl"><thead><tr><th>Channel</th><th>Revenue</th><th>Orders</th><th>Ad spend</th><th>ROAS</th><th>Returns</th></tr></thead>
          <tbody>{[['Own store', '₹8,48,000', 860, '₹1,90,000', '4.5×', '4.1%'], ['Amazon', '₹5,16,000', 520, '₹84,000', '6.1×', '7.9%'], ['Flipkart', '₹2,96,000', 300, '₹41,000', '7.2×', '8.6%'], ['Meesho', '₹1,84,000', 184, '—', '—', '11.2%']].map(r => <tr key={String(r[0])}>{r.map((c, i) => <td key={i} className={i > 0 ? 'num' : 'bold'}>{c}</td>)}</tr>)}</tbody></table></div>
      </div>
    </>
  );
}
function Multi(n: number) { return n * 1000; }

interface Review { id: number; name: string; product: string; stars: number; text: string; time: string; replied: boolean; photos: number; reply?: string }
const seedReviews: Review[] = [
  { id: 1, name: 'Priya Nair', product: 'Kesar Hair Oil', stars: 5, text: 'Hair fall visibly less in 3 weeks. Smells like a salon spa!', time: '2 days ago', replied: false, photos: 2 },
  { id: 2, name: 'Rahul Verma', product: 'Vitamin C Serum', stars: 4, text: 'Good glow after 10 days. Bottle could be bigger for the price.', time: '4 days ago', replied: true, photos: 0, reply: 'Thanks Rahul! 50ml size launches next month.' },
  { id: 3, name: 'Spam Bot XYZ', product: 'Lip Balm', stars: 1, text: 'BUY NOW cheap followers visit…', time: 'flagged', replied: false, photos: 0 },
];
export function ReviewsPage({ ctx }: { ctx: Ctx }) {
  const [reviews, setReviews] = useState(seedReviews); const [draft, setDraft] = useState('');
  return (
    <>
      <PageHead title="Reviews" sub="Reply fast — answered reviews lift conversion ~9% (demo benchmark)" />
      <div className="grid-kpi" style={{ gridTemplateColumns: 'repeat(3,1fr)' }}>
        <div className="card kpi"><div className="k-head">Average rating</div><div className="k-val num">4.6 ★</div><div className="caption">1,284 reviews all-time</div></div>
        <div className="card kpi"><div className="k-head">Unanswered</div><div className="k-val num">{reviews.filter(r => !r.replied).length}</div><div className="caption">oldest 2 days</div></div>
        <div className="card kpi"><div className="k-head">With photos</div><div className="k-val num">31%</div><div className="caption">converts 2× better</div></div>
      </div>
      {reviews.map(r => (
        <div className="card" key={r.id} style={{ marginBottom: 12 }}>
          <div className="between"><div className="row"><Avatar name={r.name} size={28} className="sm" /><div><b>{r.name}</b><div className="caption">{r.product} · {r.time}</div></div></div>
            <span className="row" style={{ gap: 1 }} role="img" aria-label={`${r.stars} out of 5 stars`}>{[0, 1, 2, 3, 4].map(i => <Star key={i} size={14} strokeWidth={1.5} color="#D97706" fill={i < r.stars ? '#D97706' : 'none'} />)}</span></div>
          <p style={{ margin: '10px 0' }}>{r.text}</p>
          {r.photos > 0 && <span className="chip"><ImageIcon size={14} /> {r.photos} photos</span>}
          {r.replied ? <div className="banner" style={{ margin: '12px 0 0', background: 'var(--surface2)', borderColor: 'var(--line)', color: 'var(--ink2)' }}><MessageCircle size={16} /><span><b>Your reply:</b> {r.reply}</span></div>
            : <div className="row" style={{ marginTop: 12, alignItems: 'flex-start' }}>
              <input className="input" style={{ flex: 1 }} placeholder="Write a reply…" value={draft} onChange={e => setDraft(e.target.value)} id={'rev' + r.id} />
              <button className="btn btn-secondary" onClick={() => ctx.toast({ title: 'AI draft inserted', body: '“Thank you! We’re glad it worked for you.” — review the text box.' })}><Sparkles size={14} /> AI draft</button>
              <button className="btn btn-primary" onClick={() => { const t = (document.getElementById('rev' + r.id) as HTMLInputElement)?.value; if (!t?.trim()) { ctx.toast({ title: 'Type a reply first', kind: 'error' }); return; } setReviews(rs => rs.map(x => x.id === r.id ? { ...x, replied: true, reply: t } : x)); ctx.toast({ title: 'Reply published', body: `Replied to ${r.name}.` }); }}>Publish</button>
            </div>}
        </div>
      ))}
    </>
  );
}

export function AutomationsPage({ ctx }: { ctx: Ctx }) {
  const [rules, setRules] = useState([
    { name: 'COD confirmation', trigger: 'New COD order', action: 'Send WhatsApp “Confirm your order”', runs: 312, ok: true, on: true },
    { name: 'Low-stock alert to owner', trigger: 'Stock ≤ reorder point', action: 'Bell + WhatsApp to Aarav', runs: 48, ok: true, on: true },
    { name: 'Thank-you + review ask', trigger: 'Delivered + 3 days', action: 'WhatsApp with review link', runs: 1240, ok: true, on: false },
    { name: 'Abandoned cart', trigger: 'Cart idle 2 hours', action: 'WhatsApp with WELCOME10', runs: 240, ok: true, on: true },
  ]);
  const [testResult, setTestResult] = useState('');
  return (
    <>
      <PageHead title="Automations" sub="Trigger → action rules that run your follow-ups while you sleep">
        <button className="btn btn-primary" onClick={() => ctx.toast({ title: 'Rule builder (demo)', body: 'Pick a trigger card, then an action card. This demo ships 4 ready rules — toggle & test them.' })}><Zap size={16} /> New automation</button>
      </PageHead>
      {rules.map((r, i) => (
        <div className="card" key={r.name} style={{ marginBottom: 12, padding: '16px 20px' }}>
          <div className="between" style={{ flexWrap: 'wrap' }}>
            <div><b>{r.name}</b><div className="caption num">{r.trigger} → {r.action} · {r.runs} runs (30d) · {r.ok ? '100% success' : ''}</div></div>
            <div className="row">
              <button className="btn btn-secondary btn-sm" onClick={() => { setTestResult(`Test run: “${r.name}” would fire now ✓ (mock result — no real message sent)`); ctx.toast({ title: 'Test passed', body: r.name }); }}>Test</button>
              <button className={`switch ${r.on ? 'on' : ''}`} aria-label={`Toggle ${r.name}`} onClick={() => { setRules(rs => rs.map((x, j) => j === i ? { ...x, on: !x.on } : x)); ctx.toast({ title: `${r.name}: ${r.on ? 'Paused' : 'Activated'}` }); }} />
            </div>
          </div>
        </div>
      ))}
      {testResult && <div className="banner" style={{ background: 'var(--success-bg)', color: 'var(--success)', borderColor: '#BBF7D0' }}>✓ {testResult}<button className="icon-btn hide-m" style={{ marginLeft: 'auto', width: 30, height: 30 }} onClick={() => setTestResult('')} aria-label="Dismiss">×</button></div>}
      <div className="card"><div className="card-head"><div><h3>Recent runs</h3></div></div>
        <div className="tbl-wrap"><table className="tbl"><thead><tr><th>Time</th><th>Rule</th><th>For</th><th>Result</th><th>Duration</th></tr></thead>
          <tbody>{[['11:44 AM', 'COD confirmation', 'Order #10481 · Ankit', '✓ Sent · replied YES', '0.8s'], ['11:02 AM', 'Abandoned cart', 'Priya N. · cart ₹1,597', '✓ Sent · clicked', '1.1s'], ['9:15 AM', 'Low-stock alert', 'Lip Balm Cocoa (9 left)', '✓ Alerted owner', '0.4s'], ['Yesterday', 'Thank-you + review', 'Order #10462', '○ Paused rule', '—']].map(r => <tr key={String(r[1] + String(r[0]))}>{r.map((c, i) => <td key={i} className="small">{c}</td>)}</tr>)}</tbody></table></div></div>
    </>
  );
}

export function ChannelsPage({ ctx }: { ctx: Ctx }) {
  const [syncing, setSyncing] = useState(''); const [connected, setConnected] = useState<Record<string, boolean>>({ Amazon: true, Flipkart: true, Meesho: false });
  const chans = [
    { name: 'Amazon', detail: '512 SKUs matched · 2 price conflicts', on: true },
    { name: 'Flipkart', detail: '489 SKUs matched · synced 12m ago', on: true },
    { name: 'Meesho', detail: '142 SKUs missing HSN — fix to connect', on: false },
    { name: 'WooCommerce', detail: 'Not connected', on: false },
  ];
  return (
    <>
      <PageHead title="Channels" sub="Your storefront + marketplaces, one inventory truth" />
      <div className="grid-equal">
        {chans.map(c => (
          <div className="card" key={c.name}><div className="between"><div className="row"><span className="thumb" style={{ background: 'var(--surface2)', color: 'var(--ink)' }}>{c.name.slice(0, 2).toUpperCase()}</span><div><b>{c.name}</b><div className="caption">{connected[c.name] ? c.detail : c.detail}</div></div></div>
            <Pill bg={connected[c.name] ? 'var(--success-bg)' : 'var(--surface2)'} fg={connected[c.name] ? 'var(--success)' : 'var(--ink2)'}>{connected[c.name] ? '● Live' : '○ Off'}</Pill></div>
            <div className="row" style={{ marginTop: 14 }}>
              {connected[c.name]
                ? <button className="btn btn-secondary btn-sm" disabled={syncing === c.name} onClick={() => { setSyncing(c.name); setTimeout(() => { setSyncing(''); ctx.toast({ title: `${c.name} synced`, body: 'Catalogue, prices & stock are up to date (demo).' }); }, 900); }}><RefreshCw size={14} /> {syncing === c.name ? 'Syncing…' : 'Sync now'}</button>
                : <button className="btn btn-primary btn-sm" onClick={() => { setConnected(s => ({ ...s, [c.name]: true })); ctx.toast({ title: `${c.name} connected`, body: 'Mock OAuth done. First sync queued.' }); }}>Connect</button>}
              <button className="btn btn-ghost btn-sm" onClick={() => ctx.toast({ title: c.name, body: c.detail })}>Details</button>
            </div></div>
        ))}
      </div>
      <div className="card"><div className="card-head"><div><h3>Own storefront</h3><div className="caption">kesarandco.example · theme “Saanjh” · online</div></div><button className="btn btn-secondary btn-sm" onClick={() => ctx.toast({ title: 'Storefront (demo)', body: 'Opens your demo shop front in the real build.' })}>Visit store ↗</button></div>
        <div className="progress"><i style={{ width: '72%' }} /></div><div className="caption" style={{ marginTop: 8 }}>Monthly goal progress on own store · 46% of revenue (best margin channel)</div></div>
    </>
  );
}

export function ShippingPage({ ctx }: { ctx: Ctx }) {
  const [carriers, setCarriers] = useState([['Delhivery', true, '19,200 pincodes · 3.1d avg · RTO 6.2%'], ['BlueDart', true, '18,400 pincodes · 2.6d avg · RTO 4.8%'], ['XpressBees', false, '16,900 pincodes · 3.4d avg · RTO 7.1%']].map(c => ({ name: c[0] as string, on: c[1] as boolean, detail: c[2] as string })));
  return (
    <>
      <PageHead title="Shipping" sub="Carriers, zones, rates & RTO handling">
        <button className="btn btn-primary" onClick={() => ctx.toast({ title: 'Zone saved (demo)', body: 'North zone: prepaid ₹49 · COD ₹79 · free above ₹999.' })}><Plus size={16} /> Add zone</button>
      </PageHead>
      <div className="grid-equal">
        <div className="card"><div className="card-head"><div><h3>Carriers</h3></div></div>
          {carriers.map((c, i) => (
            <div className="alert-row" key={c.name}><span className="thumb" style={{ background: 'var(--surface2)', color: 'var(--ink)' }}>{c.name.slice(0, 2).toUpperCase()}</span>
              <div style={{ flex: 1 }}><b>{c.name}</b><div className="caption">{c.detail}</div></div>
              <button className={`switch ${c.on ? 'on' : ''}`} aria-label={`Toggle ${c.name}`} onClick={() => { setCarriers(cs => cs.map((x, j) => j === i ? { ...x, on: !x.on } : x)); ctx.toast({ title: `${c.name} ${c.on ? 'disabled' : 'enabled'}` }); }} /></div>
          ))}</div>
        <div className="card"><div className="card-head"><div><h3>Rates by zone</h3><div className="caption">Weight slabs 0.5kg · 1kg · 2kg+</div></div></div>
          <div className="tbl-wrap"><table className="tbl"><thead><tr><th>Zone</th><th>Prepaid</th><th>COD</th><th>Free above</th></tr></thead>
            <tbody>{[['West (MH, GJ)', '₹39', '₹69', '₹799'], ['North (DL, UP, RJ)', '₹49', '₹79', '₹999'], ['South', '₹59', '₹89', '₹999'], ['East & NE', '₹79', '₹109', '₹1,499'], ['Remote pincodes', '+₹40', '+₹40', '—']].map(r => <tr key={r[0]}>{r.map((c, i) => <td key={i} className={i ? 'num' : 'bold'}>{c}</td>)}</tr>)}</tbody></table></div>
        </div>
      </div>
      <div className="card"><div className="card-head"><div><h3><Truck size={16} style={{ verticalAlign: -2 }} /> RTO queue</h3><div className="caption">Inspect → restock or write off</div></div></div>
        <div className="tbl-wrap"><table className="tbl"><thead><tr><th>Order</th><th>Customer</th><th>Reason</th><th>Action</th></tr></thead>
          <tbody>{ctx.orders.filter(o => o.status === 'Returned').map(o => (
            <tr key={o.id}><td className="bold">{o.id}</td><td>{o.customer} · {o.city}</td><td>Refused at door</td>
              <td><div className="row"><button className="btn btn-secondary btn-sm" onClick={() => { ctx.setProducts(ps => ps.map(p => p.sku === o.items[0].sku ? { ...p, stock: p.stock + o.items[0].qty } : p)); ctx.setOrders(os => os.map(x => x.id === o.id ? { ...x, status: 'Delivered' } : x)); ctx.toast({ title: 'Restocked to Pune WH', body: `${o.items[0].name} ×${o.items[0].qty} back in stock (demo).` }); }}>QC pass · Restock</button>
                <button className="btn btn-ghost btn-sm" onClick={() => ctx.toast({ title: 'Written off', body: `${o.id} item moved to damage stock (demo).` })}>Write off</button></div></td></tr>
          ))}</tbody></table></div>
        {ctx.orders.filter(o => o.status === 'Returned').length === 0 && <EmptyState title="RTO queue clear" body="Returned orders you QC will appear here." />}
      </div>
    </>
  );
}

export function HelpPage({ ctx }: { ctx: Ctx }) {
  const [ticket, setTicket] = useState(false); const [tickets, setTickets] = useState([{ id: 'TKT-231', subject: 'Payout short by ₹1,240?', status: 'Open', time: '2h ago' }, { id: 'TKT-198', subject: 'How do I add HSN for Meesho?', status: 'Resolved', time: '3d ago' }]);
  const [subj, setSubj] = useState('');
  return (
    <>
      <PageHead title="Help & support" sub="Docs, WhatsApp support (10 AM–7 PM IST) & your tickets">
        <button className="btn btn-wa" onClick={() => ctx.toast({ title: 'WhatsApp support (demo)', body: 'Opens wa.me link in real build. Median first reply: 14 min.' })}><MessageCircle size={16} /> WhatsApp us</button>
        <button className="btn btn-primary" onClick={() => setTicket(true)}><Plus size={16} /> New ticket</button>
      </PageHead>
      <div className="grid-kpi" style={{ gridTemplateColumns: 'repeat(3,1fr)' }}>
        {[['Getting started', 'Set up store, GST & payments in 10 minutes'], ['GST & invoices', 'GSTR-1, credit notes, Tally export'], ['Shipping & RTO', 'Zones, AWB, COD remittance']].map(([t, d]) => (
          <button className="card" key={t} style={{ textAlign: 'left', font: 'inherit' }} onClick={() => ctx.toast({ title: t, body: d + ' — full doc in real build.' })}><b>{t}</b><div className="sub small" style={{ marginTop: 4 }}>{d}</div><div className="small" style={{ color: 'var(--brand)', fontWeight: 700, marginTop: 8 }}>Read guide →</div></button>
        ))}
      </div>
      <div className="card"><div className="card-head"><div><h3>Your tickets</h3></div></div>
        {tickets.map(t => <div className="alert-row" key={t.id}><FileText size={18} color="var(--ink2)" /><div style={{ flex: 1 }}><b className="small">{t.subject}</b><div className="caption">{t.id} · {t.time}</div></div><Pill bg={t.status === 'Open' ? 'var(--warn-bg)' : 'var(--success-bg)'} fg={t.status === 'Open' ? 'var(--warn)' : 'var(--success)'}>{t.status}</Pill></div>)}
      </div>
      {ticket && (
        <Modal title="New support ticket" onClose={() => setTicket(false)} footer={<><button className="btn btn-secondary" onClick={() => setTicket(false)}>Cancel</button><button className="btn btn-primary" onClick={() => { if (!subj.trim()) { ctx.toast({ title: 'Add a subject', kind: 'error' }); return; } setTickets(ts => [{ id: 'TKT-' + Math.floor(Math.random() * 900 + 100), subject: subj, status: 'Open', time: 'now' }, ...ts]); ctx.toast({ title: 'Ticket created', body: 'We reply within 2 business hours (demo).' }); setTicket(false); setSubj(''); }}>Send ticket</button></>}>
          <Field label="Subject"><input className="input" value={subj} onChange={e => setSubj(e.target.value)} placeholder="e.g. Payout amount mismatch" autoFocus /></Field>
          <Field label="Category"><select className="select"><option>Payments & payouts</option><option>Orders & shipping</option><option>GST & invoices</option><option>Account</option></select></Field>
          <Field label="Message"><textarea className="input" rows={4} placeholder="Describe the issue…" /></Field>
        </Modal>
      )}
    </>
  );
}

export function SettingsPage({ ctx }: { ctx: Ctx }) {
  const [storeName, setStoreName] = useState('Kesar & Co.'); const [gstin, setGstin] = useState('27AAKCK1234F1Z5'); const [gstState, setGstState] = useState<'idle' | 'checking' | 'ok'>('ok');
  const [prefs, setPrefs] = useState<Record<string, boolean>>({ 'New order': true, 'Low stock': true, 'Payout released': true, 'GST reminder': true, 'Review received': false });
  const [apiKey, setApiKey] = useState<string | null>(null); const [invite, setInvite] = useState(false); const [email, setEmail] = useState('');
  const toggle = (k: string) => setPrefs(p => ({ ...p, [k]: !p[k] }));
  const verifyGst = () => { setGstState('checking'); setTimeout(() => { setGstState(gstin.replace(/\s/g, '').length === 15 ? 'ok' : 'idle'); ctx.toast({ title: gstin.replace(/\s/g, '').length === 15 ? 'GSTIN verified ✓ Active' : 'Check GSTIN format', body: gstin.replace(/\s/g, '').length === 15 ? 'Kesar & Co. · Pune · Active' : 'GSTIN must be 15 characters.', kind: gstin.replace(/\s/g, '').length === 15 ? 'success' : 'error' }); }, 700); };
  return (
    <>
      <PageHead title="Settings" sub="Store, taxes, team, notifications & API">
        <button className="btn btn-primary" onClick={() => ctx.toast({ title: 'Settings saved', body: 'Changes apply to your storefront instantly (demo).' })}>Save changes</button>
      </PageHead>
      <div className="grid-equal">
        <div className="card"><div className="card-head"><div><h3>Store profile</h3></div></div>
          <Field label="Store name"><input className="input" value={storeName} onChange={e => setStoreName(e.target.value)} /></Field>
          <Field label="Support phone"><input className="input num" defaultValue="+91 98220 44000" /></Field>
          <Field label="GSTIN" hint={gstState === 'ok' ? '✓ Verified · Active · Legal name auto-fetched' : '15 characters: 2 state + 10 PAN + 1 entity + Z + check'}>
            <div className="row"><input className="input num" value={gstin} onChange={e => { setGstin(e.target.value.toUpperCase()); setGstState('idle'); }} style={{ flex: 1 }} />
              <button className="btn btn-secondary" onClick={verifyGst} disabled={gstState === 'checking'}>{gstState === 'checking' ? 'Verifying…' : 'Verify'}</button></div></Field>
          <Field label="Payments"><div className="small muted">Razorpay (UPI/cards) <b style={{ color: 'var(--success)' }}>Connected ✓</b> · COD enabled · Block COD above ₹4,999</div></Field>
        </div>
        <div>
          <div className="card" style={{ marginBottom: 16 }}><div className="card-head"><div><h3>Notifications</h3><div className="caption">In-app + email · WhatsApp for order events</div></div></div>
            {Object.entries(prefs).map(([k, v]) => (
              <div className="alert-row" key={k}><span style={{ flex: 1 }} className="small bold">{k}</span><button className={`switch ${v ? 'on' : ''}`} aria-label={`Toggle ${k}`} onClick={() => toggle(k)} /></div>
            ))}</div>
          <div className="card"><div className="card-head"><div><h3>Team</h3></div><button className="btn btn-secondary btn-sm" onClick={() => setInvite(true)}><Plus size={14} /> Invite</button></div>
            {[['Aarav Mehta', 'Owner'], ['Sana Khan', 'Manager'], ['Rohit Desai', 'Staff · Shipping']].map(([n, r]) => (
              <div className="alert-row" key={n}><Avatar name={n} size={28} className="sm" /><div style={{ flex: 1 }}><b className="small">{n}</b><div className="caption">{r}</div></div><Pill bg="var(--success-bg)" fg="var(--success)">Active</Pill></div>
            ))}
            <p className="caption" style={{ marginTop: 10 }}>Staff see masked phone numbers. Only Owner/Admin can export finance or revoke API keys.</p></div>
        </div>
      </div>
      <div className="card"><div className="card-head"><div><h3>API keys</h3><div className="caption">Keys are shown once — store them safely</div></div>
        <button className="btn btn-secondary btn-sm" onClick={() => setApiKey('sk_live_KC_' + Math.random().toString(36).slice(2, 10) + 'a91f')}><Plus size={14} /> Create key</button></div>
        <div className="between small"><span className="num muted">sk_live_KC_••••••••a91f · created 12 Jan · last used 2h ago</span>
          <button className="btn btn-ghost btn-sm" style={{ color: 'var(--danger)' }} onClick={() => ctx.toast({ title: 'Key revoked (demo)', body: 'Integrations using this key will fail until updated.' })}>Revoke</button></div>
      </div>
      {apiKey && (
        <Modal title="Your new API key" sub="Copy it now — shown only once" onClose={() => setApiKey(null)} footer={<button className="btn btn-primary" onClick={() => { navigator.clipboard?.writeText(apiKey); ctx.toast({ title: 'Copied to clipboard', body: 'Key saved. Keep it secret.' }); setApiKey(null); }}>Copy & done</button>}>
          <div className="card num small" style={{ padding: 14, background: 'var(--surface2)', wordBreak: 'break-all' }}>{apiKey}</div>
          <p className="caption" style={{ marginTop: 10 }}>⚠ Anyone with this key can read orders & products via the API (demo — no real-key calls).</p>
        </Modal>
      )}
      {invite && (
        <Modal title="Invite team member" onClose={() => setInvite(false)} footer={<><button className="btn btn-secondary" onClick={() => setInvite(false)}>Cancel</button><button className="btn btn-primary" onClick={() => { if (!email.includes('@')) { ctx.toast({ title: 'Enter a valid email', kind: 'error' }); return; } ctx.toast({ title: 'Invite sent', body: `${email} invited as Manager (demo).` }); setInvite(false); setEmail(''); }}>Send invite</button></>}>
          <Field label="Email"><input className="input" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="name@company.com" autoFocus /></Field>
          <Field label="Role" hint="Manager: orders, products, marketing. No finance export."><select className="select"><option>Manager</option><option>Staff</option><option>Viewer</option></select></Field>
        </Modal>
      )}
    </>
  );
}
