import { useState } from 'react';
import { Check, MessageCircle, Sparkles, Star } from './icons';
import { Avatar } from './ui';
import { ProductArt } from './ProductArt';
import './ReviewsPage.css';

const REV_SKU: Record<string, string> = {
  'Kesar Hair Oil': 'KC-HO-001',
  'Vitamin C Serum': 'KC-SR-007',
  'Lip Balm': 'KC-LB-021',
};
import { IsoStarCluster } from './illustrations';
import { CountVal } from './Count';
import { SegBar } from './SegBar';
import { StatArt } from './StatArt';
import { TableShell } from './Table';
import { PageHead, type Ctx } from './pages2';

/* ---------------- Reviews ---------------- */
interface Review { id: number; name: string; product: string; stars: number; text: string; time: string; replied: boolean; photos: number; reply?: string }
const seedReviews: Review[] = [
  { id: 1, name: 'Priya Nair', product: 'Kesar Hair Oil', stars: 5, text: 'Hair fall visibly less in 3 weeks. Smells like a salon spa!', time: '2 days ago', replied: false, photos: 2 },
  { id: 2, name: 'Rahul Verma', product: 'Vitamin C Serum', stars: 4, text: 'Good glow after 10 days. Bottle could be bigger for the price.', time: '4 days ago', replied: true, photos: 0, reply: 'Thanks Rahul! 50ml size launches next month.' },
  { id: 3, name: 'Spam Bot XYZ', product: 'Lip Balm', stars: 1, text: 'BUY NOW cheap followers visit…', time: 'flagged', replied: false, photos: 0 },
];
export function ReviewsPage({ ctx }: { ctx: Ctx }) {
  const [reviews, setReviews] = useState(seedReviews);
  const [drafts, setDrafts] = useState<Record<number, string>>({});
  const [rseg, setRseg] = useState('All');
  const shownReviews = reviews.filter(r => rseg === 'All' || (rseg === 'Unanswered' ? !r.replied : r.replied));

  return (
    <>
      <PageHead title="Reviews" sub="Reply fast · lift conversion ~9%" art={<IsoStarCluster size={46} />} />
      <div className="metric-band-4" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
        <div className="metric-cell"><div className="k-head"><span className="row" style={{ gap: 7 }}><StatArt kind="rating" size={28} />Average rating</span></div><div className="k-val num row" style={{ gap: 6 }}><CountVal value={4.6} format="rating" /> <Star size={18} fill="var(--amber)" color="var(--amber)" aria-hidden /></div><div className="caption">1,284 reviews all-time</div></div>
        <div className="metric-cell"><div className="k-head"><span className="row" style={{ gap: 7 }}><StatArt kind="photos" size={28} />With photos</span></div><div className="k-val num"><CountVal value={31} format="pct" /></div><div className="caption">converts 2× better</div></div>
      </div>
      <SegBar
        noun="reviews"
        total={reviews.length}
        active={rseg}
        onSelect={setRseg}
        segments={[
          { key: 'Unanswered', label: 'Unanswered', count: reviews.filter(r => !r.replied).length, bg: 'var(--warn-bg)', fg: 'var(--warn)' },
          { key: 'Answered', label: 'Answered', count: reviews.filter(r => r.replied).length, bg: 'var(--success-bg)', fg: 'var(--success)' },
        ]}
        right={<>Oldest unanswered · 2 days</>}
      />
      <TableShell>
        {shownReviews.map((r, idx) => (
          <div key={r.id} style={{ padding: '18px 20px', borderTop: idx > 0 ? '1px solid var(--line)' : 'none' }}>
          <div className="between">
            <div className="row" style={{ gap: 10 }}><Avatar name={r.name} size={30} className="sm" /><div><b>{r.name}</b><div className="caption">{r.product} · {r.time}</div></div><ProductArt sku={REV_SKU[r.product] ?? 'KC-HO-001'} name={r.product} size={38} /></div>
            <span className="row" style={{ gap: 2 }} role="img" aria-label={`${r.stars} out of 5 stars`}>{[0, 1, 2, 3, 4].map(i => <Star key={i} size={14} strokeWidth={1.5} color="var(--accent)" fill={i < r.stars ? 'var(--accent)' : 'none'} />)}</span>
          </div>
          <p style={{ margin: '10px 0' }}>{r.text}</p>
          {r.photos > 0 && (
            <div className="rev-photos" aria-label={`${r.photos} customer photos`}>
              {Array.from({ length: r.photos }).map((_, i) => (
                <span key={i} className="rev-photo" role="img" aria-label={`Customer photo ${i + 1} of ${r.photos} — ${r.product}`}>
                  <ProductArt sku={REV_SKU[r.product] ?? 'KC-HO-001'} name={r.product} size={42} />
                </span>
              ))}
            </div>
          )}
          {r.replied ? (
            <div className="banner" style={{ margin: '12px 0 0', background: 'var(--surface2)', borderColor: 'var(--line)', color: 'var(--ink2)' }}>
              <MessageCircle size={16} /><span><b>Your reply:</b> {r.reply}</span>
            </div>
          ) : (
            <div className="row" style={{ marginTop: 12, flexWrap: 'wrap' }}>
              <Avatar name="Aarav Mehta" size={32} />
              <input className="input" style={{ flex: '1 1 220px' }} placeholder="Write a reply…" value={drafts[r.id] ?? ''} onChange={e => setDrafts(d => ({ ...d, [r.id]: e.target.value }))} aria-label={`Reply to ${r.name}`} />
              <div className="row">
                <button className="btn btn-secondary" onClick={() => {
                  const text = r.stars >= 4
                    ? `Thank you ${r.name.split(' ')[0]}! We’re glad ${r.product} worked well for you.`
                    : `Hi ${r.name.split(' ')[0]}, we’ve flagged this review for moderation.`;
                  setDrafts(d => ({ ...d, [r.id]: text }));
                  ctx.toast({ title: 'AI draft inserted', body: 'Review or edit the reply box, then publish.' });
                }}><Sparkles size={14} /> AI draft</button>
                <button className="btn btn-primary" onClick={() => {
                  const t = (drafts[r.id] ?? '').trim();
                  if (!t) { ctx.toast({ title: 'Type a reply first', kind: 'error' }); return; }
                  setReviews(rs => rs.map(x => x.id === r.id ? { ...x, replied: true, reply: t } : x));
                  ctx.toast({ title: 'Reply published', body: `Replied to ${r.name}.` });
                }}><Check size={14} /> Publish</button>
              </div>
            </div>
          )}
          </div>
        ))}
      </TableShell>
    </>
  );
}

