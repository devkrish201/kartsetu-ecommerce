import { useState } from 'react';
import { CheckCircle2, CircleDot, FileText, MessageCircle, Plus } from './icons';
import { Field, Modal, Pill } from './ui';
import { IsoLifebuoy } from './illustrations';
import { CountVal } from './Count';
import { StatArt } from './StatArt';
import { PageHead, type Ctx } from './pages2';
import { GuideCards } from './GuideCards';

/* ---------------- Help ---------------- */
export function HelpPage({ ctx }: { ctx: Ctx }) {
  const [ticket, setTicket] = useState(false);
  const [tickets, setTickets] = useState([
    { id: 'TKT-231', subject: 'Payout short by ₹1,240?', status: 'Open', time: '2h ago' },
    { id: 'TKT-198', subject: 'How do I add HSN for Meesho?', status: 'Resolved', time: '3d ago' },
  ]);
  const [subj, setSubj] = useState('');
  const [subjErr, setSubjErr] = useState('');

  return (
    <>
      <PageHead title="Help & support" sub="Docs · WhatsApp support · tickets" art={<IsoLifebuoy size={46} />}>
        <button className="btn btn-wa" onClick={() => ctx.toast({ title: 'WhatsApp support (demo)', body: 'Opens wa.me link in real build. Median first reply: 14 min.' })}><MessageCircle size={16} /> WhatsApp us</button>
        <button className="btn btn-primary" onClick={() => { setTicket(true); setSubjErr(''); }}><Plus size={16} /> New ticket</button>
      </PageHead>

      <div className="metric-band" style={{ marginBottom: 24 }}>
        <div className="metric-cell"><div className="k-head"><span className="row" style={{ gap: 7 }}><StatArt kind="tickets" size={28} />Open tickets</span></div><div className="k-val num" style={{ fontSize: 22 }}><CountVal value={tickets.filter(t => t.status === 'Open').length} /></div><div className="caption">oldest 2 days</div></div>
        <div className="metric-cell"><div className="k-head"><span className="row" style={{ gap: 7 }}><StatArt kind="reply" size={28} />Median first reply</span></div><div className="k-val num" style={{ fontSize: 22 }}><CountVal value={14} suffix=" min" /></div><div className="caption">WhatsApp + in-app</div></div>
        <div className="metric-cell"><div className="k-head"><span className="row" style={{ gap: 7 }}><StatArt kind="hours" size={28} />Support hours</span></div><div className="k-val num" style={{ fontSize: 22 }}>10 AM–7 PM</div><div className="caption">Mon–Sat · IST</div></div>
      </div>

      <GuideCards />

      <section className="region">
        <div className="region-head"><div><h2>Your tickets</h2><div className="caption">Replies arrive on WhatsApp and email</div></div></div>
        {tickets.map(t => (
          <div className="alert-row" key={t.id}>
            <FileText size={18} color="var(--ink2)" />
            <div style={{ flex: 1, minWidth: 0 }}><b className="small">{t.subject}</b><div className="caption">{t.id} · {t.time}</div></div>
            <Pill bg={t.status === 'Open' ? 'var(--warn-bg)' : 'var(--success-bg)'} fg={t.status === 'Open' ? 'var(--warn)' : 'var(--success)'}>{t.status === 'Open' ? <CircleDot size={14} /> : <CheckCircle2 size={14} />} {t.status}</Pill>
          </div>
        ))}
      </section>

      {ticket && (
        <Modal title="New support ticket" onClose={() => setTicket(false)} footer={<><button className="btn btn-secondary" onClick={() => setTicket(false)}>Cancel</button><button className="btn btn-primary" onClick={() => { if (!subj.trim()) { setSubjErr('Add a short subject describing your question.'); return; } setTickets(ts => [{ id: 'TKT-' + Math.floor(Math.random() * 900 + 100), subject: subj.trim(), status: 'Open', time: 'now' }, ...ts]); ctx.toast({ title: 'Ticket created', body: 'We reply within 2 business hours (demo).' }); setTicket(false); setSubj(''); }}>Send ticket</button></>}>
          <Field label="Subject" error={subjErr || undefined}><input className="input" value={subj} onChange={e => { setSubj(e.target.value); setSubjErr(''); }} placeholder="e.g. Payout amount mismatch" autoFocus aria-invalid={!!subjErr} /></Field>
          <Field label="Category"><select className="select"><option>Payments &amp; payouts</option><option>Orders &amp; shipping</option><option>GST &amp; invoices</option><option>Account</option></select></Field>
          <Field label="Message"><textarea className="input" rows={4} placeholder="Describe the issue…" /></Field>
        </Modal>
      )}
    </>
  );
}

