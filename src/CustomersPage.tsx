import { useState } from 'react';
import { ChevronRight, Clock, IndianRupee, MapPin, MessageCircle, Plus, Search, ShoppingBag, Tag, Users } from './icons';
import { inr, seedCustomers, type Customer } from './data';
import { Avatar, Drawer, EmptyState, Field, Modal, Pill, StatusPill } from './ui';
import { IsoCustomers } from './illustrations';
import { CountVal } from './Count';
import { SegBar } from './SegBar';
import { TableShell } from './Table';
import { PageHead, type Ctx } from './pages2';

/* ---------------- Customers ---------------- */
export function CustomersPage({ ctx }: { ctx: Ctx }) {
  const [customers, setCustomers] = useState<Customer[]>(seedCustomers);
  const [seg, setSeg] = useState('All');
  const [q, setQ] = useState('');
  const [openId, setOpenId] = useState<string | null>(null);
  const [addOpen, setAddOpen] = useState(false);
  const [cForm, setCForm] = useState({ name: '', city: 'Pune, MH', phone: '' });
  const [cErr, setCErr] = useState('');
  const [tagDraft, setTagDraft] = useState('');

  const open = customers.find(c => c.id === openId) ?? null;
  const list = customers.filter(c => (seg === 'All' || c.segment === seg) && (c.name + c.city).toLowerCase().includes(q.toLowerCase()));
  const segColor: Record<string, [string, string]> = {
    New: ['var(--info-bg)', 'var(--info)'],
    Repeat: ['var(--success-bg)', 'var(--success)'],
    VIP: ['var(--warn-bg)', 'var(--warn)'],
    'Churn risk': ['var(--danger-bg)', 'var(--danger)'],
  };

  return (
    <>
      <PageHead title="Customers" sub="RFM segments · WhatsApp opted-in only" art={<IsoCustomers size={46} />}>
        <button className="btn btn-primary" onClick={() => { setAddOpen(true); setCErr(''); }}><Plus size={16} /> Add customer</button>
      </PageHead>

      <SegBar
        noun="customers"
        total={customers.length}
        active={seg}
        onSelect={setSeg}
        segments={[
          { key: 'New', label: 'New', count: customers.filter(c => c.segment === 'New').length, bg: segColor.New[0], fg: segColor.New[1] },
          { key: 'Repeat', label: 'Repeat', count: customers.filter(c => c.segment === 'Repeat').length, bg: segColor.Repeat[0], fg: segColor.Repeat[1] },
          { key: 'VIP', label: 'VIP', count: customers.filter(c => c.segment === 'VIP').length, bg: segColor.VIP[0], fg: segColor.VIP[1] },
          { key: 'Churn risk', label: 'Churn risk', count: customers.filter(c => c.segment === 'Churn risk').length, bg: segColor['Churn risk'][0], fg: segColor['Churn risk'][1] },
        ]}
        right={<>WhatsApp opted-in <CountVal value={Math.round(customers.filter(c => c.whatsapp).length / customers.length * 100)} suffix="%" /> · Avg LTV <CountVal value={customers.reduce((s, c) => s + c.ltv, 0) / customers.length} format="inr" /></>}
      />
      <div className="toolbar"><div className="search-wrap"><Search size={16} /><input className="input" placeholder="Search name or city…" value={q} onChange={e => setQ(e.target.value)} aria-label="Search customers" /></div></div>

      <TableShell>
        <div className="tbl-wrap">
          <table className="tbl tbl-wide">
            <thead><tr><th><span className="th-lbl"><Users size={14} /> Customer</span></th><th><span className="th-lbl"><MapPin size={14} /> City</span></th><th><span className="th-lbl"><ShoppingBag size={14} /> Orders</span></th><th><span className="th-lbl"><IndianRupee size={14} /> Lifetime value</span></th><th><span className="th-lbl"><Clock size={14} /> Last order</span></th><th><span className="th-lbl"><Tag size={14} /> Segment</span></th><th><span className="th-lbl"><MessageCircle size={14} /> WhatsApp</span></th><th style={{ position: 'relative' }}><span className="sr-only">Actions</span></th></tr></thead>
            <tbody>
              {list.map((c, ci) => (
                <tr key={c.id} className="clickable cust-row" style={{ animationDelay: `${ci * 40}ms` }} tabIndex={0} onClick={() => setOpenId(c.id)} onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setOpenId(c.id); } }}>
                  <td><div className="row"><Avatar name={c.name} size={28} className="sm" /><div><div className="bold">{c.name}</div><div className="caption">{c.phone}</div></div></div></td>
                  <td><span className="row" style={{ gap: 6 }}><MapPin size={13} color="var(--ink3)" />{c.city}</span></td>
                  <td className="num">{c.orders}<span className="cust-ordbar" aria-hidden="true"><span style={{ width: `${Math.round(c.orders / 9 * 100)}%`, animationDelay: `${ci * 60}ms` }} /></span></td>
                  <td className="num bold"><CountVal value={c.ltv} format="inr" /></td>
                  <td>{c.lastOrder === 'Today'
                    ? <span className="row" style={{ gap: 7 }}><span className="live-dot" aria-hidden="true" />Today</span>
                    : c.lastOrder === 'Yesterday' ? 'Yesterday' : <span className="muted">{c.lastOrder}</span>}</td>
                  <td><Pill bg={segColor[c.segment][0]} fg={segColor[c.segment][1]}>{c.segment}</Pill></td>
                  <td>{c.whatsapp
                    ? <span className="cust-wa"><MessageCircle size={14} /> Opted in</span>
                    : <span className="cust-wa off"><MessageCircle size={14} /> No consent</span>}</td>
                  <td><button className="btn btn-ghost btn-sm" onClick={e => { e.stopPropagation(); setOpenId(c.id); }}>View <ChevronRight size={14} /></button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {list.length === 0 && <EmptyState kind="customers" title="No customers here" body="No one matches this segment + search." />}
      </TableShell>

      {open && (
        <Drawer title={open.name} sub={`${open.city} · ${open.phone}`} onClose={() => setOpenId(null)} footer={<>
          <button className="btn btn-wa" disabled={!open.whatsapp} onClick={() => ctx.toast({ title: 'WhatsApp message queued', body: `To ${open.name} · template order_followup (demo send)` })}><MessageCircle size={16} /> WhatsApp</button>
          <button className="btn btn-secondary" onClick={() => ctx.toast({ title: 'Call started (demo)', body: `Calling ${open.phone}…` })}>Call</button>
        </>}>
          <div className="grid-equal" style={{ marginBottom: 16 }}>
            <div style={{ padding: 14, background: 'var(--surface2)', borderRadius: 'var(--r-inner)' }}><div className="caption">Orders</div><div className="num" style={{ fontSize: 20, fontWeight: 800 }}>{open.orders}</div></div>
            <div style={{ padding: 14, background: 'var(--surface2)', borderRadius: 'var(--r-inner)' }}><div className="caption">Lifetime value</div><div className="num" style={{ fontSize: 20, fontWeight: 800 }}>{inr(open.ltv)}</div></div>
          </div>
          <div className="field"><span className="field-label">Segment</span><Pill bg={segColor[open.segment][0]} fg={segColor[open.segment][1]}>{open.segment}</Pill> <span className="caption">auto from RFM</span></div>
          <div className="field">
            <span className="field-label">Tags</span>
            <div className="row" style={{ flexWrap: 'wrap', marginBottom: 8 }}>
              {open.tags.length ? open.tags.map(t => <span key={t} className="chip static">{t}</span>) : <span className="caption">No tags yet</span>}
            </div>
            <form className="row" onSubmit={e => {
              e.preventDefault();
              if (!tagDraft.trim()) return;
              setCustomers(cs => cs.map(c => c.id === open.id ? { ...c, tags: [...new Set([...c.tags, tagDraft.trim().toLowerCase()])] } : c));
              ctx.toast({ title: 'Tag added', body: `Added “${tagDraft.trim()}” to ${open.name}.` });
              setTagDraft('');
            }}>
              <input className="input" style={{ flex: 1 }} placeholder="Add a tag (e.g. wholesale)" value={tagDraft} onChange={e => setTagDraft(e.target.value)} aria-label="New customer tag" />
              <button className="btn btn-secondary btn-sm" type="submit"><Plus size={14} /> Add</button>
            </form>
          </div>
          <div className="field"><span className="field-label">Consents</span><div className="small muted">WhatsApp: <b>{open.whatsapp ? 'Opted in · 12 Jan 2026' : 'Not given'}</b><br />SMS: Opted in · Email: Opted in</div></div>
          <div className="field">
            <span className="field-label">Recent orders</span>
            {ctx.orders.filter(o => o.customer === open.name).slice(0, 3).map(o => (
              <div key={o.id} className="between" style={{ padding: '8px 0', borderBottom: '1px solid var(--line)' }}>
                <button className="btn btn-ghost btn-sm" style={{ paddingLeft: 0 }} onClick={() => { setOpenId(null); ctx.openOrder(o.id); }}>{o.id}</button>
                <span className="num bold">{inr(o.total)}</span>
                <StatusPill status={o.status} />
              </div>
            ))}
            {ctx.orders.filter(o => o.customer === open.name).length === 0 && <div className="caption">No orders in demo list.</div>}
          </div>
        </Drawer>
      )}

      {addOpen && (
        <Modal title="Add customer" onClose={() => setAddOpen(false)} footer={<><button className="btn btn-secondary" onClick={() => setAddOpen(false)}>Cancel</button><button className="btn btn-primary" onClick={() => { if (!cForm.name.trim() || cForm.phone.replace(/\D/g, '').length < 10) { setCErr('Enter full name and a 10-digit mobile number.'); return; } const nc: Customer = { id: 'c' + Date.now(), name: cForm.name.trim(), city: cForm.city.trim() || 'Pune, MH', phone: cForm.phone.trim(), orders: 0, ltv: 0, lastOrder: 'Never', segment: 'New', whatsapp: true, tags: ['manual'] }; setCustomers(cs => [nc, ...cs]); ctx.toast({ title: 'Customer added', body: nc.name }); setAddOpen(false); setCForm({ name: '', city: 'Pune, MH', phone: '' }); }}>Save customer</button></>}>
          <Field label="Full name"><input className="input" value={cForm.name} onChange={e => { setCForm({ ...cForm, name: e.target.value }); setCErr(''); }} placeholder="e.g. Vikram Joshi" autoFocus /></Field>
          <Field label="WhatsApp mobile" error={cErr || undefined}><input className="input num" value={cForm.phone} onChange={e => { setCForm({ ...cForm, phone: e.target.value }); setCErr(''); }} placeholder="+91 98220 44000" aria-invalid={!!cErr} /></Field>
          <Field label="City"><input className="input" value={cForm.city} onChange={e => setCForm({ ...cForm, city: e.target.value })} /></Field>
        </Modal>
      )}
    </>
  );
}

