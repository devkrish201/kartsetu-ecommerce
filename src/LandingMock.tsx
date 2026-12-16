import { useState, type ComponentType } from 'react';
import {
  ArrowDownRight, ArrowUpRight, BarChart3, Bell, Boxes, Download, LayoutGrid,
  Megaphone, Package, Search, ShieldCheck, ShoppingBag, Star, Users, Wallet, Zap,
  type IconProps,
} from './icons';
import { RevenueChart, Sparkline } from './charts';
import { inr, ordersPerDay, revenueValues, seedOrders, statusMeta } from './data';

const NAVM: [ComponentType<IconProps>, string, boolean][] = [
  [LayoutGrid, 'Dashboard', true], [ShoppingBag, 'Orders', false], [Package, 'Products', false], [Boxes, 'Inventory', false],
  [Users, 'Customers', false], [Megaphone, 'Marketing', false], [Star, 'Reviews', false], [Zap, 'Automations', false],
  [Wallet, 'Finance', false], [BarChart3, 'Analytics', false],
];
const KPIS: [string, string, string, boolean][] = [
  ['Orders', '1,864', '8.1%', true],
  ['Conversion', '3.24%', '0.2pt', false],
  ['Avg order value', '₹988', '3.9%', true],
];

const FIN_ROWS: [string, string, number, string][] = [
  ['Gross sales (Jan)', '₹21,90,400', 100, 'var(--chart-bar-a)'],
  ['Marketplace + gateway fees', '−₹1,28,540', 24, 'var(--warn)'],
  ['TDS @ 1%', '−₹21,904', 8, 'var(--info)'],
  ['Refunds & returns', '−₹46,210', 14, 'var(--danger)'],
  ['Net paid', '₹19,93,746', 91, 'var(--brand)'],
];

export function DashboardMock() {
  const [tab, setTab] = useState<'Dashboard' | 'Orders' | 'Finance'>('Dashboard');
  return (
    <div className="lp-mock" role="region" aria-label="Interactive preview of KartSetu — switch between Dashboard, Orders and Finance views">
      <div className="lp-urlbar">
        <span style={{ display: 'flex', gap: 6 }} aria-hidden>
          <span style={{ width: 10, height: 10, borderRadius: 99, background: 'var(--danger)' }} />
          <span style={{ width: 10, height: 10, borderRadius: 99, background: 'var(--amber)' }} />
          <span style={{ width: 10, height: 10, borderRadius: 99, background: 'var(--success)' }} />
        </span>
        <span className="lp-url num">app.kartsetu.example/overview</span>
        <span className="hide-m" style={{ width: 52 }} />
      </div>
      <div style={{ display: 'flex' }}>
        <div className="hide-m lp-mock-side" aria-hidden="true" style={{ width: 168, flex: 'none', background: 'var(--sidebar)', color: 'var(--sidebar-ink-2)', padding: '16px 12px', display: 'flex', flexDirection: 'column', gap: 2 }}>
          <div style={{ color: '#fff', fontWeight: 800, fontSize: 13.5, padding: '2px 8px 12px', display: 'flex', gap: 8, alignItems: 'center' }}>
            <span style={{ width: 22, height: 22, borderRadius: 6, background: 'var(--sidebar-card)', border: '1px solid var(--sidebar-border)', display: 'grid', placeItems: 'center' }} aria-hidden>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--amber)" strokeWidth="2" strokeLinecap="round"><path d="M3 17c3-6 6-9 9-9s6 3 9 9" /><path d="M6 17c2-3.6 4-5.4 6-5.4s4 1.8 6 5.4" /><path d="M2 20.5h20" strokeDasharray="3 2" /></svg>
            </span>KartSetu
          </div>
          {NAVM.map(([Icon, l]) => {
            const on = l === tab;
            return (
              <span key={l} style={{ display: 'flex', alignItems: 'center', gap: 9, padding: '7px 10px', borderRadius: 8, fontSize: 12.5, fontWeight: on ? 700 : 500, background: on ? 'var(--sidebar2)' : 'transparent', color: on ? '#fff' : 'var(--sidebar-ink-2)' }}>
                <Icon size={16} color={on ? 'var(--amber)' : 'var(--sidebar-mut)'} />{l}
                {l === 'Orders' && <span style={{ marginLeft: 'auto', background: 'var(--amber)', color: 'var(--ink-on-amber)', fontSize: 10, fontWeight: 800, borderRadius: 99, padding: '1px 6px' }}>1</span>}
              </span>
            );
          })}
          <span style={{ marginTop: 'auto', display: 'flex', gap: 7, alignItems: 'center', padding: '8px', fontSize: 12, color: 'var(--sidebar-mut)' }}><ShieldCheck size={14} color="var(--chart-bar-a)" /> GSTIN Verified</span>
        </div>
        <div style={{ flex: 1, minWidth: 0, background: 'var(--bg)' }}>
          <div className="hide-m" style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 18px', background: 'var(--surface)', borderBottom: '1px solid var(--line)' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 7, background: 'var(--surface2)', borderRadius: 8, padding: '6px 12px', fontSize: 12, color: 'var(--ink3)', flex: 1, maxWidth: 330 }}><Search size={14} /> Search orders…<span style={{ marginLeft: 'auto', background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: 4, padding: '0 5px', fontSize: 10, fontWeight: 700 }}>Ctrl K</span></span>
            <span style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ position: 'relative', color: 'var(--ink2)' }}><Bell size={16} /><span style={{ position: 'absolute', top: -2, right: -2, width: 8, height: 8, borderRadius: 99, background: 'var(--danger)', border: '1.5px solid var(--surface)' }} /></span>
              <span style={{ width: 28, height: 28, borderRadius: 99, background: 'var(--brand)', color: '#fff', display: 'grid', placeItems: 'center', fontSize: 10, fontWeight: 800 }}>AM</span>
            </span>
          </div>
          <div style={{ padding: '16px 20px 18px' }}>
            <div className="lp-mock-tabs" role="group" aria-label="Preview view">
              {(['Dashboard', 'Orders', 'Finance'] as const).map(t => (
                <button key={t} type="button" className={tab === t ? 'on' : ''} aria-pressed={tab === t} onClick={() => setTab(t)}>{t}</button>
              ))}
            </div>
            {tab === 'Dashboard' && (
              <div className="lp-mock-pane" key="dash">
                <div className="between" style={{ marginBottom: 12 }}>
                  <div><div style={{ fontWeight: 800, fontSize: 17, color: 'var(--ink)' }}>Good morning, Aarav</div><div style={{ fontSize: 12, color: 'var(--ink3)' }}>Kesar &amp; Co. · vs previous 30 days</div></div>
                  <span className="num hide-m" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: 'var(--brand)', color: '#fff', fontSize: 12, fontWeight: 700, borderRadius: 8, padding: '7px 12px' }}><Download size={14} /> Export report</span>
                </div>
                <div className="kpi-band-wrap" style={{ gap: 10, marginBottom: 12 }}>
                  <div style={{ background: 'var(--navy-grad)', borderRadius: 12, padding: '12px 14px', color: 'var(--sidebar-ink)' }}>
                    <div className="between"><span style={{ fontSize: 10.5, fontWeight: 700, letterSpacing: '.04em', color: 'var(--sidebar-hero-mut)' }}>NET REVENUE</span><Sparkline data={[12, 15, 14, 18, 17, 21, 24]} color="var(--amber-bright)" w={64} h={22} /></div>
                    <div className="num" style={{ fontSize: 18, fontWeight: 800, color: '#fff', margin: '5px 0 4px', whiteSpace: 'nowrap' }}><span style={{ color: 'var(--amber)', fontSize: '0.7em' }}>₹</span>18,42,350</div>
                    <span className="num" style={{ display: 'inline-flex', alignItems: 'center', gap: 3, fontSize: 10.5, fontWeight: 700, borderRadius: 99, padding: '2px 7px', background: 'var(--amber)', color: 'var(--ink-on-amber)' }}><ArrowUpRight size={14} /> 12.4%</span>
                  </div>
                  <div className="metric-band" style={{ borderRadius: 12 }}>
                    {KPIS.map(([l, v, d, good]) => (
                      <div key={l} className="metric-cell" style={{ padding: '11px 12px' }}>
                        <div style={{ fontSize: 10.5, fontWeight: 700, letterSpacing: '.04em', textTransform: 'uppercase', color: 'var(--ink3)' }}>{l}</div>
                        <div className="num" style={{ fontSize: 18, fontWeight: 800, color: 'var(--ink)', margin: '4px 0 3px', whiteSpace: 'nowrap' }}>{v}</div>
                        <span className="num" style={{ display: 'inline-flex', alignItems: 'center', gap: 3, fontSize: 10.5, fontWeight: 700, borderRadius: 99, padding: '2px 7px', width: 'max-content', background: good ? 'var(--success-bg)' : 'var(--danger-bg)', color: good ? 'var(--success)' : 'var(--danger)' }}>
                          {good ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />} {d}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
                <div style={{ background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: 12, padding: '14px 16px 6px' }}>
                  <b style={{ fontSize: 14, color: 'var(--ink)' }}>Daily revenue</b>
                  <RevenueChart values={revenueValues} orders={ordersPerDay} interactive={false} highlight={18} />
                </div>
              </div>
            )}
            {tab === 'Orders' && (
              <div className="lp-mock-pane" key="orders">
                <div className="between" style={{ marginBottom: 12 }}>
                  <div><div style={{ fontWeight: 800, fontSize: 17, color: 'var(--ink)' }}>Orders</div><div style={{ fontSize: 12, color: 'var(--ink3)' }}>COD confirm → pack → ship → RTO</div></div>
                  <span className="caption num" style={{ fontWeight: 700, color: 'var(--warn)' }}>1 to confirm</span>
                </div>
                <div style={{ background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: 12, padding: '4px 16px' }}>
                  {seedOrders.slice(0, 4).map(o => (
                    <div className="lp-mock-row" key={o.id}>
                      <b className="num" style={{ color: 'var(--ink)' }}>{o.id}</b>
                      <span style={{ color: 'var(--ink2)', flex: 1, minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{o.customer} · {o.city}</span>
                      <span className="num" style={{ color: 'var(--ink)', fontWeight: 700 }}>{inr(o.total)}</span>
                      <span className="pill" style={{ background: statusMeta[o.status].bg, color: statusMeta[o.status].fg }}>{o.status}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
            {tab === 'Finance' && (
              <div className="lp-mock-pane" key="finance">
                <div className="between" style={{ marginBottom: 12 }}>
                  <div><div style={{ fontWeight: 800, fontSize: 17, color: 'var(--ink)' }}>Payouts</div><div style={{ fontSize: 12, color: 'var(--ink3)' }}>Gross → fees → TDS → net, reconciled to the rupee</div></div>
                  <span className="caption" style={{ fontWeight: 700, color: 'var(--brand-d)' }}>99.2% matched</span>
                </div>
                <div style={{ background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: 12, padding: '14px 16px' }}>
                  {FIN_ROWS.map(([l, v, w, c], i) => (
                    <div key={l} className="lp-mock-row" style={i === FIN_ROWS.length - 1 ? { borderTop: '1px solid var(--line)', borderBottom: 0, marginTop: 4, paddingTop: 13 } : undefined}>
                      <span style={{ color: i === FIN_ROWS.length - 1 ? 'var(--ink)' : 'var(--ink2)', fontWeight: i === FIN_ROWS.length - 1 ? 700 : 500, width: 168, flex: 'none' }}>{l}</span>
                      <span style={{ flex: 1, height: 8, borderRadius: 99, background: 'var(--surface2)', overflow: 'hidden' }} aria-hidden><span style={{ display: 'block', height: '100%', width: `${w}%`, borderRadius: 99, background: c }} /></span>
                      <span className="num" style={{ color: i === FIN_ROWS.length - 1 ? 'var(--brand-d)' : 'var(--ink)', fontWeight: 700, minWidth: 86, textAlign: 'right' }}>{v}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
