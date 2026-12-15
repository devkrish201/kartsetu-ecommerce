import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle, BarChart3, Bell, Boxes, Calendar, Check, ChevronDown, ChevronRight, Download, FileText, IndianRupee,
  LayoutGrid, LifeBuoy, LogOut, Megaphone, Menu, MessageCircle, Package, Plus, Printer, Search, Settings, ShoppingBag,
  Sparkles, Star, Store, Sun, Moon, Truck, Users, Wallet, X, Zap, Phone
} from 'lucide-react';
import {
  downloadCSV, inr, revenueValues, ordersPerDay, seedNotifs, seedOrders, seedProducts,
  type Notif, type Order, type Product
} from './data';
import { Avatar, Drawer, Field, GlanceStrip, LogoMark, Modal, ProductArt, StatusPill, Toasts, WhatsAppPreview, toastCtx, type Toast, type ToastInput } from './ui';
import { DonutChart, RadialProgress, RevenueChart, Sparkline, useCountUp } from './charts';
import Landing from './Landing';
import { AnalyticsPage, AutomationsPage, ChannelsPage, CustomersPage, FinancePage, HelpPage, InventoryPage, MarketingPage, ProductsPage, ReviewsPage, SettingsPage, ShippingPage, type Ctx } from './pages2';

const NAV: { group?: string; key: string; label: string; icon: any; badge?: string }[] = [
  { key: 'overview', label: 'Dashboard', icon: LayoutGrid },
  { group: 'Sell', key: 'orders', label: 'Orders', icon: ShoppingBag, badge: 'new' },
  { key: 'products', label: 'Products', icon: Package },
  { key: 'inventory', label: 'Inventory', icon: Boxes, badge: 'low' },
  { key: 'customers', label: 'Customers', icon: Users },
  { group: 'Grow', key: 'marketing', label: 'Marketing', icon: Megaphone },
  { key: 'reviews', label: 'Reviews', icon: Star, badge: '2' },
  { key: 'automations', label: 'Automations', icon: Zap },
  { group: 'Money', key: 'finance', label: 'Finance', icon: Wallet },
  { key: 'analytics', label: 'Analytics', icon: BarChart3 },
  { key: 'channels', label: 'Channels', icon: Store },
  { key: 'shipping', label: 'Shipping', icon: Truck },
];
const RANGES: Record<string, { label: string; factor: number; compare: string }> = {
  'Today': { label: 'Today', factor: 0.035, compare: 'vs yesterday' },
  'Last 7 days': { label: 'Last 7 days', factor: 0.24, compare: 'vs previous 7 days' },
  'Last 30 days': { label: 'Last 30 days', factor: 1, compare: 'vs previous 30 days' },
  'Last 90 days': { label: 'Last 90 days', factor: 2.9, compare: 'vs previous 90 days' },
};

export default function App() {
  const [view, setView] = useState<'landing' | 'app'>('landing');
  const [page, setPage] = useState('overview');
  const [orders, setOrders] = useState<Order[]>(seedOrders);
  const [products, setProducts] = useState<Product[]>(seedProducts);
  const [notifs, setNotifs] = useState<Notif[]>(seedNotifs);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [collapsed, setCollapsed] = useState(false);
  const [dark, setDark] = useState(false);
  const [rangeKey, setRangeKey] = useState('Last 30 days');
  const range = RANGES[rangeKey];
  const [panel, setPanel] = useState<'' | 'bell' | 'help' | 'profile' | 'range' | 'new' | 'store'>('');
  const [palette, setPalette] = useState(false);
  const [palQ, setPalQ] = useState(''); const [palIdx, setPalIdx] = useState(0);
  const [selOrder, setSelOrder] = useState<Order | null>(null);
  const [shipFor, setShipFor] = useState<Order | null>(null);
  const [cancelFor, setCancelFor] = useState<Order | null>(null);
  const [waFor, setWaFor] = useState<Order | null>(null);
  const [createOrder, setCreateOrder] = useState(false);
  const [aiOpen, setAiOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [aiMsgs, setAiMsgs] = useState<{ role: 'user' | 'ai'; text: string }[]>([{ role: 'ai', text: 'Namaste! I’m Setu Sahayak. Ask me about sales, RTO, GST or drafts — try “Why did sales dip?”' }]);
  const [aiInput, setAiInput] = useState('');
  const [coForm, setCoForm] = useState({ name: '', phone: '' });
  const idRef = useRef(1);
  const heroVal = useCountUp(1842350 * range.factor);
  const ordersVal = useCountUp(1864 * range.factor);
  const aovVal = useCountUp(988);
  const unread = notifs.filter(n => n.unread).length;
  const newCount = orders.filter(o => o.status === 'New').length;
  const lowCount = products.filter(p => p.status === 'Active' && p.stock <= p.reorder).length;

  const toast = useCallback((t: ToastInput) => {
    const id = idRef.current++;
    setToasts(ts => [...ts.slice(-3), { ...t, id }]);
    setTimeout(() => setToasts(ts => ts.filter(x => x.id !== id)), t.kind === 'error' ? 8000 : 4500);
  }, []);
  const dismiss = (id: number) => setToasts(ts => ts.filter(x => x.id !== id));

  useEffect(() => { document.documentElement.dataset.theme = dark && view === 'app' ? 'dark' : ''; }, [dark, view]);
  useEffect(() => {
    const f = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setPalette(p => !p); setPalQ(''); setPalIdx(0); }
      if (e.key === 'Escape') { setPanel(''); }
    };
    window.addEventListener('keydown', f); return () => window.removeEventListener('keydown', f);
  }, []);

  useEffect(() => { if (selOrder) setSelOrder(orders.find(o => o.id === selOrder.id) ?? null); }, [orders]); // eslint-disable-line

  const navigate = useCallback((p: string) => { setPage(p); setPanel(''); setView('app'); window.scrollTo({ top: 0 }); }, []);
  const openOrder = useCallback((id: string) => { const o = orders.find(x => x.id === id); if (o) { setSelOrder(o); } }, [orders]);
  const ctx: Ctx = { toast, navigate, openOrder, orders, setOrders, products, setProducts };

  const updateOrder = (id: string, patch: Partial<Order>, msg: ToastInput) => {
    setOrders(os => os.map(o => o.id === id ? { ...o, ...patch, timeline: patch.status ? [...o.timeline, { label: msg.title, time: 'Just now' }] : o.timeline } : o));
    toast(msg);
  };

  const palItems = useMemo(() => {
    const pages = NAV.map(n => ({ kind: 'Go to', label: n.label, sub: 'Page', run: () => navigate(n.key) }));
    const acts = [
      { kind: 'Action', label: 'Create order', sub: 'New', run: () => { setCreateOrder(true); setPalette(false); } },
      { kind: 'Action', label: 'Export orders CSV', sub: 'Download', run: () => { downloadCSV('orders.csv', [['Order', 'Customer', 'Total', 'Status'], ...orders.map(o => [o.id, o.customer, o.total, o.status])]); toast({ title: 'Orders CSV downloaded' }); setPalette(false); } },
      { kind: 'Action', label: 'Ask Setu Sahayak (AI)', sub: 'Assistant', run: () => { setAiOpen(true); setPalette(false); } },
    ];
    const ords = orders.slice(0, 6).map(o => ({ kind: 'Order', label: `${o.id} · ${o.customer}`, sub: `${inr(o.total)} · ${o.status}`, run: () => { setPalette(false); setPage('orders'); setTimeout(() => openOrder(o.id), 50); } }));
    const prods = products.slice(0, 4).map(p => ({ kind: 'Product', label: p.name, sub: p.sku, run: () => navigate('products') }));
    const all = [...pages, ...acts, ...ords, ...prods];
    return palQ ? all.filter(i => (i.label + i.kind).toLowerCase().includes(palQ.toLowerCase())) : all;
  }, [palQ, orders, products, toast, navigate, openOrder]);

  const aiAnswer = (q: string) => {
    const s = q.toLowerCase();
    if (s.includes('dip') || s.includes('down') || s.includes('gir')) return 'Sales dipped on 4 Jan (₹1,49,800). Reason found: Vitamin C Serum went out of stock for 6 hours — ~₹18k lost. It’s back in stock now (96 units). Data: Analytics → Products.';
    if (s.includes('rto')) return `Your RTO rate is 6.8% (amber zone). Worst: COD orders above ₹2,000 to unknown pincodes. Fix: enable partial-COD (₹199 advance) in Settings → Payments. ${orders.filter(o => o.status === 'Returned').length} returns are waiting in the Shipping queue.`;
    if (s.includes('gst') || s.includes('invoice')) return 'GSTR-1 for January is ready: 214 invoices, tax ₹3,12,480. Download it from Finance → Download GST pack. Filing due 11 Feb.';
    if (s.includes('draft') || s.includes('whatsapp') || s.includes('message')) return 'Here’s a draft: “Namaste {{name}}! Your Kesar & Co. order {{order_id}} is packed. Track it here: {{awb_link}}. Reply YES if anything looks wrong.” — tap a template in the order drawer to send the real (demo) version.';
    if (s.includes('stock') || s.includes('low')) return `Low stock right now: ${products.filter(p => p.status === 'Active' && p.stock <= p.reorder).map(p => `${p.name} (${p.stock} left)`).join(', ') || 'nothing'}. Record a purchase from Inventory to fix.`;
    return `Net revenue (30d) is ₹18,42,350, up 12.4%. Best seller: Vitamin C Serum (₹4,60,288). ${newCount} new order(s) need attention. Ask me about RTO, GST, stock or a WhatsApp draft.`;
  };

  if (view === 'landing') {
    return (
      <toastCtx.Provider value={toast}>
        <Landing openDemo={() => { setView('app'); setPage('overview'); }} toast={toast} />
        <Toasts toasts={toasts} dismiss={dismiss} />
      </toastCtx.Provider>
    );
  }

  const f = range.factor;
  const chartSlice = rangeKey === 'Today' ? { values: revenueValues.slice(-3), orders: ordersPerDay.slice(-3), start: 17, highlight: 2 }
    : rangeKey === 'Last 7 days' ? { values: revenueValues.slice(-7), orders: ordersPerDay.slice(-7), start: 13, highlight: 6 }
    : { values: revenueValues, orders: ordersPerDay, start: 1, highlight: 18 };
  const supportKpis = [
    { label: 'Orders', value: Math.round(ordersVal).toLocaleString('en-IN'), delta: '8.1%', good: true, foot: 'Paid + COD confirmed' },
    { label: 'Conversion rate', value: '3.24%', delta: '0.2pt', good: false, foot: `${Math.round(57540 * f).toLocaleString('en-IN')} sessions` },
    { label: 'Avg order value', value: inr(aovVal), delta: '3.9%', good: true, foot: 'Net revenue ÷ orders' },
  ];

  return (
    <toastCtx.Provider value={toast}>
      <div className="app" data-theme={dark ? 'dark' : undefined}>
        {/* ---------- Sidebar ---------- */}
        <aside className={`sidebar ${collapsed ? 'collapsed' : ''}`} aria-label="Main navigation">
          <div className="logo"><LogoMark /><span className="logo-txt">KartSetu</span></div>
          <nav className="side-scroll">
            {NAV.map((n, i) => (
              <div key={n.key}>
                {n.group && <div className="side-group">{n.group}</div>}
                <button className={`side-item ${page === n.key ? 'active' : ''}`} onClick={() => navigate(n.key)} title={collapsed ? n.label : undefined} aria-current={page === n.key ? 'page' : undefined}>
                  <n.icon size={20} strokeWidth={1.75} /><span className="lbl">{n.label}</span>
                  {n.badge === 'new' && newCount > 0 && <span className="n-badge">{newCount}</span>}
                  {n.badge === 'low' && lowCount > 0 && <span className="n-badge danger">{lowCount}</span>}
                  {n.badge === '2' && <span className="n-badge danger">2</span>}
                </button>
                {i === 0 && null}
              </div>
            ))}
            <div className="side-group" style={{ marginTop: 6 }}>Account</div>
            <button className={`side-item ${page === 'settings' ? 'active' : ''}`} onClick={() => navigate('settings')} title={collapsed ? 'Settings' : undefined}><Settings size={20} /><span className="lbl">Settings</span></button>
            <button className={`side-item ${page === 'help' ? 'active' : ''}`} onClick={() => navigate('help')} title={collapsed ? 'Help & support' : undefined}><LifeBuoy size={20} /><span className="lbl">Help &amp; support</span></button>
          </nav>
          <div className="plan-card">
            <div className="plan-txt small bold" style={{ color: '#E6EDF7' }}>Growth plan</div>
            <div className="caption plan-txt" style={{ color: '#8FA0B8' }}>1,240 / 2,000 orders</div>
            <div className="bar plan-txt"><i style={{ width: '62%' }} /></div>
            <button className="btn btn-sm btn-amber plan-txt" style={{ width: '100%', justifyContent: 'center' }} onClick={() => toast({ title: 'Growth plan', body: 'Scale (₹5,999/mo) unlocks unlimited orders + 3 warehouses. Demo — no checkout.' })}>Upgrade plan</button>
          </div>
        </aside>

        {/* ---------- Main ---------- */}
        <div className="main">
          <header className="topbar">
            <button className="icon-btn hide-m" onClick={() => setCollapsed(c => !c)} aria-label="Collapse sidebar"><Menu size={18} /></button>
            <button className="search-btn" onClick={() => { setPalette(true); setPalIdx(0); }} aria-label="Search (Control K)"><Search size={16} /><span className="ph" style={{ flex: 1 }}>Search orders, products, customers…</span><kbd>Ctrl K</kbd></button>
            <button className="chip hide-m" onClick={() => setPanel(panel === 'store' ? '' : 'store')}><Store size={16} /> Kesar &amp; Co. <ChevronDown size={14} /></button>
            <button className="chip" onClick={() => setPanel(panel === 'range' ? '' : 'range')}><Calendar size={16} /> <span className="hide-m">{range.label}</span><ChevronDown size={14} className="hide-m" /></button>
            <span style={{ flex: 1 }} />
            <div className="split hide-m">
              <button className="btn btn-primary" onClick={() => setCreateOrder(true)}><Plus size={16} /> New order</button>
              <button className="btn btn-primary" aria-label="More create options" onClick={() => setPanel(panel === 'new' ? '' : 'new')}><ChevronDown size={14} /></button>
            </div>
            <button className="icon-btn btn-primary show-m" onClick={() => setCreateOrder(true)} aria-label="New order"><Plus size={18} /></button>
            <button className="icon-btn quiet ai" onClick={() => setAiOpen(true)} aria-label="Ask Setu Sahayak AI" title="Setu Sahayak AI"><Sparkles size={18} /></button>
            <button className="icon-btn quiet" onClick={() => setPanel(panel === 'bell' ? '' : 'bell')} aria-label={`Notifications, ${unread} unread`}><Bell size={18} />{unread > 0 && <span className="dot">{unread > 9 ? '9+' : unread}</span>}</button>
            <button className="icon-btn quiet hide-m" onClick={() => setPanel(panel === 'help' ? '' : 'help')} aria-label="Help"><LifeBuoy size={18} /></button>
            <button className="avatar-btn" onClick={() => setPanel(panel === 'profile' ? '' : 'profile')} aria-label="Profile menu"><Avatar name="Aarav Mehta" size={40} className="top" /></button>
          </header>

          <main className="content" key={page}>
            {page === 'overview' && (
              <>
                <div className="page-head">
                  <div><h1 className="h1">Good morning, Aarav</h1><div className="sub">Kesar &amp; Co. · Tue 21 Jan 2026 · {range.compare} <span className="pill" style={{ background: 'var(--success-bg)', color: 'var(--success)', border: '1px solid var(--success)', height: 20, marginLeft: 6 }}>GSTIN ✓ Verified</span></div></div>
                  <div className="row"><button className="btn btn-secondary hide-m" onClick={() => toast({ title: 'Report scheduled', body: 'Every Monday 9 AM · XLSX to aarav@kesar.example (demo).' })}>Schedule</button>
                    <button className="btn btn-primary" onClick={() => { downloadCSV('sales-report.csv', [['Day', 'Revenue ₹', 'Orders'], ...revenueValues.map((v, i) => [`${i + 1} Jan`, v, ordersPerDay[i]])]); toast({ title: 'Report downloaded', body: 'sales-report.csv saved.' }); }}><Download size={16} /> Export report</button></div>
                </div>
                <div className="grid-kpi">
                  <button type="button" className="card kpi kpi-hero" onClick={() => navigate('analytics')} aria-label="Net revenue, open Analytics">
                    <div className="k-head">Net revenue<Sparkline data={[12, 15, 14, 18, 17, 21, 24]} color="#FBBF24" w={112} label="Net revenue trend rising, up 12.4%" /></div>
                    <div className="k-val num"><span className="rs">₹</span>{Math.round(heroVal).toLocaleString('en-IN')}</div>
                    <div className="k-foot"><span className="delta">▲ 12.4% prev 30d</span></div>
                    <div className="caption" style={{ marginTop: 6 }}>After refunds &amp; discounts</div>
                  </button>
                  {supportKpis.map(k => (
                    <button type="button" className="card kpi" key={k.label} onClick={() => navigate('analytics')} aria-label={`${k.label}: ${k.value}, open Analytics`}>
                      <div className="k-head">{k.label}</div>
                      <div className="k-val num">{k.value}</div>
                      <div className="k-foot"><span className={`delta ${k.good ? '' : 'bad'}`}>{k.good ? '▲' : '▼'} {k.delta} <span style={{ fontWeight: 500, opacity: 0.8 }}>prev 30d</span></span></div>
                      <div className="caption" style={{ marginTop: 6 }}>{k.foot}</div>
                    </button>
                  ))}
                </div>
                <div className="strip small muted">
                  <span>Refund rate <b className="num" style={{ color: 'var(--ink)' }}>2.1%</b></span>
                  <span>Repeat customers <b className="num" style={{ color: 'var(--ink)' }}>31%</b></span>
                  <span>Ad ROAS <b className="num" style={{ color: 'var(--ink)' }}>4.2×</b></span>
                  <span className="risk"><AlertTriangle size={13} style={{ verticalAlign: -2 }} /> <b>RTO 6.8%</b> <span className="caption">COD above ₹2,000 drives most returns — try ₹199 partial-COD</span></span>
                </div>
                <div className="grid-main">
                  <div className="card" style={{ alignSelf: 'start' }}><div className="card-head"><div><h3>Daily revenue</h3><div className="caption">{chartSlice.start}–{chartSlice.start + chartSlice.values.length - 1} Jan · hover or tab a day</div></div><span className="delta">▲ 12.4%</span></div>
                    <RevenueChart values={chartSlice.values} orders={chartSlice.orders} start={chartSlice.start} highlight={chartSlice.highlight} />
                    <div style={{ borderTop: '1px solid var(--line)', marginTop: 12, paddingTop: 14 }}>
                      <div className="between small" style={{ marginBottom: 8 }}><span className="bold">Orders by device</span><span className="caption">Mobile-first buyers</span></div>
                      <div style={{ display: 'flex', height: 14, borderRadius: 99, overflow: 'hidden', gap: 3, boxShadow: 'inset 0 1px 0 rgb(255 255 255/.35), 0 3px 8px rgb(16 24 40/.12)' }} role="img" aria-label="Orders by device: Mobile 78 percent, Desktop 17 percent, Tablet 5 percent">
                        <div style={{ width: '78%', background: 'linear-gradient(90deg,#2DD4BF,#0F766E)' }} />
                        <div style={{ width: '17%', background: 'linear-gradient(90deg,#334155,#101E33)' }} />
                        <div style={{ width: '5%', background: 'linear-gradient(90deg,#FBBF24,#D97706)' }} />
                      </div>
                      <div className="between caption num" style={{ marginTop: 7 }}>
                        <span><span className="pdot" style={{ display: 'inline-block', width: 8, height: 8, borderRadius: 99, background: '#0F766E', marginRight: 5 }} />Mobile <b style={{ color: 'var(--ink)' }}>78%</b></span>
                        <span>Desktop <b style={{ color: 'var(--ink)' }}>17%</b></span>
                        <span>Tablet <b style={{ color: 'var(--ink)' }}>5%</b></span>
                      </div>
                    </div></div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                    <div className="card" style={{ background: 'linear-gradient(150deg,#0C1B30 0%,#123A52 55%,#0B3B3F 100%)', borderColor: '#1D3A56', color: '#E8EDF5', position: 'relative', overflow: 'hidden' }}>
                      <div aria-hidden style={{ position: 'absolute', inset: 0, background: 'radial-gradient(300px 180px at 85% 0%,rgb(245 158 11/.20),transparent 65%)', pointerEvents: 'none' }} />
                      <div className="card-head" style={{ position: 'relative' }}><div><h3 style={{ color: '#fff' }}>January goal</h3><div className="caption" style={{ color: '#9FB0C9' }}>₹18.43L of ₹25L · 10 days left</div></div><span className="pill" style={{ background: '#052E16', color: '#86EFAC', border: '1px solid #166534' }}><span className="pdot" />On track</span></div>
                      <div style={{ position: 'relative' }}>
                        <RadialProgress pct={73.7} timeAt={21 / 31} centerValue={`${(73.7 * Math.min(1, 1)).toFixed(1)}%`} centerSub="of ₹25L goal" label="January goal 73.7 percent complete, ahead of pace" />
                        <div className="between small" style={{ marginTop: 12 }}>
                          <span style={{ color: '#FCD34D', fontWeight: 700 }}>▲ +6 pts ahead of pace</span>
                          <span style={{ color: '#9FB0C9' }}>Needs <b className="num" style={{ color: '#fff' }}>₹69k/day</b></span>
                        </div>
                        <div className="caption" style={{ color: '#7E93B0', marginTop: 6 }}>White dot = today (21 Jan) · fill past it means ahead</div>
                      </div>
                    </div>
                    <div className="card"><div className="card-head"><div><h3>Channel mix</h3><div className="caption">Revenue share · 30 days · hover a slice</div></div></div>
                      <DonutChart totalLabel="₹18.4L" totalSub="net revenue" segments={[
                        { label: 'Own store', pct: 46, color: '#0F766E', value: '₹8.5L' },
                        { label: 'Amazon', pct: 28, color: '#D97706', value: '₹5.2L' },
                        { label: 'Flipkart', pct: 16, color: '#0369A1', value: '₹2.9L' },
                        { label: 'Meesho', pct: 10, color: '#DB2777', value: '₹1.8L' },
                      ]} /></div>
                  </div>
                </div>
                <div className="grid-main">
                  <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
                    <div className="between" style={{ padding: '18px 20px 8px' }}><div><h3>Recent orders</h3><div className="caption">Click a row for the full order drawer</div></div><button className="btn btn-ghost btn-sm" onClick={() => navigate('orders')}>View all →</button></div>
                    <div className="tbl-wrap"><table className="tbl"><thead><tr><th>Order</th><th>Customer</th><th>Payment</th><th>Amount</th><th>Status</th><th></th></tr></thead>
                      <tbody>{orders.slice(0, 6).map(o => (
                        <tr key={o.id} className="clickable" onClick={() => openOrder(o.id)}>
                          <td className="bold">{o.id}<div className="caption">{o.date}</div></td>
                          <td><div className="bold small">{o.customer}</div><div className="caption">{o.city} · {o.items.length} item{o.items.length > 1 ? 's' : ''}</div></td>
                          <td>{o.payment === 'COD' ? <span className="pill" style={{ background: 'var(--warn-bg)', color: 'var(--warn)', borderColor: 'var(--amber)' }}>COD {inr(o.total)}</span> : `${o.payment} ✓`}</td>
                          <td className="num bold">{inr(o.total)}</td><td><StatusPill status={o.status} /></td><td className="muted"><ChevronRight size={16} /></td>
                        </tr>))}</tbody></table></div>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                    <div className="card"><div className="card-head"><div><h3>Needs attention</h3></div><span className="pill" style={{ background: 'var(--warn-bg)', color: 'var(--warn)' }}>{lowCount + newCount + 1} items</span></div>
                      <div className="alert-row"><span className="alert-ic" style={{ background: 'var(--warn-bg)', color: 'var(--warn)' }}><Package size={18} /></span><div style={{ flex: 1 }}><b className="small">{lowCount} SKUs low on stock</b><div className="caption">Lip Balm (9) · Face Wash (18)</div></div><button className="btn btn-secondary btn-sm" onClick={() => navigate('inventory')}>Restock</button></div>
                      <div className="alert-row"><span className="alert-ic" style={{ background: 'var(--info-bg)', color: 'var(--info)' }}><ShoppingBag size={18} /></span><div style={{ flex: 1 }}><b className="small">{newCount} new order(s) to confirm</b><div className="caption">COD orders need a WhatsApp ping</div></div><button className="btn btn-secondary btn-sm" onClick={() => navigate('orders')}>Confirm</button></div>
                      <div className="alert-row"><span className="alert-ic" style={{ background: 'var(--violet-bg)', color: 'var(--violet)' }}><Truck size={18} /></span><div style={{ flex: 1 }}><b className="small">1 RTO to inspect</b><div className="caption">#10477 · Pune WH QC pending</div></div><button className="btn btn-secondary btn-sm" onClick={() => navigate('shipping')}>Inspect</button></div>
                    </div>
                    <div className="card"><div className="card-head"><div><h3>Top products</h3></div><button className="btn btn-ghost btn-sm" onClick={() => navigate('products')}>All →</button></div>
                      {[...products].sort((a, b) => b.revenue - a.revenue).filter(p => p.revenue > 0).slice(0, 4).map(p => (
                        <div className="alert-row" key={p.id}><ProductArt sku={p.sku} name={p.name} /><div style={{ flex: 1 }}><b className="small">{p.name}</b><div className="caption num">{p.units} units sold</div><div className="progress" style={{ height: 4, marginTop: 5, maxWidth: 150 }}><i style={{ width: `${p.revenue / 460288 * 100}%` }} /></div></div><b className="num small">{inr(p.revenue)}</b></div>
                      ))}</div>
                  </div>
                </div>
                <div className="card"><div className="card-head"><div><h3>Today so far</h3><div className="caption">Live-feeling activity (demo events)</div></div></div>
                  <div className="timeline" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', columnGap: 24 }}>
                    {[['09:02', 'Refund ₹999 approved', '#10476'], ['10:15', 'RTO picked up', '#10477 · Arjun'], ['11:08', 'COD order confirmed', '#10481 · Ankit'], ['11:42', 'Order paid via UPI', '#10482 · Priya'], ['11:50', 'Campaign sent · 61% read', '240 carts']].map(([t, l, s]) => (
                      <div className="tl-item" key={t + l}><div className="caption num">{t} AM</div><div className="bold small">{l}</div><div className="caption">{s}</div></div>
                    ))}
                  </div></div>
              </>
            )}
            {page === 'orders' && <OrdersPage ctx={ctx} openOrder={openOrder} onCreate={() => setCreateOrder(true)} />}
            {page === 'products' && <ProductsPage ctx={ctx} />}
            {page === 'inventory' && <InventoryPage ctx={ctx} />}
            {page === 'customers' && <CustomersPage ctx={ctx} />}
            {page === 'marketing' && <MarketingPage ctx={ctx} />}
            {page === 'reviews' && <ReviewsPage ctx={ctx} />}
            {page === 'automations' && <AutomationsPage ctx={ctx} />}
            {page === 'finance' && <FinancePage ctx={ctx} />}
            {page === 'analytics' && <AnalyticsPage ctx={ctx} />}
            {page === 'channels' && <ChannelsPage ctx={ctx} />}
            {page === 'shipping' && <ShippingPage ctx={ctx} />}
            {page === 'help' && <HelpPage ctx={ctx} />}
            {page === 'settings' && <SettingsPage ctx={ctx} />}
            {page === 'notifications' && <NotificationsPage notifs={notifs} setNotifs={setNotifs} navigate={navigate} />}
          </main>

          {/* mobile bottom nav */}
          <nav className="bottom-nav" aria-label="Mobile">
            {[['overview', LayoutGrid, 'Home'], ['orders', ShoppingBag, 'Orders'], ['products', Package, 'Products'], ['finance', Wallet, 'Finance']].map(([k, Icon, l]: any) => (
              <button key={k} className={page === k ? 'on' : ''} onClick={() => navigate(k)}><Icon size={20} />{l}</button>
            ))}
            <button className={moreOpen ? 'on' : ''} onClick={() => setMoreOpen(o => !o)} aria-expanded={moreOpen}><Menu size={20} />More</button>
          </nav>
          {moreOpen && (
            <>
              <div className="scrim" onClick={() => setMoreOpen(false)} style={{ zIndex: 75 }} />
              <div style={{ position: 'fixed', left: 0, right: 0, bottom: 0, zIndex: 85, background: 'var(--surface)', borderRadius: '20px 20px 0 0', boxShadow: '0 -12px 40px rgb(16 24 40/.25)', padding: '14px 18px calc(18px + env(safe-area-inset-bottom))', animation: 'pop var(--dur-enter) var(--ease-out)' }} role="dialog" aria-label="More pages">
                <div className="between" style={{ marginBottom: 10 }}><b>All pages</b><button className="icon-btn quiet" onClick={() => setMoreOpen(false)} aria-label="Close menu"><X size={18} /></button></div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 8 }}>
                  {NAV.map(n => (
                    <button key={n.key} className="card" style={{ padding: '14px 8px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 7, fontSize: 12, fontWeight: 600, borderColor: page === n.key ? 'var(--brand)' : undefined }} onClick={() => { navigate(n.key); setMoreOpen(false); }}>
                      <n.icon size={20} color={page === n.key ? 'var(--brand)' : 'var(--ink2)'} />{n.label}
                    </button>
                  ))}
                </div>
                <div className="row" style={{ marginTop: 12 }}>
                  <button className="btn btn-secondary" style={{ flex: 1, justifyContent: 'center' }} onClick={() => { navigate('settings'); setMoreOpen(false); }}><Settings size={16} /> Settings</button>
                  <button className="btn btn-secondary" style={{ flex: 1, justifyContent: 'center' }} onClick={() => { navigate('notifications'); setMoreOpen(false); }}><Bell size={16} /> Notifications{unread > 0 ? ` (${unread})` : ''}</button>
                  <button className="btn btn-secondary" style={{ flex: 1, justifyContent: 'center' }} onClick={() => { navigate('help'); setMoreOpen(false); }}><LifeBuoy size={16} /> Help</button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* ---------- topbar popovers ---------- */}
      {panel === 'range' && (
        <div className="pop" style={{ top: 68, right: 150, width: 240, padding: 8 }}>
          {Object.keys(RANGES).map(r => <button key={r} className="menu-item" onClick={() => { setRangeKey(r); setPanel(''); toast({ title: `Range: ${r}`, body: 'All KPIs updated (demo).' }); }}>{rangeKey === r && <Check size={14} color="var(--brand)" />}{r}</button>)}
        </div>
      )}
      {panel === 'store' && (
        <div className="pop" style={{ top: 68, right: 300, width: 260, padding: 8 }}>
          <div className="menu-item" style={{ cursor: 'default' }}><Store size={16} /><div><b className="small">Kesar &amp; Co.</b><div className="caption">Pune warehouse · GSTIN ✓</div></div></div>
          <button className="menu-item" onClick={() => { toast({ title: 'Add store (demo)', body: 'Growth plan allows 1 store in this demo.' }); setPanel(''); }}><Plus size={16} /> Add store</button>
        </div>
      )}
      {panel === 'new' && (
        <div className="pop" style={{ top: 68, right: 110, width: 220, padding: 8 }}>
          {[['New order', () => setCreateOrder(true)], ['Add product', () => navigate('products')], ['Add customer', () => navigate('customers')], ['New discount', () => navigate('marketing')]].map(([l, fn]: any) => (
            <button key={l} className="menu-item" onClick={() => { fn(); setPanel(''); }}>{l}</button>
          ))}
        </div>
      )}
      {panel === 'bell' && (
        <div className="pop" style={{ top: 68, right: 16, width: 'min(390px,94vw)', maxHeight: '78vh', overflowY: 'auto' }} role="dialog" aria-label="Notifications">
          <div className="between" style={{ padding: '14px 18px 8px' }}><b>Notifications</b><button className="btn btn-ghost btn-sm" onClick={() => { setNotifs(ns => ns.map(n => ({ ...n, unread: false }))); toast({ title: 'All marked read' }); }}>Mark all read</button></div>
          {notifs.map(n => (
            <button key={n.id} className="menu-item" style={{ alignItems: 'flex-start', borderRadius: 0, padding: '12px 18px' }} onClick={() => { setNotifs(ns => ns.map(x => x.id === n.id ? { ...x, unread: false } : x)); if (n.page) navigate(n.page); setPanel(''); }}>
              <span className="alert-ic" style={{ background: 'var(--surface2)', color: 'var(--ink2)', width: 34, height: 34 }}>{n.kind === 'Payments' ? <Wallet size={16} /> : n.kind === 'Stock' ? <Package size={16} /> : n.kind === 'Orders' ? <ShoppingBag size={16} /> : <Bell size={16} />}</span>
              <span style={{ flex: 1, minWidth: 0 }}><span className="bold small" style={{ display: 'block' }}>{n.title} {n.unread && <span className="pdot" style={{ display: 'inline-block', width: 7, height: 7, borderRadius: 99, background: 'var(--brand)', marginLeft: 5 }} />}</span><span className="sub small" style={{ display: 'block' }}>{n.body}</span><span className="caption">{n.time}</span></span>
            </button>
          ))}
          <div style={{ padding: 12, textAlign: 'center' }}><button className="btn btn-ghost btn-sm" onClick={() => navigate('notifications')}>View all notifications →</button></div>
        </div>
      )}
      {panel === 'help' && (
        <div className="pop" style={{ top: 68, right: 64, width: 260, padding: 8 }}>
          {[['Documentation', () => navigate('help')], ['WhatsApp support', () => toast({ title: 'WhatsApp support (demo)', body: '10 AM–7 PM IST · median reply 14 min.' })], ['Keyboard shortcuts', () => toast({ title: 'Shortcuts', body: 'Ctrl/⌘+K search · Esc close panels · Tab through everything.' })], ["What's new", () => toast({ title: 'v2.4.1', body: 'GST pack ZIP · partial COD · faster labels.' })]].map(([l, fn]: any) => (
            <button key={l} className="menu-item" onClick={() => { fn(); setPanel(''); }}>{l}</button>
          ))}
        </div>
      )}
      {panel === 'profile' && (
        <div className="pop" style={{ top: 68, right: 16, width: 300, padding: 18 }} role="dialog" aria-label="Profile">
          <div className="row" style={{ marginBottom: 12 }}><Avatar name="Aarav Mehta" size={44} className="lg" /><div><b>Aarav Mehta</b><div className="caption">Owner · Kesar &amp; Co. <span className="pill" style={{ background: 'var(--success-bg)', color: 'var(--success)', border: '1px solid var(--success)', marginLeft: 4 }}>GST ✓</span></div></div></div>
          <div className="small muted" style={{ marginBottom: 10 }}>Plan: <b style={{ color: 'var(--ink)' }}>Growth</b> · 1,240/2,000 orders</div>
          <div className="progress amber" style={{ marginBottom: 14 }}><i style={{ width: '62%' }} /></div>
          <button className="menu-item" onClick={() => { setDark(d => !d); toast({ title: dark ? 'Light mode' : 'Dark mode', body: 'Preference saved for this demo.' }); }}>{dark ? <Sun size={16} /> : <Moon size={16} />} {dark ? 'Light mode' : 'Dark mode'}</button>
          <button className="menu-item" onClick={() => navigate('settings')}><Settings size={16} /> Settings &amp; team</button>
          <button className="menu-item" onClick={() => navigate('help')}><LifeBuoy size={16} /> Help &amp; shortcuts (?)</button>
          <button className="menu-item" onClick={() => navigate('finance')}><IndianRupee size={16} /> Billing &amp; GST invoices</button>
          <hr style={{ border: 0, borderTop: '1px solid var(--line)', margin: '10px 0' }} />
          <button className="menu-item danger" onClick={() => { setView('landing'); toast({ title: 'Logged out (demo)', body: 'See you soon, Aarav.' }); }}><LogOut size={16} /> Log out</button>
          <div className="caption" style={{ marginTop: 8 }}>KartSetu demo v1.0 · Sample data only</div>
        </div>
      )}

      {/* ---------- ⌘K palette ---------- */}
      {palette && (
        <>
          <div className="scrim" onClick={() => setPalette(false)} />
          <div className="palette">
            <div className="palette-box" role="dialog" aria-label="Command palette">
              <div className="row" style={{ padding: '0 16px', borderBottom: '1px solid var(--line)' }}><Search size={18} color="var(--ink3)" />
                <input autoFocus placeholder="Search pages, orders, products… try “10482”" value={palQ} onChange={e => { setPalQ(e.target.value); setPalIdx(0); }}
                  onKeyDown={e => { if (e.key === 'ArrowDown') { e.preventDefault(); setPalIdx(i => Math.min(palItems.length - 1, i + 1)); } if (e.key === 'ArrowUp') { e.preventDefault(); setPalIdx(i => Math.max(0, i - 1)); } if (e.key === 'Enter') palItems[palIdx]?.run(); }} /></div>
              <div style={{ maxHeight: 380, overflowY: 'auto', padding: 8 }}>
                {palItems.length === 0 && <div className="empty"><div className="bold">No matches for “{palQ}”</div><button className="btn btn-primary btn-sm" style={{ marginTop: 10 }} onClick={() => { setPalette(false); setCreateOrder(true); }}>Create order anyway</button></div>}
                {palItems.map((it, i) => (
                  <button key={i} className={`pal-item ${i === palIdx ? 'on' : ''}`} onMouseEnter={() => setPalIdx(i)} onClick={it.run}>
                    <span className="pill" style={{ background: 'var(--surface2)', color: 'var(--ink2)', minWidth: 64, justifyContent: 'center' }}>{it.kind}</span>
                    <span style={{ flex: 1 }}><span className="bold small" style={{ display: 'block' }}>{it.label}</span><span className="caption">{it.sub}</span></span>{i === palIdx && <span className="caption">↵</span>}
                  </button>
                ))}
              </div>
              <div className="caption" style={{ padding: '10px 18px', borderTop: '1px solid var(--line)' }}>↑↓ navigate · ↵ open · esc close</div>
            </div>
          </div>
        </>
      )}

      {/* ---------- Order drawer + actions ---------- */}
      {selOrder && (
        <Drawer narrow
          title={<div><span style={{ fontSize: 18, fontWeight: 800 }}>Order {selOrder.id}</span> <StatusPill status={selOrder.status} /><div className="caption">{selOrder.date} · via {selOrder.channel} · {selOrder.warehouse}</div></div>}
          onClose={() => setSelOrder(null)}
          footer={<>
            <button className="btn btn-wa-ghost" onClick={() => setWaFor(selOrder)}><MessageCircle size={16} /> WhatsApp</button>
            {selOrder.status === 'New' && <button className="btn btn-primary" onClick={() => setShipFor(selOrder)}><Truck size={16} /> Ship order</button>}
            <button className="btn btn-secondary" onClick={() => downloadInvoice(selOrder, toast)}><FileText size={16} /> Invoice</button>
            <button className="btn btn-ghost danger" style={{ marginLeft: 'auto' }} onClick={() => setCancelFor(selOrder)}>Cancel</button>
          </>}
        >
          <div className="card" style={{ padding: 16, marginBottom: 14, background: 'var(--surface2)', borderColor: 'transparent' }}>
            <div className="between"><div><b>{selOrder.customer}</b><div className="caption">{selOrder.address} · {selOrder.city}, {selOrder.state} · {selOrder.phone}</div></div>
              <div className="row"><button className="icon-btn" aria-label="Call customer" onClick={() => toast({ title: 'Calling (demo)', body: `Calling ${selOrder.customer}…` })}><Phone size={18} /></button>
                <button className="icon-btn" aria-label="WhatsApp customer" onClick={() => setWaFor(selOrder)}><MessageCircle size={18} /></button></div></div>
          </div>
          <h3 className="small bold" style={{ margin: '4px 0 8px' }}>Items</h3>
          {selOrder.items.map(it => (
            <div className="between" key={it.sku} style={{ padding: '9px 0', borderBottom: '1px solid var(--line)' }}>
              <div className="row"><ProductArt sku={it.sku} name={it.name} size={42} /><div><b className="small">{it.name}</b><div className="caption">{it.sku} · ×{it.qty}</div></div></div>
              <b className="num">{inr(it.price * it.qty)}</b>
            </div>
          ))}
          <div style={{ marginTop: 12 }} className="small">
            <div className="between"><span className="muted">Subtotal</span><span className="num">{inr(selOrder.total)}</span></div>
            <div className="between"><span className="muted">Incl. GST (18%)</span><span className="num">{inr(selOrder.gst)}</span></div>
            <div className="between" style={{ marginTop: 6 }}><b>Total {selOrder.payment === 'COD' ? '(collect on delivery)' : ''}</b><b className="num" style={{ fontSize: 16 }}>{inr(selOrder.total)}</b></div>
          </div>
          <div className="card" style={{ padding: 14, marginTop: 16, background: 'var(--surface2)', borderColor: 'transparent' }}>
            <div className="between small"><span className="row"><Truck size={16} color="var(--brand)" /><span><b>{selOrder.payment === 'COD' ? `Collect ${inr(selOrder.total)} on delivery` : `${selOrder.payment} paid ✓`}</b><div className="caption">{selOrder.payment === 'COD' ? 'Confirm on WhatsApp before packing' : 'Transaction confirmed · ' + selOrder.date}</div></span></span><b className="num">{inr(selOrder.total)}</b></div>
            <div className="between small" style={{ marginTop: 10, paddingTop: 10, borderTop: '1px dashed var(--line-strong)' }}><span className="row"><Package size={16} color="var(--brand)" /><span>{selOrder.awb ? <><b>{selOrder.carrier} · AWB {selOrder.awb}</b></> : <><b>Pack by today, 4:00 PM pickup</b><div className="caption">{selOrder.warehouse} → {selOrder.city}, {selOrder.state} · est. 3 days · label not generated</div></>}</span></span></div>
          </div>
          {selOrder.status === 'New' && <div className="banner" style={{ marginTop: 14 }}><MessageCircle size={18} /><span style={{ flex: 1 }}><b>Next step:</b> confirm on WhatsApp, then ship. COD orders need confirmation first.</span><button className="btn btn-wa-ghost btn-sm" onClick={() => setWaFor(selOrder)}>Ping buyer</button></div>}
          <h3 className="small bold" style={{ margin: '20px 0 4px' }}>Timeline</h3>
          <div className="timeline">
            {selOrder.timeline.map((t, i) => <div className="tl-item" key={i}><div className="small bold">{t.label}</div><div className="caption">{t.time}</div></div>)}
            {({ New: ['Confirmed', 'Packed at ' + selOrder.warehouse, 'Shipped', 'Delivered'], Confirmed: ['Packed at ' + selOrder.warehouse, 'Shipped', 'Delivered'], Shipped: ['Delivered'] } as Record<string, string[]>)[selOrder.status]?.map(s => <div className="tl-item future" key={s}><div className="small bold">{s}</div><div className="caption">up next</div></div>)}
          </div>
          <div className="caption" style={{ marginTop: 16 }}>Customer history · <button className="btn btn-ghost btn-sm" style={{ padding: 0, height: 'auto', color: 'var(--brand)' }} onClick={() => { setSelOrder(null); navigate('customers'); }}>View in Customers →</button></div>
          <button className="btn btn-ghost btn-sm" style={{ marginTop: 6, border: '1px dashed var(--line-strong)', width: '100%', justifyContent: 'flex-start', color: 'var(--ink3)' }} onClick={() => toast({ title: 'Note added (demo)', body: 'Internal note saved to this order.' })}><Plus size={14} /> Add internal note…</button>
        </Drawer>
      )}

      {shipFor && <ShipModal order={shipFor} onClose={() => setShipFor(null)} onDone={(awb, carrier) => { updateOrder(shipFor.id, { status: 'Shipped', awb, carrier }, { title: `Order ${shipFor.id} shipped`, body: `${carrier} · AWB ${awb} · buyer notified (demo).` }); setShipFor(null); }} />}
      {cancelFor && <CancelModal order={cancelFor} onClose={() => setCancelFor(null)} onDone={() => { updateOrder(cancelFor.id, { status: 'Cancelled' }, { title: `Order ${cancelFor.id} cancelled`, body: cancelFor.payment === 'COD' ? 'No refund needed (COD).' : 'Refund initiated to source (demo).' }); setCancelFor(null); setSelOrder(null); }} />}
      {waFor && <WhatsAppModal order={waFor} onClose={() => setWaFor(null)} toast={toast} />}
      {createOrder && <CreateOrderModal products={products} onClose={() => setCreateOrder(false)} onCreate={(o) => { setOrders(os => [o, ...os]); setCreateOrder(false); setPage('orders'); toast({ title: `Order ${o.id} created`, body: `${o.customer} · ${inr(o.total)} · ${o.payment}${o.payment === 'COD' ? ' — send confirmation on WhatsApp' : ' paid'} (demo).`, actionLabel: 'View order', onAction: () => openOrder(o.id) }); }} />}

      {/* ---------- AI drawer ---------- */}
      {aiOpen && (
        <Drawer title={<span className="row"><span className="alert-ic" style={{ background: 'var(--warn-bg)', color: 'var(--accent)' }}><Sparkles size={18} /></span> Setu Sahayak <span className="pill" style={{ background: 'var(--warn-bg)', color: 'var(--warn)' }}>AI · demo</span></span>} sub="Answers from your demo data — English / Hindi / Hinglish"
          onClose={() => setAiOpen(false)}
          footer={<form className="row" style={{ flex: 1 }} onSubmit={e => { e.preventDefault(); const q = aiInput.trim(); if (!q) return; setAiMsgs(m => [...m, { role: 'user', text: q }, { role: 'ai', text: aiAnswer(q) }]); setAiInput(''); }}>
            <input className="input" style={{ flex: 1 }} value={aiInput} onChange={e => setAiInput(e.target.value)} placeholder="Ask: why did sales dip? RTO? GST?" aria-label="Ask AI" />
            <button className="btn btn-primary" type="submit">Ask</button></form>}>
          <div className="row" style={{ flexWrap: 'wrap', marginBottom: 16 }}>
            {['Why did sales dip?', 'How is RTO?', 'GST ready?', 'Draft WhatsApp message'].map(s => (
              <button key={s} className="chip" onClick={() => setAiMsgs(m => [...m, { role: 'user', text: s }, { role: 'ai', text: aiAnswer(s) }])}>{s}</button>
            ))}
          </div>
          {aiMsgs.map((m, i) => (
            <div key={i} style={{ display: 'flex', justifyContent: m.role === 'user' ? 'flex-end' : 'flex-start', marginBottom: 10 }}>
              <div style={{ maxWidth: '85%', background: m.role === 'user' ? 'var(--brand)' : 'var(--surface2)', color: m.role === 'user' ? '#fff' : 'var(--ink)', borderRadius: m.role === 'user' ? '14px 14px 4px 14px' : '14px 14px 14px 4px', padding: '11px 14px', fontSize: 13.5 }}>{m.text}</div>
            </div>
          ))}
        </Drawer>
      )}

      <Toasts toasts={toasts} dismiss={dismiss} />
    </toastCtx.Provider>
  );
}

/* ================= Orders page ================= */
function OrdersPage({ ctx, openOrder, onCreate }: { ctx: Ctx; openOrder: (id: string) => void; onCreate: () => void }) {
  const [tab, setTab] = useState('All'); const [q, setQ] = useState(''); const [sel, setSel] = useState<string[]>([]);
  const tabs = ['All', 'New', 'Confirmed', 'Shipped', 'Delivered', 'Returns', 'Cancelled', 'Refunded'];
  const matchTab = (o: Order) => tab === 'All' || (tab === 'Returns' ? o.status === 'Returned' : o.status === tab);
  const list = ctx.orders.filter(o => matchTab(o) && (o.id + o.customer + o.city).toLowerCase().includes(q.toLowerCase()));
  return (
    <>
      <div className="page-head"><div><h1 className="h1">Orders</h1><div className="sub">{ctx.orders.length} demo orders · click a row for the drawer</div></div>
        <div className="row"><button className="btn btn-secondary" onClick={() => { downloadCSV('orders.csv', [['Order', 'Date', 'Customer', 'City', 'Total ₹', 'Payment', 'Channel', 'Status'], ...list.map(o => [o.id, o.date, o.customer, o.city, o.total, o.payment, o.channel, o.status])]); ctx.toast({ title: 'Orders CSV downloaded', body: `${list.length} rows.` }); }}><Download size={16} /> Export</button>
          <button className="btn btn-primary" onClick={onCreate}><Plus size={16} /> Create order</button></div></div>
      <GlanceStrip items={[
        { label: 'New orders', value: String(ctx.orders.filter(o => o.status === 'New').length), dot: 'var(--info)', onClick: () => setTab('New') },
        { label: 'COD to confirm', value: String(ctx.orders.filter(o => o.payment === 'COD' && o.status === 'New').length), dot: 'var(--amber)' },
        { label: 'Shipped', value: String(ctx.orders.filter(o => o.status === 'Shipped').length), dot: '#0369A1', onClick: () => setTab('Shipped') },
        { label: 'Delivered', value: String(ctx.orders.filter(o => o.status === 'Delivered').length), dot: 'var(--success)', onClick: () => setTab('Delivered') },
        { label: 'Returns / RTO', value: String(ctx.orders.filter(o => o.status === 'Returned').length), dot: 'var(--danger)', onClick: () => setTab('Returns') },
      ]} />
      <div className="tabs">{tabs.map(t => <button key={t} className={tab === t ? 'on' : ''} onClick={() => setTab(t)}>{t}<span className="cnt">{t === 'All' ? ctx.orders.length : ctx.orders.filter(o => t === 'Returns' ? o.status === 'Returned' : o.status === t).length}</span></button>)}</div>
      <div className="toolbar"><div className="search-wrap"><Search size={16} /><input className="input" placeholder="Search order #, customer, city…" value={q} onChange={e => setQ(e.target.value)} aria-label="Search orders" /></div>
        <span className="caption">{list.length} results</span>{q && <button className="chip" onClick={() => setQ('')}>“{q}” <X size={13} /></button>}</div>
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}><div className="tbl-wrap"><table className="tbl">
        <thead><tr><th><input type="checkbox" aria-label="Select all orders" checked={list.length > 0 && sel.length === list.length} onChange={e => setSel(e.target.checked ? list.map(o => o.id) : [])} /></th><th>Order</th><th>Customer</th><th>Items</th><th>Payment</th><th>Channel</th><th>Amount</th><th>Status</th></tr></thead>
        <tbody>{list.map(o => (
          <tr key={o.id} className="clickable" onClick={() => openOrder(o.id)}>
            <td onClick={e => e.stopPropagation()}><input type="checkbox" checked={sel.includes(o.id)} onChange={e => setSel(s => e.target.checked ? [...s, o.id] : s.filter(x => x !== o.id))} aria-label={`Select ${o.id}`} /></td>
            <td><b>{o.id}</b><div className="caption">{o.date}</div></td>
            <td><div className="bold small">{o.customer}</div><div className="caption">{o.city}, {o.state}</div></td>
            <td><div className="row">{o.items.slice(0, 2).map(it => <ProductArt key={it.sku} sku={it.sku} name={it.name} size={34} />)}{o.items.length > 2 && <span className="caption">+{o.items.length - 2}</span>}</div></td>
            <td>{o.payment === 'COD' ? <span className="pill" style={{ background: 'var(--warn-bg)', color: 'var(--warn)' }}>◐ COD</span> : <span className="small">{o.payment} ✓</span>}</td>
            <td className="small">{o.channel}</td><td className="num bold">{inr(o.total)}</td><td><StatusPill status={o.status} /></td>
          </tr>))}
        </tbody></table></div>
        {list.length === 0 && <div className="empty"><div className="bold">No orders here</div><p className="sub">Nothing matches this tab + search.</p><button className="btn btn-secondary btn-sm" onClick={() => { setTab('All'); setQ(''); }}>Clear filters</button></div>}
      </div>
      {sel.length > 0 && (
        <div className="bulk-bar"><span className="bold small">{sel.length} selected</span>
          <button className="btn btn-ghost btn-sm" onClick={() => { ctx.setOrders(os => os.map(o => sel.includes(o.id) && o.status === 'New' ? { ...o, status: 'Confirmed' } : o)); ctx.toast({ title: `${sel.length} order(s) confirmed`, body: 'Buyers notified (demo).' }); setSel([]); }}>Confirm</button>
          <button className="btn btn-ghost btn-sm" onClick={() => { downloadCSV('labels.csv', [['Order', 'AWB', 'Customer'], ...sel.map(id => [id, '7712' + Math.floor(Math.random() * 90000 + 10000), ctx.orders.find(o => o.id === id)?.customer ?? ''])]); ctx.toast({ title: 'Labels exported', body: `${sel.length} labels (demo CSV).` }); }}>Print labels</button>
          <button className="btn btn-ghost btn-sm" onClick={() => setSel([])}><X size={14} /> Clear</button></div>
      )}
    </>
  );
}

function NotificationsPage({ notifs, setNotifs, navigate }: { notifs: Notif[]; setNotifs: any; navigate: (p: string) => void }) {
  return (
    <>
      <div className="page-head"><div><h1 className="h1">Notifications</h1><div className="sub">Orders · payments · stock · system</div></div>
        <button className="btn btn-secondary" onClick={() => setNotifs((ns: Notif[]) => ns.map(n => ({ ...n, unread: false })))}>Mark all read</button></div>
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        {notifs.map(n => (
          <div className="alert-row" key={n.id} style={{ padding: '14px 20px', cursor: 'pointer' }} onClick={() => { setNotifs((ns: Notif[]) => ns.map(x => x.id === n.id ? { ...x, unread: false } : x)); if (n.page) navigate(n.page); }}>
            <span className="alert-ic" style={{ background: 'var(--surface2)', color: 'var(--ink2)' }}><Bell size={18} /></span>
            <div style={{ flex: 1 }}><b className="small">{n.title} {n.unread && <span style={{ color: 'var(--brand)' }}>● new</span>}</b><div className="sub small">{n.body}</div></div>
            <span className="caption">{n.time}</span>
          </div>
        ))}
      </div>
    </>
  );
}

/* ================= Modals ================= */
function ShipModal({ order, onClose, onDone }: { order: Order; onClose: () => void; onDone: (awb: string, carrier: string) => void }) {
  const [carrier, setCarrier] = useState('Delhivery'); const [stage, setStage] = useState(0);
  const [awb] = useState('7712' + Math.floor(Math.random() * 90000 + 10000));
  return (
    <Modal title="Ship order" sub={`${order.id} · ${order.customer} · ${order.city}`} onClose={onClose}
      footer={stage === 0
        ? <><button className="btn btn-secondary" onClick={onClose}>Cancel</button><button className="btn btn-primary" onClick={() => setStage(1)}><Printer size={16} /> Generate label</button></>
        : <><button className="btn btn-secondary" onClick={() => setStage(0)}>Back</button><button className="btn btn-primary" onClick={() => onDone(awb, carrier)}><Truck size={16} /> Confirm shipment</button></>}>
      {stage === 0 ? <>
        <Field label="Carrier"><select className="select" value={carrier} onChange={e => setCarrier(e.target.value)}><option>Delhivery</option><option>BlueDart</option><option>XpressBees</option></select></Field>
        <Field label="Warehouse"><select className="select"><option>Pune WH</option><option>Indore WH</option></select></Field>
        <Field label="Package weight"><select className="select"><option>0.5 kg</option><option>1 kg</option><option>2 kg</option></select></Field>
        <p className="caption">AWB {awb} will be generated · buyer gets tracking on WhatsApp (demo).</p>
      </> : (
        <div style={{ border: '2px dashed var(--line)', borderRadius: 14, padding: 20, textAlign: 'center' }}>
          <div className="bold">DELIVERY LABEL (demo)</div>
          <div className="num" style={{ fontFamily: 'monospace', letterSpacing: 3, margin: '10px 0' }}>|||| | |||| | {awb}</div>
          <div className="small">{order.customer} · {order.city}, {order.state}<br />{order.items.map(i => `${i.name} ×${i.qty}`).join(', ')}<br />{order.payment === 'COD' ? <b>Collect cash {inr(order.total)}</b> : 'Prepaid ✓'}</div>
        </div>
      )}
    </Modal>
  );
}
function CancelModal({ order, onClose, onDone }: { order: Order; onClose: () => void; onDone: () => void }) {
  const [reason, setReason] = useState('Customer request');
  return (
    <Modal title="Cancel this order?" sub={`${order.id} · ${inr(order.total)} · ${order.payment}`} onClose={onClose}
      footer={<><button className="btn btn-secondary" onClick={onClose}>Keep order</button><button className="btn btn-danger" onClick={onDone}>Yes, cancel order</button></>}>
      {['Customer request', 'Out of stock', 'Wrong address', 'COD not confirmed', 'Suspected fraud'].map(r => (
        <label key={r} className="row" style={{ padding: '9px 0', cursor: 'pointer' }}><input type="radio" name="cancelReason" checked={reason === r} onChange={() => setReason(r)} /><span className="small bold">{r}</span></label>
      ))}
      <Field label="Note (optional)"><input className="input" placeholder="Internal note…" /></Field>
      <p className="caption">{order.payment === 'COD' ? 'No refund needed — nothing was collected.' : 'Refund goes back to source automatically (demo).'}</p>
    </Modal>
  );
}
function WhatsAppModal({ order, onClose, toast }: { order: Order; onClose: () => void; toast: (t: ToastInput) => void }) {
  const [tpl, setTpl] = useState(0);
  const templates = [
    `Namaste ${order.customer.split(' ')[0]}! Your Kesar & Co. order ${order.id} (${inr(order.total)}) is ${order.status === 'New' ? 'confirmed & being packed' : 'on its way'}. Track: kesar.example/t/${order.id}`,
    `Hi ${order.customer.split(' ')[0]}, payment link for order ${order.id}: kesar.example/pay/${order.id.replace('#', '')} — 10% off with WELCOME10.`,
    `Dhanyavaad ${order.customer.split(' ')[0]}! Hope you loved it. Review karenge to 100 reward points milega: kesar.example/r/${order.id.replace('#', '')}`,
  ];
  return (
    <Modal title="Send on WhatsApp" sub={`${order.customer} · ${order.phone}`} onClose={onClose} width={560}
      footer={<><button className="btn btn-secondary" onClick={onClose}>Cancel</button><button className="btn btn-wa" onClick={() => { toast({ title: 'WhatsApp message sent (demo)', body: `To ${order.customer} · template ${tpl + 1} · ✓✓ delivered mock` }); onClose(); }}><MessageCircle size={16} /> Send message</button></>}>
      <div className="row" style={{ flexWrap: 'wrap', marginBottom: 6 }}>
        {['Order update', 'Payment link', 'Review ask'].map((t, i) => <button key={t} className={`chip ${tpl === i ? 'active' : ''}`} onClick={() => setTpl(i)}>{t}</button>)}
      </div>
      <WhatsAppPreview name="Kesar & Co." time="now">{templates[tpl]}</WhatsAppPreview>
      <p className="caption" style={{ textAlign: 'center' }}>Customer opted in ✓ · Consent logged with timestamp (demo)</p>
    </Modal>
  );
}
function CreateOrderModal({ products, onClose, onCreate }: { products: Product[]; onClose: () => void; onCreate: (o: Order) => void }) {
  const [step, setStep] = useState(0);
  const [name, setName] = useState(''); const [phone, setPhone] = useState(''); const [city, setCity] = useState('Pune');
  const [prodId, setProdId] = useState(products.find(p => p.price > 0)?.id ?? ''); const [qty, setQty] = useState(1);
  const [pay, setPay] = useState<'UPI' | 'COD' | 'Card'>('UPI');
  const prod = products.find(p => p.id === prodId);
  const total = (prod?.price ?? 0) * qty;
  const err = step === 0 && (!name.trim() || phone.replace(/\D/g, '').length < 10) ? 'Add customer name + 10-digit mobile' : '';
  const make = (): Order => ({
    id: '#' + (10483 + Math.floor(Math.random() * 400)), date: 'Just now', customer: name, city, state: 'MH', phone,
    items: [{ name: prod!.name, qty: Number(qty), price: prod!.price, sku: prod!.sku }], total,
    payment: pay, channel: 'Own store', status: 'New', warehouse: 'Pune WH', gst: Math.round(total * 18 / 118),
    timeline: [{ label: 'Order placed (manual)', time: 'Just now' }, ...(pay === 'COD' ? [] : [{ label: 'Payment confirmed', time: 'Just now' }])],
  });
  return (
    <Modal title="Create order" sub={`Step ${step + 1} of 3 — ${['Customer', 'Items', 'Payment'][step]}`} onClose={onClose} width={560}
      footer={<><button className="btn btn-secondary" onClick={onClose}>Cancel</button>
        {step < 2
          ? <button className="btn btn-primary" disabled={!!err} onClick={() => setStep(step + 1)} title={err || undefined}>Continue →</button>
          : <button className="btn btn-primary" onClick={() => onCreate(make())}>Create order · {inr(total)}</button>}</>}>
      <div className="progress" style={{ marginBottom: 18 }}><i style={{ width: `${(step + 1) / 3 * 100}%` }} /></div>
      {step === 0 && <>
        <Field label="Customer name" error={name === '' ? undefined : undefined}><input className="input" value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Priya Nair" autoFocus /></Field>
        <Field label="Mobile (WhatsApp)" hint="10 digits · used for tracking & invoices"><input className="input num" value={phone} onChange={e => setPhone(e.target.value)} placeholder="+91 98XXX XXXXX" /></Field>
        <Field label="City"><input className="input" value={city} onChange={e => setCity(e.target.value)} /></Field>
        {err && step > 0 && <div className="caption" style={{ color: 'var(--danger)' }}>{err}</div>}
      </>}
      {step === 1 && <>
        <Field label="Product"><select className="select" value={prodId} onChange={e => setProdId(e.target.value)}>{products.filter(p => p.price > 0).map(p => <option key={p.id} value={p.id}>{p.name} — {inr(p.price)}</option>)}</select></Field>
        <Field label="Quantity"><input className="input num" type="number" min={1} value={qty} onChange={e => setQty(Math.max(1, Number(e.target.value)))} /></Field>
        <div className="card small" style={{ padding: 14, background: 'var(--surface2)' }}>{prod?.name} ×{qty} = <b className="num">{inr(total)}</b> <span className="caption">(incl. GST {inr(Math.round(total * 18 / 118))})</span></div>
      </>}
      {step === 2 && <>
        <div className="field"><label>Payment</label>
          <div className="row">{(['UPI', 'Card', 'COD'] as const).map(p => <button key={p} className={`chip ${pay === p ? 'active' : ''}`} onClick={() => setPay(p)}>{p === 'COD' ? '◐ COD' : p === 'UPI' ? 'UPI link' : 'Card'}</button>)}</div></div>
        <div className="card small" style={{ padding: 14, background: 'var(--surface2)' }}>
          {name} · {city}<br />{prod?.name} ×{qty}<br /><b className="num">{pay === 'COD' ? `Collect ${inr(total)} on delivery` : `Charge ${inr(total)} via ${pay}`}</b>
        </div>
      </>}
    </Modal>
  );
}
function downloadInvoice(o: Order, toast: (t: ToastInput) => void) {
  const lines = [
    'KESAR & CO. — TAX INVOICE (DEMO)', 'GSTIN 27AAKCK1234F1Z5 · Pune, Maharashtra', '='.repeat(44),
    `Invoice: INV${o.id.slice(1)}   Date: ${o.date}`, `Bill to: ${o.customer}, ${o.city} (${o.state})`, `Payment: ${o.payment}`,
    '-'.repeat(44), ...o.items.map(i => `${i.name} (${i.sku})  x${i.qty}  @ ${inr(i.price)} = ${inr(i.price * i.qty)}`),
    '-'.repeat(44), `Taxable value: ${inr(Math.round(o.total / 1.18))}`, `GST 18%: ${inr(o.gst)}`, `TOTAL: ${inr(o.total)}`, '', 'Thank you for shopping with Kesar & Co. (demo invoice — no real tax document)',
  ].join('\n');
  const url = URL.createObjectURL(new Blob([lines], { type: 'text/plain' }));
  const a = document.createElement('a'); a.href = url; a.download = `invoice${o.id}.txt`; a.click(); setTimeout(() => URL.revokeObjectURL(url), 800);
  toast({ title: `Invoice ${o.id} downloaded`, body: 'Incl. GST breakdown (demo text invoice).' });
}
