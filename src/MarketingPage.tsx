import { useState } from 'react';
import { BarChart3, Calendar, CheckCircle2, Eye, MessageCircle, Percent, Plus, ShieldCheck, Tag } from './icons';
import { inr, seedCoupons, type Coupon } from './data';
import { Field, Modal, Pill, WhatsAppPreview } from './ui';
import { Funnel } from './charts';
import { IsoChatBubbles } from './illustrations';
import { CountVal } from './Count';
import { StatArt } from './StatArt';
import { TableShell } from './Table';
import { PageHead, type Ctx } from './pages2';

/* ---------------- Marketing ---------------- */
export function MarketingPage({ ctx }: { ctx: Ctx }) {
  const [coupons, setCoupons] = useState<Coupon[]>(seedCoupons);
  const [create, setCreate] = useState(false);
  const [f, setF] = useState({ code: '', type: '10% off', min: '499' });
  const [codeErr, setCodeErr] = useState('');
  const [campSent, setCampSent] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const [bannerText, setBannerText] = useState('Republic Day Sale — up to 40% off');
  const [bannerAccent, setBannerAccent] = useState('ends tonight');
  const [editBanner, setEditBanner] = useState(false);

  return (
    <>
      <PageHead title="Marketing" sub="Discounts, WhatsApp campaigns & storefront banners" art={<IsoChatBubbles size={46} />}>
        <button className="btn btn-primary" onClick={() => { setCreate(true); setCodeErr(''); }}><Plus size={16} /> Create discount</button>
      </PageHead>

      <div className="metric-band" style={{ marginBottom: 24 }}>
        <div className="metric-cell"><div className="k-head"><span className="row" style={{ gap: 7 }}><StatArt kind="codes" size={28} />Active codes</span></div><div className="k-val num" style={{ fontSize: 22 }}><CountVal value={coupons.filter(c => c.status === 'Active').length} /></div><div className="caption">WELCOME10 · FIRSTSHIP</div></div>
        <div className="metric-cell"><div className="k-head"><span className="row" style={{ gap: 7 }}><StatArt kind="read" size={28} />Last campaign read</span></div><div className="k-val num" style={{ fontSize: 22 }}><CountVal value={61} format="pct" /></div><div className="caption">240 carts · opt-in list</div></div>
        <div className="metric-cell"><div className="k-head"><span className="row" style={{ gap: 7 }}><StatArt kind="revenue" size={28} />Revenue attributed</span></div><div className="k-val num" style={{ fontSize: 22 }}><CountVal value={17240} format="inr" /></div><div className="caption">from WhatsApp campaigns</div></div>
      </div>

      <div className="grid-main">
        <TableShell>
          <div style={{ padding: '18px 20px 10px' }}><h2>Discount codes</h2><div className="caption">Usage counts update live in this demo</div></div>
          <div className="tbl-wrap">
            <table className="tbl">
              <thead><tr><th><span className="th-lbl"><Tag size={14} /> Code</span></th><th><span className="th-lbl"><Percent size={14} /> Type</span></th><th><span className="th-lbl"><BarChart3 size={14} /> Used</span></th><th><span className="th-lbl"><Calendar size={14} /> Validity</span></th><th><span className="th-lbl"><ShieldCheck size={14} /> Status</span></th><th style={{ position: 'relative' }}><span className="sr-only">Actions</span></th></tr></thead>
              <tbody>
                {coupons.map(c => (
                  <tr key={c.code}>
                    <td><span className="row" style={{ gap: 8 }}><StatArt kind="codes" size={26} /><span><b>{c.code}</b><div className="caption">Min {inr(c.minOrder)}</div></span></span></td>
                    <td>{c.type}</td>
                    <td>
                      <div className="num small">{c.used}/{c.limit}</div>
                      <div className="progress" style={{ width: 84, marginTop: 4 }}>
                        <i style={{ width: `${Math.min(100, c.used / c.limit * 100)}%`, background: c.status === 'Active' ? 'linear-gradient(90deg,var(--chart-bar-a),var(--brand))' : c.status === 'Scheduled' ? 'var(--info)' : 'var(--line-strong)' }} />
                      </div>
                    </td>
                    <td className="small">{c.validity}</td>
                    <td><Pill bg={c.status === 'Active' ? 'var(--success-bg)' : c.status === 'Scheduled' ? 'var(--info-bg)' : 'var(--surface2)'} fg={c.status === 'Active' ? 'var(--success)' : c.status === 'Scheduled' ? 'var(--info)' : 'var(--ink2)'}>{c.status}</Pill></td>
                    <td><button className="icon-btn quiet" style={{ width: 36, height: 36 }} aria-label={`Preview ${c.code}`} onClick={() => setPreview(c.code)}><Eye size={16} /></button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </TableShell>

        <div className="region-tint">
          <div className="region-head"><div><h2>Abandoned-cart campaign</h2><div className="caption">WhatsApp · 240 carts · opt-in list only</div></div></div>
          <WhatsAppPreview time="11:42 AM">Namaste Priya, your cart is waiting — Kesar Hair Oil ×2. Use <b>WELCOME10</b> for 10% off today.</WhatsAppPreview>
          {campSent ? (
            <>
              <div className="bold small row" style={{ color: 'var(--success)', gap: 6 }}><CheckCircle2 size={16} /> Sent · 61% read · 18 orders attributed ({inr(17240)})</div>
              <div style={{ marginTop: 12 }}><Funnel steps={[{ label: 'Sent', value: 240 }, { label: 'Read', value: 146 }, { label: 'Clicked', value: 58 }, { label: 'Ordered', value: 18 }]} /></div>
            </>
          ) : (
            <button className="btn btn-wa" style={{ width: '100%' }} onClick={() => { setCampSent(true); ctx.toast({ title: 'Campaign sent', body: '240 WhatsApp messages queued (demo).' }); }}><MessageCircle size={16} /> Send campaign</button>
          )}
        </div>
      </div>

      <section className="region" style={{ marginBottom: 0 }}>
        <div className="region-head">
          <div><h2>Storefront banner</h2><div className="caption">Live on your store homepage</div></div>
          <button className="btn btn-secondary btn-sm" onClick={() => setEditBanner(e => !e)}>{editBanner ? 'Done' : 'Edit'}</button>
        </div>
        {editBanner && (
          <div className="grid-equal" style={{ marginBottom: 14 }}>
            <Field label="Headline"><input className="input" value={bannerText} onChange={e => setBannerText(e.target.value)} /></Field>
            <Field label="Highlight text"><input className="input" value={bannerAccent} onChange={e => setBannerAccent(e.target.value)} /></Field>
          </div>
        )}
        <div className="anchor-navy" style={{ padding: '22px 24px', fontWeight: 800, fontSize: 19, letterSpacing: '-0.01em', color: '#fff' }}>
          {bannerText} <span style={{ color: 'var(--amber)' }}>{bannerAccent}</span>
        </div>
      </section>

      {create && (
        <Modal title="Create discount" onClose={() => setCreate(false)} footer={<><button className="btn btn-secondary" onClick={() => setCreate(false)}>Cancel</button><button className="btn btn-primary" onClick={() => { if (!f.code.trim()) { setCodeErr('Enter a discount code (e.g. WELCOME15).'); return; } setCoupons(cs => [{ code: f.code.trim().toUpperCase(), type: f.type, value: f.type, minOrder: Number(f.min) || 0, used: 0, limit: 1000, validity: '31 Dec 2026', status: 'Active' }, ...cs]); ctx.toast({ title: `Code ${f.code.trim().toUpperCase()} created`, body: 'Share it on WhatsApp or your store banner.' }); setCreate(false); setF({ code: '', type: '10% off', min: '499' }); }}>Create code</button></>}>
          <Field label="Code" error={codeErr || undefined}><input className="input" value={f.code} onChange={e => { setF({ ...f, code: e.target.value.toUpperCase() }); setCodeErr(''); }} placeholder="WELCOME15" autoFocus aria-invalid={!!codeErr} /></Field>
          <Field label="Type"><select className="select" value={f.type} onChange={e => setF({ ...f, type: e.target.value })}>{['10% off', '25% off', '₹200 off', 'Free shipping', 'Buy 1 Get 1'].map(t => <option key={t}>{t}</option>)}</select></Field>
          <Field label="Minimum order (₹)"><input className="input num" type="number" value={f.min} onChange={e => setF({ ...f, min: e.target.value })} /></Field>
        </Modal>
      )}

      {preview && (
        <Modal title={`Preview · ${preview}`} onClose={() => setPreview(null)} footer={<button className="btn btn-secondary" onClick={() => setPreview(null)}>Close</button>}>
          <WhatsAppPreview time="now">Use code <b>{preview}</b> on your next Kesar &amp; Co. order. Shop now → kesar.example/shop</WhatsAppPreview>
          <button className="btn btn-wa" style={{ width: '100%' }} onClick={() => { ctx.toast({ title: 'Message sent (demo)', body: `Coupon ${preview} sent to 1 customer.` }); setPreview(null); }}><MessageCircle size={16} /> Send test</button>
        </Modal>
      )}
    </>
  );
}

