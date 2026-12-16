import { useMemo, useState } from 'react';
import { AlertTriangle, Boxes, CheckCircle2, ChevronRight, CircleDot, IndianRupee, Package, Pencil, Percent, Plus, RefreshCw, Search, ShieldCheck, Sparkles, Store, Trash2, Upload, X } from './icons';
import { inr, type Product } from './data';
import { EmptyState, Field, Modal, Pagination, Pill, SortIcon } from './ui';
import { ProductArt } from './ProductArt';
import { ChannelArt, channelIdFor } from './ChannelArt';
import { IsoProductBox } from './illustrations';
import { CountVal } from './Count';
import { StatArt } from './StatArt';
import { TableShell } from './Table';
import { PageHead, type Ctx } from './pages2';
import { ProductGrid } from './ProductGrid';

/* ---------------- Products ---------------- */
type ProdSortKey = 'name' | 'price' | 'margin' | 'stock';
export function ProductsPage({ ctx }: { ctx: Ctx }) {
  const [q, setQ] = useState('');
  const [sel, setSel] = useState<string[]>([]);
  const [sortKey, setSortKey] = useState<ProdSortKey>('name');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');
  const [pg, setPg] = useState(1);
  const [view, setView] = useState<'table' | 'grid'>('table');
  const pageSize = 6;
  const [edit, setEdit] = useState<Product | null>(null);
  const [addOpen, setAddOpen] = useState(false);
  const [tried, setTried] = useState(false);
  const [form, setForm] = useState({ name: '', price: '', mrp: '', stock: '50' });

  const toggleSort = (k: ProdSortKey) => {
    if (sortKey === k) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    else { setSortKey(k); setSortDir(k === 'name' ? 'asc' : 'desc'); }
  };


  const list = useMemo(() => {
    const filtered = ctx.products.filter(p => (p.name + p.sku).toLowerCase().includes(q.toLowerCase()));
    const margin = (p: Product) => (p.price ? (1 - p.cost / p.price) * 100 : -1);
    return [...filtered].sort((a, b) => {
      const m = sortDir === 'asc' ? 1 : -1;
      if (sortKey === 'price') return (a.price - b.price) * m;
      if (sortKey === 'margin') return (margin(a) - margin(b)) * m;
      if (sortKey === 'stock') return (a.stock - b.stock) * m;
      return a.name.localeCompare(b.name) * m;
    });
  }, [ctx.products, q, sortKey, sortDir]);

  const archiveProduct = (p: Product) => {
    const prevStatus = p.status;
    const nextStatus = p.status === 'Archived' ? 'Active' : 'Archived';
    ctx.setProducts(ps => ps.map(x => x.id === p.id ? { ...x, status: nextStatus } : x));
    ctx.toast({ title: prevStatus === 'Archived' ? 'Product restored' : 'Product archived', body: p.name, actionLabel: 'Undo', onAction: () => ctx.setProducts(ps => ps.map(x => x.id === p.id ? { ...x, status: prevStatus } : x)) });
  };

  const saveQuick = () => {
    if (!edit) return;
    ctx.setProducts(ps => ps.map(p => p.id === edit.id ? { ...p, price: edit.price, mrp: Math.max(edit.mrp, edit.price), stock: edit.stock } : p));
    ctx.toast({ title: 'Product updated', body: `${edit.name} · ${inr(edit.price)} · ${edit.stock} in stock` });
    setEdit(null);
  };

  const nameErr = tried && !form.name.trim() ? 'Enter a product name.' : undefined;
  const priceErr = tried && (!Number(form.price) || Number(form.price) <= 0) ? 'Enter a valid selling price.' : undefined;

  const addProduct = () => {
    setTried(true);
    if (!form.name.trim() || !Number(form.price) || Number(form.price) <= 0) return;
    const p: Product = {
      id: 'p' + Date.now(), name: form.name.trim(), sku: 'KC-NEW-' + Math.floor(Math.random() * 900 + 100),
      mrp: Math.max(Number(form.mrp) || 0, Number(form.price)), price: Number(form.price),
      cost: Math.round(Number(form.price) * 0.4), gst: 18, stock: Number(form.stock) || 0,
      reserved: 0, reorder: 25, status: 'Active', channels: ['Own'], units: 0, revenue: 0, art: 'bottle',
    };
    ctx.setProducts(ps => [p, ...ps]);
    setAddOpen(false);
    setTried(false);
    setForm({ name: '', price: '', mrp: '', stock: '50' });
    ctx.toast({ title: 'Product created', body: `${p.name} is live on your store.` });
  };

  return (
    <>
      <PageHead title="Products" sub={`${ctx.products.length} products · GST included · margin auto`} art={<IsoProductBox size={46} />}>
        <button className="btn btn-secondary" onClick={() => ctx.toast({ title: 'Import started', body: 'Demo CSV: 62 rows imported, 0 errors. (Mock — no file uploaded)' })}><Upload size={16} /> Import CSV</button>
        <button className="btn btn-primary" onClick={() => { setAddOpen(true); setTried(false); }}><Plus size={16} /> Add product</button>
      </PageHead>

      <div className="metric-band-4">
        <div className="metric-cell"><div className="k-head"><span className="row" style={{ gap: 7 }}><StatArt kind="active" size={28} />Active</span></div><div className="k-val num" style={{ fontSize: 22 }}><CountVal value={ctx.products.filter(p => p.status === 'Active').length} /></div><div className="caption">live on channels</div></div>
        <button type="button" className="metric-cell clickable kpi" onClick={() => ctx.navigate('inventory')}>
          <div className="k-head"><span className="row" style={{ gap: 7 }}><StatArt kind="lowStock" size={28} />Low stock</span><ChevronRight size={14} className="arrow-shift" /></div>
          <div className="k-val num" style={{ fontSize: 22 }}><CountVal value={ctx.products.filter(p => p.status === 'Active' && p.stock <= p.reorder).length} /></div>
          <div className="caption">below reorder point</div>
        </button>
        <div className="metric-cell"><div className="k-head"><span className="row" style={{ gap: 7 }}><StatArt kind="drafts" size={28} />Drafts</span></div><div className="k-val num" style={{ fontSize: 22 }}><CountVal value={ctx.products.filter(p => p.status === 'Draft').length} /></div><div className="caption">not yet published</div></div>
        <div className="metric-cell"><div className="k-head"><span className="row" style={{ gap: 7 }}><StatArt kind="totalSkus" size={28} />Total SKUs</span></div><div className="k-val num" style={{ fontSize: 22 }}><CountVal value={ctx.products.length} /></div><div className="caption">all statuses</div></div>
      </div>

      <div className="toolbar">
        <div className="search-wrap"><Search size={16} /><input className="input" placeholder="Search name or SKU…" value={q} onChange={e => { setQ(e.target.value); setPg(1); }} aria-label="Search products" /></div>
        <span className="caption">{list.length} results</span>
        <div className="seg" role="group" aria-label="View mode" style={{ marginLeft: 'auto' }}>
          <button className={view === 'table' ? 'on' : ''} aria-pressed={view === 'table'} onClick={() => setView('table')}>Table</button>
          <button className={view === 'grid' ? 'on' : ''} aria-pressed={view === 'grid'} onClick={() => setView('grid')}>Grid</button>
        </div>
      </div>

      {view === 'table' ? (
      <TableShell>
        <div className="tbl-wrap">
          <table className="tbl tbl-wide tbl-m">
            <thead>
              <tr>
                <th><input type="checkbox" aria-label="Select all products" checked={list.length > 0 && sel.length === list.length} onChange={e => setSel(e.target.checked ? list.map(p => p.id) : [])} /></th>
                <th aria-sort={sortKey === 'name' ? (sortDir === 'asc' ? 'ascending' : 'descending') : 'none'}><button className={`th-sort ${sortKey === 'name' ? 'on' : ''}`} onClick={() => toggleSort('name')}><Package size={14} /> Product <SortIcon k="name" sortKey={sortKey} sortDir={sortDir} /></button></th>
                <th aria-sort={sortKey === 'price' ? (sortDir === 'asc' ? 'ascending' : 'descending') : 'none'}><button className={`th-sort ${sortKey === 'price' ? 'on' : ''}`} onClick={() => toggleSort('price')}><IndianRupee size={14} /> Price <SortIcon k="price" sortKey={sortKey} sortDir={sortDir} /></button></th>
                <th aria-sort={sortKey === 'margin' ? (sortDir === 'asc' ? 'ascending' : 'descending') : 'none'}><button className={`th-sort ${sortKey === 'margin' ? 'on' : ''}`} onClick={() => toggleSort('margin')}><Percent size={14} /> Margin <SortIcon k="margin" sortKey={sortKey} sortDir={sortDir} /></button></th>
                <th aria-sort={sortKey === 'stock' ? (sortDir === 'asc' ? 'ascending' : 'descending') : 'none'}><button className={`th-sort ${sortKey === 'stock' ? 'on' : ''}`} onClick={() => toggleSort('stock')}><Boxes size={14} /> Stock <SortIcon k="stock" sortKey={sortKey} sortDir={sortDir} /></button></th>
                <th><span className="th-lbl"><Store size={14} /> Channels</span></th>
                <th><span className="th-lbl"><ShieldCheck size={14} /> Status</span></th>
                <th style={{ position: 'relative' }}><span className="sr-only">Actions</span></th>
              </tr>
            </thead>
            <tbody>
              {list.slice((pg - 1) * pageSize, pg * pageSize).map((p, pi) => (
                <tr key={p.id} className="cust-row" style={{ animationDelay: `${pi * 35}ms` }}>
                  <td><input type="checkbox" checked={sel.includes(p.id)} onChange={e => setSel(s => e.target.checked ? [...s, p.id] : s.filter(x => x !== p.id))} aria-label={`Select ${p.name}`} /></td>
                  <td><div className="row"><ProductArt sku={p.sku} name={p.name} kind={p.art} /><div><div className="bold">{p.name}</div><div className="caption">{p.sku} · GST {p.gst}% · {p.units} sold</div></div></div></td>
                  <td data-l="Price" className="num"><div><span className="price">{p.price ? inr(p.price) : '—'}</span>{p.price > 0 && p.mrp > p.price && <><span className="mrp"> {inr(p.mrp)}</span><span className="disc">−{Math.round((1 - p.price / p.mrp) * 100)}%</span></>}</div></td>
                  <td data-l="Margin" className="num">{p.price ? (() => { const m = Math.round((1 - p.cost / p.price) * 100); return <span className="pill num" style={m >= 55 ? { background: 'var(--success-bg)', color: 'var(--success)' } : m >= 35 ? { background: 'var(--warn-bg)', color: 'var(--warn)' } : { background: 'var(--danger-bg)', color: 'var(--danger)' }}>{m}%</span>; })() : '—'}</td>
                  <td data-l="Stock" className="num"><div><div className="row" style={{ gap: 6, justifyContent: 'flex-end' }}><b style={{ color: p.status === 'Active' && p.stock <= p.reorder ? 'var(--warn)' : undefined }}>{p.stock}</b> <span className="caption">/ {p.reorder}</span>{p.stock <= p.reorder && p.status === 'Active' && <Pill bg="var(--warn-bg)" fg="var(--warn)"><AlertTriangle size={14} /> Low</Pill>}</div><span className="stockbar" role="img" aria-label={`Stock ${p.stock}, reorder point ${p.reorder}`}><i style={{ width: `${Math.min(100, (p.stock / (p.reorder * 2)) * 100)}%`, background: p.status === 'Active' && p.stock <= p.reorder ? 'var(--warn)' : 'var(--brand)' }} /></span></div></td>
                  <td data-l="Channels">{p.channels.length > 0 ? <span className="row" style={{ gap: 5 }} role="img" aria-label={`Sold on ${p.channels.join(', ')}`}>{p.channels.map(ch => <ChannelArt key={ch} id={channelIdFor(ch)} size={26} />)}</span> : '—'}</td>
                  <td data-l="Status"><Pill bg={p.status === 'Active' ? 'var(--success-bg)' : p.status === 'Draft' ? 'var(--warn-bg)' : 'var(--surface2)'} fg={p.status === 'Active' ? 'var(--success)' : p.status === 'Draft' ? 'var(--warn)' : 'var(--ink2)'}>{p.status === 'Active' ? <CheckCircle2 size={14} /> : <CircleDot size={14} />} {p.status}</Pill></td>
                  <td data-l="Actions">
                    <div className="row" style={{ gap: 4, justifyContent: 'flex-end' }}>
                      <button className="icon-btn quiet" style={{ width: 36, height: 36 }} aria-label={`Edit ${p.name}`} onClick={() => setEdit({ ...p })}><Pencil size={16} /></button>
                      <button className="icon-btn quiet danger" style={{ width: 36, height: 36 }} aria-label={`Archive ${p.name}`} onClick={() => archiveProduct(p)}><Trash2 size={16} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </TableShell>
      ) : (
        <ProductGrid items={list.slice((pg - 1) * pageSize, pg * pageSize)} onEdit={p => setEdit({ ...p })} onArchive={archiveProduct} />
      )}
      {list.length === 0 && <EmptyState kind="products" title="No products match" body="Try a different search, or add your first product." action={<button className="btn btn-primary" onClick={() => { setAddOpen(true); setTried(false); }}><Plus size={16} /> Add product</button>} />}
      <Pagination page={pg} total={list.length} pageSize={pageSize} onChange={setPg} />

      {sel.length > 0 && (
        <div className="bulk-bar">
          <span className="bold small">{sel.length} selected</span>
          <button className="btn btn-ghost btn-sm" onClick={() => { ctx.toast({ title: `${sel.length} products updated`, body: 'Prices synced to Amazon & Flipkart.' }); setSel([]); }}><RefreshCw size={14} /> Sync prices</button>
          <button className="btn btn-ghost btn-sm" onClick={() => setSel([])}><X size={14} /> Clear</button>
        </div>
      )}

      {edit && (
        <Modal title="Quick edit" sub={edit.name} onClose={() => setEdit(null)} footer={<><button className="btn btn-secondary" onClick={() => setEdit(null)}>Cancel</button><button className="btn btn-primary" onClick={saveQuick}>Save changes</button></>}>
          <Field label="Selling price (₹)"><input className="input num" type="number" value={edit.price} onChange={e => setEdit({ ...edit, price: Number(e.target.value) })} /></Field>
          <Field label="MRP (₹)"><input className="input num" type="number" value={edit.mrp} onChange={e => setEdit({ ...edit, mrp: Number(e.target.value) })} /></Field>
          <Field label="Stock — Pune warehouse" hint={`Reserved ${edit.reserved} · Reorder point ${edit.reorder}`}><input className="input num" type="number" value={edit.stock} onChange={e => setEdit({ ...edit, stock: Number(e.target.value) })} /></Field>
          <div className="caption">HSN &amp; channels sync automatically. Margin: <b className="num">{edit.price ? Math.round((1 - edit.cost / edit.price) * 100) + '%' : '—'}</b></div>
        </Modal>
      )}

      {addOpen && (
        <Modal title="Add product" sub="It goes live on your store instantly. Edit details later." onClose={() => setAddOpen(false)} footer={<><button className="btn btn-secondary" onClick={() => setAddOpen(false)}>Cancel</button><button className="btn btn-primary" onClick={addProduct}>Save &amp; publish</button></>}>
          <Field label="Product name" error={nameErr}><input className="input" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="e.g. Kesar Hair Oil 200ml" autoFocus aria-invalid={!!nameErr} /></Field>
          <div className="grid-equal" style={{ margin: 0 }}>
            <Field label="Selling price (₹)" error={priceErr}><input className="input num" type="number" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} placeholder="649" aria-invalid={!!priceErr} /></Field>
            <Field label="MRP (₹)"><input className="input num" type="number" value={form.mrp} onChange={e => setForm({ ...form, mrp: e.target.value })} placeholder="799" /></Field>
          </div>
          <Field label="Opening stock" hint="SKU auto-generated · GST 18% default"><input className="input num" type="number" value={form.stock} onChange={e => setForm({ ...form, stock: e.target.value })} /></Field>
          <button className="btn btn-ghost btn-sm" onClick={() => { navigator.clipboard?.writeText('Gentle Ayurvedic care with kesar & bhringraj — visible shine in 4 weeks.').catch(() => {}); ctx.toast({ title: 'AI draft ready', body: '“Gentle Ayurvedic care with kesar & bhringraj — visible shine in 4 weeks.” Copied to clipboard (demo).' }); }}><Sparkles size={14} /> Draft description with AI</button>
        </Modal>
      )}
    </>
  );
}

