import { useEffect, useState } from 'react';
import { AlertTriangle, IndianRupee, ShoppingBag, Store, TrendingUp, Truck, Wallet, Zap } from './icons';
import { CountVal } from './Count';
import { StatArt } from './StatArt';
import { ChannelArt, type ChannelId } from './ChannelArt';
import { Delta } from './ui';
import { DonutChart, HBar } from './charts';
import { IsoAnalyticsBlocks } from './illustrations';
import { TableShell } from './Table';
import { ExportBtn, PageHead, type Ctx } from './pages2';
import './AnalyticsPage.css';

const FUNNEL = [
  { label: 'Sessions', value: 57540 },
  { label: 'Product views', value: 28900 },
  { label: 'Add to cart', value: 6120 },
  { label: 'Checkout', value: 2980 },
  { label: 'Paid orders', value: 1864 },
];

export function AnalyticsPage({ ctx }: { ctx: Ctx }) {
  const [on, setOn] = useState(false);
  useEffect(() => { const r = requestAnimationFrame(() => setOn(true)); return () => cancelAnimationFrame(r); }, []);
  const max = FUNNEL[0].value;
  const convs = FUNNEL.map((s, i) => (i === 0 ? 100 : Math.round((s.value / FUNNEL[i - 1].value) * 100)));
  const worstIdx = convs.indexOf(Math.min(...convs.slice(1)));

  return (
    <>
      <PageHead title="Analytics" sub="Sales · funnel · channels · cohorts" art={<IsoAnalyticsBlocks size={46} />}>
        <ExportBtn name="analytics.csv" rows={[['Channel', 'Revenue ₹', 'Orders', 'Ad spend ₹', 'ROAS', 'Returns'], ['Own store', 848000, 860, 190000, '4.5×', '4.1%'], ['Amazon', 516000, 520, 84000, '6.1×', '7.9%'], ['Flipkart', 296000, 300, 41000, '7.2×', '8.6%'], ['Meesho', 184000, 184, '—', '—', '11.2%']]} />
      </PageHead>

      <div className="metric-band-4">
        <div className="metric-cell"><div className="k-head"><span className="row" style={{ gap: 7 }}><StatArt kind="bestDay" size={28} />Best day</span></div><div className="k-val num"><CountVal value={284600} format="inr" /></div><div className="k-foot"><span className="caption">19 Jan · Republic Day sale</span></div></div>
        <div className="metric-cell"><div className="k-head"><span className="row" style={{ gap: 7 }}><StatArt kind="conversion" size={28} />Conversion</span></div><div className="k-val num"><CountVal value={3.24} format="pct2" /></div><div className="k-foot"><Delta value="0.2pt" good={false} suffix="vs Dec" /></div></div>
        <div className="metric-cell"><div className="k-head"><span className="row" style={{ gap: 7 }}><StatArt kind="topState" size={28} />Top state</span></div><div className="k-val num">Maharashtra <CountVal value={46} suffix="%" /></div><div className="k-foot"><span className="caption">₹8.5L revenue share</span></div></div>
        <div className="metric-cell"><div className="k-head"><span className="row" style={{ gap: 7 }}><StatArt kind="repeat" size={28} />Repeat rate</span></div><div className="k-val num"><CountVal value={31} format="pct" /></div><div className="k-foot"><span className="caption">of paid customers</span></div></div>
      </div>

      <div className="ana-grid">
        <section className="region" style={{ marginBottom: 0 }}>
          <div className="region-head"><div><h2>Checkout funnel</h2><div className="caption">Sessions → paid orders · last 30 days</div></div></div>
          <div>
            {FUNNEL.map((s, i) => {
              const passPct = (s.value / max) * 100;
              const wide = passPct >= 18;
              const lost = i > 0 ? FUNNEL[i - 1].value - s.value : 0;
              return (
                <div className={`af-row${i === worstIdx ? ' af-row-worst' : ''}`} key={s.label}>
                  <div className="af-step">
                    <b className="small">{s.label}</b>
                    {i === worstIdx && <span className="f-chip bad num">Biggest drop</span>}
                    {i === 0 && <div className="caption">100% of sessions</div>}
                  </div>
                  <div className="af-track" role="img" aria-label={`${s.label}: ${s.value.toLocaleString('en-IN')} people, ${Math.round(passPct)}% of sessions${i > 0 ? `, ${convs[i]}% conversion from previous step` : ''}${i === worstIdx ? ' — biggest drop' : ''}`}>
                    <div className="af-lost" style={{ width: on ? `${100 - passPct}%` : 0, transitionDelay: `${i * 70}ms` }} />
                    <div className="af-pass" style={{ width: on ? `${passPct}%` : 0, transitionDelay: `${i * 70}ms` }}>
                      {wide && <span className="num">{s.value.toLocaleString('en-IN')} · {Math.round(passPct)}%</span>}
                    </div>
                    {!wide && <span className="af-outside num" style={{ left: `calc(${passPct}% + 8px)` }}>{s.value.toLocaleString('en-IN')} · {Math.round(passPct)}%</span>}
                  </div>
                  <div className="af-meta">
                    {i > 0 ? <><Delta value={`${convs[i]}%`} good={convs[i] >= 30} /><div className="caption num">−{lost.toLocaleString('en-IN')} lost</div></> : <span className="caption">baseline</span>}
                  </div>
                </div>
              );
            })}
          </div>
          <div className="banner" style={{ margin: '18px 0 0' }}>
            <AlertTriangle size={16} />
            <span style={{ flex: 1 }}><b>Fix first:</b> sticky “Buy” on mobile product pages — 22,780 sessions leak at Product → Cart. At 30% cart rate that’s ~₹1.9L/month.</span>
            <button className="btn btn-secondary btn-sm" onClick={() => ctx.toast({ title: 'Experiment created (demo)', body: 'Sticky Buy on mobile PDP · starts tomorrow, measure cart rate for 7 days.' })}><Zap size={14} /> Create test</button>
          </div>
        </section>

        <div className="region-tint ana-side">
          <div className="region-head"><div><h2>Sales by channel</h2><div className="caption">Revenue share · hover or focus a channel</div></div></div>
          <DonutChart totalLabel="₹18.4L" totalSub="net revenue" segments={[
            { label: 'Own store', pct: 46, color: 'var(--ch-own)', value: '₹8.5L' },
            { label: 'Amazon', pct: 28, color: 'var(--ch-amz)', value: '₹5.2L' },
            { label: 'Flipkart', pct: 16, color: 'var(--ch-flp)', value: '₹2.9L' },
            { label: 'Meesho', pct: 10, color: 'var(--ch-msh)', value: '₹1.8L' },
          ]} />
          <div className="small bold" style={{ marginTop: 18, marginBottom: 10, borderTop: '1px solid var(--line)', paddingTop: 14 }}>Top states</div>
          <div>
            <HBar label="Maharashtra · ₹8.5L" value={46} max={46} display="46%" color="var(--state-1)" />
            <HBar label="Karnataka · ₹3.1L" value={17} max={46} display="17%" color="var(--state-2)" />
            <HBar label="Delhi NCR · ₹2.2L" value={12} max={46} display="12%" color="var(--state-3)" />
            <HBar label="Tamil Nadu · ₹1.7L" value={9} max={46} display="9%" color="var(--state-4)" />
          </div>
        </div>
      </div>

      <TableShell>
        <div style={{ padding: '18px 20px 10px' }}><h2>Channel performance</h2><div className="caption">Ad spend returns — “—” means no ads run, not zero</div></div>
        <div className="tbl-wrap">
          <table className="tbl tbl-wide">
            <thead><tr><th><span className="th-lbl"><Store size={14} /> Channel</span></th><th><span className="th-lbl"><IndianRupee size={14} /> Revenue</span></th><th><span className="th-lbl"><ShoppingBag size={14} /> Orders</span></th><th><span className="th-lbl"><Wallet size={14} /> Ad spend</span></th><th><span className="th-lbl"><TrendingUp size={14} /> ROAS</span></th><th><span className="th-lbl"><Truck size={14} /> Returns</span></th></tr></thead>
            <tbody>
              {([
                { id: 'storefront', name: 'Own store', rev: 848000, orders: 860, spend: 190000, roas: '4.5×', ret: '4.1%', retNum: 4.1 },
                { id: 'amazon', name: 'Amazon', rev: 516000, orders: 520, spend: 84000, roas: '6.1×', ret: '7.9%', retNum: 7.9 },
                { id: 'flipkart', name: 'Flipkart', rev: 296000, orders: 300, spend: 41000, roas: '7.2×', ret: '8.6%', retNum: 8.6 },
                { id: 'meesho', name: 'Meesho', rev: 184000, orders: 184, spend: null, roas: '—', ret: '11.2%', retNum: 11.2 },
              ] as { id: ChannelId; name: string; rev: number; orders: number; spend: number | null; roas: string; ret: string; retNum: number }[]).map((r, ri) => (
                <tr key={r.id} className="clickable an-ch-row" tabIndex={0} onClick={() => ctx.navigate('channels')} onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); ctx.navigate('channels'); } }}>
                  <td><span className="row" style={{ gap: 10 }}><ChannelArt id={r.id} size={34} /><b>{r.name}</b></span></td>
                  <td className="num"><CountVal value={r.rev} format="inr" /><span className="an-share" aria-hidden="true"><span style={{ width: `${Math.round(r.rev / 848000 * 100)}%`, animationDelay: `${ri * 90}ms` }} /></span></td>
                  <td className="num"><CountVal value={r.orders} format="num" /></td>
                  <td className="num">{r.spend !== null ? <CountVal value={r.spend} format="inr" /> : <span className="muted">—</span>}</td>
                  <td>{r.roas === '—'
                    ? <span className="pill" style={{ background: 'var(--surface2)', color: 'var(--ink3)' }}>No ads</span>
                    : <span className="pill num" style={r.retNum >= 0 && parseFloat(r.roas) >= 6 ? { background: 'var(--success-bg)', color: 'var(--success)' } : { background: 'var(--warn-bg)', color: 'var(--warn)' }}><TrendingUp size={12} /> {r.roas}</span>}</td>
                  <td className="num"><span className="an-ret-dot" aria-hidden="true" style={{ background: r.retNum <= 5 ? 'var(--success)' : r.retNum <= 9 ? 'var(--warn)' : 'var(--danger)' }} />{r.ret}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </TableShell>
    </>
  );
}
