import { useState } from 'react';
import { Check, ChevronRight } from './icons';
import { IsoGstSeal, IsoProductBox, IsoTruckRoute } from './illustrations';
import './GuideCards.css';

const GUIDES = [
  {
    id: 'start', title: 'Getting started', desc: 'Set up store, GST & payments in 10 minutes', Art: IsoProductBox,
    steps: ['Add your GSTIN — legal name auto-fetched', 'Connect Razorpay for UPI payouts', 'Link Amazon / Flipkart / Meesho — stock syncs both ways'],
  },
  {
    id: 'gst', title: 'GST & invoices', desc: 'GSTR-1, credit notes, Tally export', Art: IsoGstSeal,
    steps: ['Every order carries HSN + GST split automatically', 'Month-end: one-click GSTR-1 pack (Excel/CSV)', 'Credit notes for returns, CA-ready formats'],
  },
  {
    id: 'ship', title: 'Shipping & RTO', desc: 'Zones, AWB, COD remittance', Art: IsoTruckRoute,
    steps: ['Set zone rates per weight slab in Shipping', 'Bulk AWB labels with the 4 PM pickup window', 'RTO queue: QC → restock in two clicks'],
  },
];

/** Illustrated guide cards — 3D art per topic, expandable steps with a real completion checklist. */
export function GuideCards() {
  const [openId, setOpenId] = useState<string | null>(null);
  const [done, setDone] = useState<Set<string>>(new Set());
  const toggleStep = (key: string) => setDone(prev => {
    const next = new Set(prev);
    if (next.has(key)) next.delete(key); else next.add(key);
    return next;
  });

  return (
    <div className="guides" style={{ marginBottom: 24 }}>
      {GUIDES.map(g => {
        const open = openId === g.id;
        const doneCount = g.steps.filter((_, i) => done.has(`${g.id}-${i}`)).length;
        return (
          <article className="guide-card" key={g.id}>
            <button type="button" className="guide-head" aria-expanded={open} onClick={() => setOpenId(open ? null : g.id)}>
              <span className="guide-art" aria-hidden="true"><g.Art size={44} /></span>
              <span className="guide-titles">
                <b>{g.title}</b>
                <span className="sub small">{g.desc}</span>
              </span>
              <ChevronRight size={18} className={`arrow-shift guide-chev${open ? ' open' : ''}`} aria-hidden />
            </button>
            {open && (
              <div className="guide-body">
                <div className="guide-progress" role="progressbar" aria-valuemin={0} aria-valuemax={g.steps.length} aria-valuenow={doneCount} aria-label={`${g.title}: ${doneCount} of ${g.steps.length} steps done`}>
                  <span className="guide-progress-fill" style={{ width: `${(doneCount / g.steps.length) * 100}%` }} />
                </div>
                <ul className="guide-steps">
                  {g.steps.map((s, i) => {
                    const key = `${g.id}-${i}`;
                    const isDone = done.has(key);
                    return (
                      <li key={key}>
                        <label className={`guide-step${isDone ? ' done' : ''}`}>
                          <input type="checkbox" checked={isDone} onChange={() => toggleStep(key)} aria-label={s} />
                          <span className="guide-box" aria-hidden="true">{isDone && <Check size={12} strokeWidth={3} />}</span>
                          <span>{s}</span>
                        </label>
                      </li>
                    );
                  })}
                </ul>
                <div className="caption">{doneCount === g.steps.length ? 'All steps done — nice work.' : `${doneCount} of ${g.steps.length} steps done`}</div>
              </div>
            )}
          </article>
        );
      })}
    </div>
  );
}
