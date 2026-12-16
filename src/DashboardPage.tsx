import { useEffect, useRef, useState, type ComponentType } from 'react';
import {
  ArrowUpRight, Calendar, Check, ChevronRight, Clock, Download, IndianRupee,
  MessageCircle, Package, Plus, ShieldCheck, ShoppingBag, Truck, Users, Wallet,
  type IconProps,
} from './icons';
import { inr, type Order, type Product } from './data';
import { Delta, LiveDot, SkeletonRows, StatusPill } from './ui';
import { ProductArt } from './ProductArt';
import { DonutChart, RadialProgress, RevenueChart, Sparkline } from './charts';
import { IsoCoins, IsoDashboardBadge } from './illustrations';
import { TableShell } from './Table';
import { StatArt } from './StatArt';
import './DashboardPage.css';

export interface SupportKpi { label: string; value: string; delta: string; good: boolean; foot: string }
export interface FeedItem { id: number; time: string; label: string; sub: string }
export interface ChartSlice { values: number[]; orders: number[]; start: number; highlight: number }

export function DashboardPage({ rangeCompare, heroVal, supportKpis, chart, refreshing, feed, orders, products, lowCount, newCount, onNavigate, onOpenOrder, onExportReport, onSchedule }: {
  rangeCompare: string;
  heroVal: number;
  supportKpis: SupportKpi[];
  chart: ChartSlice;
  refreshing: boolean;
  feed: FeedItem[];
  orders: Order[];
  products: Product[];
  lowCount: number;
  newCount: number;
  onNavigate: (p: string) => void;
  onOpenOrder: (id: string) => void;
  onExportReport: () => void;
  onSchedule: () => void;
}) {
  const rtoCount = orders.filter(o => o.status === 'Returned').length;
  const topProducts = [...products].sort((a, b) => b.revenue - a.revenue).filter(p => p.revenue > 0).slice(0, 4);
  const topMax = topProducts[0]?.revenue ?? 1;
  // Live activity stream: demo events append on a timer (newest first), capped.
  const [extraFeed, setExtraFeed] = useState<FeedItem[]>([]);
  const liveIdx = useRef(0);
  const liveFeed = [...extraFeed, ...feed].slice(0, 8);
  useEffect(() => {
    const pool: FeedItem[] = [
      { id: 901, time: 'Just now', label: 'COD confirmed on WhatsApp', sub: 'Indore · ₹1,199' },
      { id: 902, time: 'Just now', label: 'Order paid via UPI', sub: '₹649 · #10485' },
      { id: 903, time: 'Just now', label: 'Label printed · Delhivery', sub: 'AWB 771209412' },
    ];
    const t = setInterval(() => {
      if (liveIdx.current >= pool.length) { clearInterval(t); return; }
      const item = pool[liveIdx.current];
      liveIdx.current += 1;
      setExtraFeed(prev => [item, ...prev].slice(0, 3));
    }, 14000);
    return () => clearInterval(t);
  }, []);
  const feedMeta = (label: string): { Icon: ComponentType<IconProps>; bg: string; fg: string } =>
    label.includes('Label') || label.includes('picked') ? { Icon: Truck, bg: 'var(--info-bg)', fg: 'var(--info)' }
      : label.includes('Payout') || label.includes('Refund') ? { Icon: Wallet, bg: 'var(--violet-bg)', fg: 'var(--violet)' }
        : label.includes('Stock') ? { Icon: Package, bg: 'var(--warn-bg)', fg: 'var(--warn)' }
          : label.includes('COD') || label.includes('Campaign') ? { Icon: MessageCircle, bg: 'var(--success-bg)', fg: 'var(--success)' }
            : { Icon: Check, bg: 'var(--success-bg)', fg: 'var(--success)' };
  return (
    <>
      <div className="page-head">
        <div className="row" style={{ gap: 14 }}>
          <IsoDashboardBadge size={46} />
          <div>
            <h1 className="h1">Good morning, Aarav</h1>
            <div className="sub" style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginTop: 4 }}>
              <span>Kesar &amp; Co. · Tue 21 Jan 2026 · {rangeCompare}</span>
              <span className="pill" style={{ background: 'var(--success-bg)', color: 'var(--success)', borderColor: 'color-mix(in srgb,var(--success) 30%,transparent)' }}><ShieldCheck size={14} /> GSTIN Verified</span>
            </div>
          </div>
        </div>
        <div className="row">
          <button className="btn btn-secondary hide-m" onClick={onSchedule}><Calendar size={16} /> Schedule</button>
          <button className="btn btn-primary" onClick={onExportReport}><Download size={16} /> Export report</button>
        </div>
      </div>

      {/* Command hero: net revenue + January goal ring in one navy anchor */}
      <div className="anchor-navy dash-hero">
        <div aria-hidden style={{ position: 'absolute', inset: 0, background: 'radial-gradient(340px 200px at 88% 0%,rgb(245 158 11/.16),transparent 65%)', pointerEvents: 'none' }} />
        <button type="button" className="dash-hero-main" onClick={() => onNavigate('analytics')}>
          <div className="k-head">
            <span>Net revenue</span>
            <div className="row" style={{ gap: 6 }}>
              <Sparkline data={[12, 15, 14, 18, 17, 21, 24]} color="var(--amber-bright)" w={104} h={34} label="Net revenue trend rising, up 12.4%" />
              <IsoCoins size={34} />
            </div>
          </div>
          <div className="k-val num"><span className="rs">₹</span>{Math.round(heroVal).toLocaleString('en-IN')}</div>
          <div className="dash-hero-foot">
            <span className="row" style={{ gap: 8 }}><Delta value="12.4%" good suffix="prev 30d" /><ChevronRight size={14} className="arrow-shift" color="var(--sidebar-mut)" /></span>
            <span className="caption">After refunds &amp; discounts</span>
          </div>
        </button>
        <div className="dash-hero-goal">
          <div className="between" style={{ width: '100%', marginBottom: 4 }}>
            <span className="bold small" style={{ color: '#fff' }}>January goal</span>
            <span className="pill" style={{ background: 'var(--success-bg)', color: 'var(--success)' }}><Check size={14} /> On track</span>
          </div>
          <RadialProgress pct={73.7} timeAt={21 / 31} size={142} centerValue="73.7%" centerSub="" label="January goal 73.7 percent complete, ahead of pace" />
          <div className="caption" style={{ color: 'var(--sidebar-hero-mut)', marginTop: 6, textAlign: 'center' }}>₹18.42L of ₹25L · 10 days left</div>
          <div className="between small" style={{ width: '100%', marginTop: 8 }}>
            <span style={{ color: 'var(--chart-hot-a)', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: 4 }}><ArrowUpRight size={14} /> +6 pts ahead of pace</span>
            <span style={{ color: 'var(--sidebar-hero-mut)' }}>Needs <b className="num" style={{ color: '#fff' }}>₹66k/day</b></span>
          </div>
        </div>
      </div>

      {/* Metrics + exception strip fused into one band */}
      <div className="dash-band">
        <div className="metric-band" style={{ border: 0 }} role="group" aria-label="Key store metrics">
          {supportKpis.map(k => (
            <button type="button" className="metric-cell clickable kpi" key={k.label} onClick={() => onNavigate('analytics')}>
              <div className="k-head"><span className="row" style={{ gap: 7 }}><StatArt kind={k.label === 'Orders' ? 'orders' : k.label === 'Conversion rate' ? 'conversion' : 'aov'} size={28} />{k.label}</span><ChevronRight size={14} className="arrow-shift" /></div>
              <div className="k-val num">{k.value}</div>
              <div className="k-foot"><Delta value={k.delta} good={k.good} suffix="prev 30d" /></div>
              <div className="caption" style={{ marginTop: 6 }}>{k.foot}</div>
            </button>
          ))}
        </div>
        <div className="dash-risk">
          <div className="row" style={{ gap: 8 }}><LiveDot warn /><b className="small" style={{ color: 'var(--warn)' }}>RTO 6.8%</b></div>
          <div className="caption" style={{ marginTop: 4 }}>COD above ₹2,000 drives most returns — try ₹199 partial-COD</div>
          <div className="caption num" style={{ marginTop: 8 }}>Refund rate <b style={{ color: 'var(--ink)' }}>2.1%</b> · Repeat <b style={{ color: 'var(--ink)' }}>31%</b> · ROAS <b style={{ color: 'var(--ink)' }}>4.2×</b></div>
        </div>
      </div>

      <div className="grid-main">
        <section className="region" style={{ marginBottom: 0 }}>
          <div className="region-head">
            <div><h2>Daily revenue</h2><div className="caption">{chart.start}–{chart.start + chart.values.length - 1} Jan · hover or Tab through days</div></div>
            <Delta value="12.4%" good />
          </div>
          {refreshing ? <SkeletonRows rows={4} /> : <RevenueChart values={chart.values} orders={chart.orders} start={chart.start} highlight={chart.highlight} />}
          <div className="region-tint" style={{ marginTop: 18 }}>
            <div className="between small" style={{ marginBottom: 8 }}><span className="bold">Orders by device</span><span className="caption">Mobile-first buyers</span></div>
            <div style={{ display: 'flex', height: 10, borderRadius: 99, overflow: 'hidden', gap: 3 }} role="img" aria-label="Orders by device: Mobile 78 percent, Desktop 17 percent, Tablet 5 percent">
              <div style={{ width: '78%', background: 'linear-gradient(90deg,var(--chart-bar-a),var(--brand))' }} />
              <div style={{ width: '17%', background: 'linear-gradient(90deg,var(--line-strong),var(--sidebar))' }} />
              <div style={{ width: '5%', background: 'linear-gradient(90deg,var(--amber-bright),var(--accent))' }} />
            </div>
            <div className="between caption num" style={{ marginTop: 8, flexWrap: 'wrap' }}>
              <span className="row" style={{ gap: 5 }}><span className="pdot" style={{ width: 8, height: 8, borderRadius: 99, background: 'var(--brand)' }} />Mobile <b style={{ color: 'var(--ink)' }}>78%</b></span>
              <span className="row" style={{ gap: 5 }}><span className="pdot" style={{ width: 8, height: 8, borderRadius: 99, background: 'var(--sidebar)' }} />Desktop <b style={{ color: 'var(--ink)' }}>17%</b></span>
              <span className="row" style={{ gap: 5 }}><span className="pdot" style={{ width: 8, height: 8, borderRadius: 99, background: 'var(--accent)' }} />Tablet <b style={{ color: 'var(--ink)' }}>5%</b></span>
            </div>
          </div>
        </section>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <section className="region" style={{ marginBottom: 0, paddingTop: 18 }}>
            <div className="region-head" style={{ marginBottom: 8 }}>
              <div className="row" style={{ gap: 8 }}><LiveDot warn /><h2>Needs attention</h2></div>
              <span className="pill" style={{ background: 'var(--warn-bg)', color: 'var(--warn)' }}>{lowCount + newCount + rtoCount} items</span>
            </div>
            <div className="alert-row"><span className="alert-ic" style={{ background: 'var(--warn-bg)', color: 'var(--warn)' }}><Package size={18} /></span><div style={{ flex: 1, minWidth: 0 }}><b className="small">{lowCount} SKUs low on stock</b><div className="caption">Lip Balm (9) · Face Wash (18)</div></div><button className="btn btn-secondary btn-sm" onClick={() => onNavigate('inventory')}><Plus size={14} /> Restock</button></div>
            <div className="alert-row"><span className="alert-ic" style={{ background: 'var(--info-bg)', color: 'var(--info)' }}><ShoppingBag size={18} /></span><div style={{ flex: 1, minWidth: 0 }}><b className="small">{newCount} new order(s) to confirm</b><div className="caption">COD orders need a WhatsApp ping</div></div><button className="btn btn-secondary btn-sm" onClick={() => onNavigate('orders')}><Check size={14} /> Confirm</button></div>
            <div className="alert-row"><span className="alert-ic" style={{ background: 'var(--violet-bg)', color: 'var(--violet)' }}><Truck size={18} /></span><div style={{ flex: 1, minWidth: 0 }}><b className="small">{rtoCount} RTO to inspect</b><div className="caption">Pune WH QC queue</div></div><button className="btn btn-secondary btn-sm" onClick={() => onNavigate('shipping')}><Truck size={14} /> Inspect</button></div>
          </section>
          <div className="region-tint">
            <div className="region-head" style={{ marginBottom: 12 }}><div><h2>Channel mix</h2><div className="caption">Revenue share · 30 days · hover or focus</div></div></div>
            <DonutChart totalLabel="₹18.4L" totalSub="net revenue" segments={[
              { label: 'Own store', pct: 46, color: 'var(--ch-own)', value: '₹8.5L' },
              { label: 'Amazon', pct: 28, color: 'var(--ch-amz)', value: '₹5.2L' },
              { label: 'Flipkart', pct: 16, color: 'var(--ch-flp)', value: '₹2.9L' },
              { label: 'Meesho', pct: 10, color: 'var(--ch-msh)', value: '₹1.8L' },
            ]} />
          </div>
        </div>
      </div>

      <div className="grid-main">
        <TableShell>
          <div className="between" style={{ padding: '18px 20px 10px' }}>
            <div><h2>Recent orders</h2><div className="caption">Click any row to ship, message or download invoice</div></div>
            <button className="btn btn-ghost btn-sm" onClick={() => onNavigate('orders')}>View all <ChevronRight size={14} className="arrow-shift" /></button>
          </div>
          <div className="tbl-wrap">
            <table className="tbl">
              <thead><tr><th><span className="th-lbl"><ShoppingBag size={14} /> Order</span></th><th><span className="th-lbl"><Users size={14} /> Customer</span></th><th><span className="th-lbl"><Wallet size={14} /> Payment</span></th><th><span className="th-lbl"><IndianRupee size={14} /> Amount</span></th><th><span className="th-lbl"><ShieldCheck size={14} /> Status</span></th><th style={{ position: 'relative' }}><span className="sr-only">Actions</span></th></tr></thead>
              <tbody>
                {orders.slice(0, 6).map(o => (
                  <tr key={o.id} className="clickable dash-ord-row" tabIndex={0} onClick={() => onOpenOrder(o.id)} onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onOpenOrder(o.id); } }}>
                    <td><div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <span className="dash-ord-tile" aria-hidden="true">{o.customer.split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase()}</span>
                      <span><div className="bold">{o.id}</div><div className="caption">{o.date}</div></span>
                    </div></td>
                    <td><div className="bold small">{o.customer}</div><div className="caption">{o.city} · {o.items.length} item{o.items.length > 1 ? 's' : ''}</div></td>
                    <td>{o.payment === 'COD'
                      ? <span className="pill" style={{ background: 'var(--warn-bg)', color: 'var(--warn)', borderColor: 'color-mix(in srgb,var(--warn) 35%,transparent)' }}><Clock size={14} /> COD {inr(o.total)}</span>
                      : <span className="pill" style={{ background: 'var(--success-bg)', color: 'var(--success)' }}><Check size={14} strokeWidth={2.5} /> {o.payment}</span>}</td>
                    <td className="num bold">{inr(o.total)}</td>
                    <td>{o.status === 'New' && <span className="dash-new-dot" aria-hidden="true" />}<StatusPill status={o.status} /></td>
                    <td className="muted"><ChevronRight size={16} className="dash-row-arrow" /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </TableShell>
        <section className="region" style={{ marginBottom: 0, paddingTop: 18 }}>
          <div className="region-head" style={{ marginBottom: 8 }}><h2>Top products</h2><button className="btn btn-ghost btn-sm" onClick={() => onNavigate('products')}>All <ChevronRight size={14} className="arrow-shift" /></button></div>
          {topProducts.map((p, i) => (
            <div className="dash-prod" key={p.id} role="button" tabIndex={0} onClick={() => onNavigate('products')} onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onNavigate('products'); } }}>
              <span className="dash-rank num" aria-hidden="true" style={i < 3 ? { color: 'var(--brand)' } : undefined}>{String(i + 1).padStart(2, '0')}</span>
              <ProductArt sku={p.sku} name={p.name} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <b className="small">{p.name}</b>
                <div className="caption num">{p.units} units</div>
                <div className="dash-share" aria-hidden="true"><span style={{ width: `${Math.round(p.revenue / topMax * 100)}%`, animationDelay: `${i * 90}ms` }} /></div>
              </div>
              <b className="num small">{inr(p.revenue)}</b>
            </div>
          ))}
        </section>
      </div>

      <section className="region" style={{ marginBottom: 0 }}>
        <div className="region-head">
          <div>
            <div className="row" style={{ gap: 8 }}><LiveDot /><h2>Today so far</h2></div>
            <div className="caption">Live store activity stream (demo events)</div>
          </div>
          <span className="caption num">{liveFeed.length} events today</span>
        </div>
        <div className="dash-track-wrap">
          <div className="dash-track" role="img" aria-label={`Today's delivery flow: ${[...liveFeed].slice(0, 5).reverse().map(f => f.label).join(', ')}`}>
            <div className="dash-track-line" aria-hidden="true" />
            <span className="dash-truck" aria-hidden="true"><Truck size={26} /></span>
            {[...liveFeed].slice(0, 5).reverse().map((f, i, arr) => {
              const meta = feedMeta(f.label);
              const FIcon = meta.Icon;
              return <span key={f.id} className={`dash-node${i === arr.length - 1 ? ' dash-node-last' : ''}`} aria-hidden="true" style={{ left: `${6 + i * (88 / Math.max(1, arr.length - 1))}%`, background: meta.bg, color: meta.fg }}><FIcon size={18} /></span>;
            })}
          </div>
          <div className="dash-track-cards">
            {[...liveFeed].slice(0, 5).reverse().map(f => (
              <div className="dash-track-card" key={f.id}>
                <div className="caption num">{f.time}</div>
                <b className="small">{f.label}</b>
                <div className="caption">{f.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
