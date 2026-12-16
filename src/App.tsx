import { useCallback, useEffect, useMemo, useRef, useState, type ComponentType, type Dispatch, type SetStateAction } from 'react';
import {
  BarChart3, Bell, Boxes, Calendar, Check,
  ChevronDown, ChevronRight, Clock, Download, FileText, IndianRupee, LayoutGrid, LifeBuoy, LogOut,
  Megaphone, Menu, MessageCircle, Moon, Package, Palette, Phone, Plus, Printer, RotateCcw, Search, Settings,
  ShieldCheck, ShoppingBag, Sparkles, Star, Store, Sun, Truck, Users, Wallet, X, Zap,
  type IconProps,
} from './icons';
import {
  COLOR_THEMES, downloadCSV, inr, revenueValues, ordersPerDay, seedNotifs, seedOrders, seedProducts,
  type Notif, type Order, type OrderStatus, type Product,
} from './data';
import {
  Avatar, Drawer, EmptyState, Field, LiveDot, LiveTrack, LogoMark, Modal, Pagination, SortIcon,
  StatusPill, Toasts, WhatsAppPreview, toastCtx, type Toast, type ToastInput,
} from './ui';
import { TableShell } from './Table';
import { OrderPipeline } from './OrderPipeline';
import { DashboardPage } from './DashboardPage';
import { ProductArt } from './ProductArt';
import { ChannelArt, channelIdFor } from './ChannelArt';
import { ErrorBoundary } from './ErrorBoundary';
import { useCountUp } from './charts';
import { IsoBell, IsoDeliveryBox } from './illustrations';
import Landing from './Landing';
import Login from './Login';
import { type Ctx } from './pages2';
import { ProductsPage } from './ProductsPage';
import { CustomersPage } from './CustomersPage';
import { MarketingPage } from './MarketingPage';
import { ReviewsPage } from './ReviewsPage';
import { ChannelsPage } from './ChannelsPage';
import { ShippingPage } from './ShippingPage';
import { HelpPage } from './HelpPage';
import { SettingsPage } from './SettingsPage';
import { AutomationsPage } from './AutomationsPage';
import { InventoryPage } from './InventoryPage';
import { AnalyticsPage } from './AnalyticsPage';
import { FinancePage } from './FinancePage';

const NAV: { group?: string; key: string; label: string; icon: ComponentType<IconProps>; badge?: string }[] = [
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

const FEED_POOL: [string, string][] = [
  ['Label printed · Delhivery', 'AWB 771209388'],
  ['Order paid via UPI', '₹899 · #10484'],
  ['COD confirmed on WhatsApp', 'Jaipur · ₹1,199'],
  ['Stock received · Pune WH', 'KC-HO-001 +120 units'],
  ['Payout initiated', '₹4,72,470 · HDFC••4821'],
];

export default function App() {
  const [view, setView] = useState<'landing' | 'app' | 'login'>('landing');
  const [page, setPage] = useState('overview');
  const [orders, setOrders] = useState<Order[]>(seedOrders);
  const [products, setProducts] = useState<Product[]>(seedProducts);
  const [notifs, setNotifs] = useState<Notif[]>(seedNotifs);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [collapsed, setCollapsed] = useState(false);
  const [dark, setDark] = useState(false);
  const [colorTheme, setColorTheme] = useState('midnight');
  const [rangeKey, setRangeKey] = useState('Last 30 days');
  const [refreshing, setRefreshing] = useState(false);
  const range = RANGES[rangeKey];
  const [panel, setPanel] = useState<'' | 'bell' | 'help' | 'profile' | 'range' | 'new' | 'store'>('');
  const [palette, setPalette] = useState(false);
  const [palQ, setPalQ] = useState('');
  const [palIdx, setPalIdx] = useState(0);
  const [selOrder, setSelOrder] = useState<Order | null>(null);
  const [shipFor, setShipFor] = useState<Order | null>(null);
  const [cancelFor, setCancelFor] = useState<Order | null>(null);
  const [waFor, setWaFor] = useState<Order | null>(null);
  const [createOrder, setCreateOrder] = useState(false);
  const [aiOpen, setAiOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [noteOpen, setNoteOpen] = useState(false);
  const [noteText, setNoteText] = useState('');
  const [aiMsgs, setAiMsgs] = useState<{ role: 'user' | 'ai'; text: string }[]>([
    { role: 'ai', text: 'Namaste! I’m Setu Sahayak. Ask me about sales, RTO, GST or drafts — try “Why did sales dip?”' },
  ]);
  const [aiInput, setAiInput] = useState('');
  const idRef = useRef(1);

  const heroVal = useCountUp(1842350 * range.factor);
  const ordersVal = useCountUp(1864 * range.factor);
  const aovVal = useCountUp(988);
  const unread = notifs.filter(n => n.unread).length;
  const newCount = orders.filter(o => o.status === 'New').length;
  const lowCount = products.filter(p => p.status === 'Active' && p.stock <= p.reorder).length;

  const [feed, setFeed] = useState<{ id: number; time: string; label: string; sub: string }[]>([
    { id: 5, time: '11:50 AM', label: 'Campaign sent · 61% read', sub: '240 carts' },
    { id: 4, time: '11:42 AM', label: 'Order paid via UPI', sub: '#10482 · Priya' },
    { id: 3, time: '11:08 AM', label: 'COD order confirmed', sub: '#10481 · Ankit' },
    { id: 2, time: '10:15 AM', label: 'RTO picked up', sub: '#10477 · Arjun' },
    { id: 1, time: '09:02 AM', label: 'Refund ₹999 approved', sub: '#10476' },
  ]);
  const feedClock = useRef(11 * 60 + 50);
  const feedIdx = useRef(0);
  useEffect(() => {
    if (page !== 'overview') return;
    const id = setInterval(() => {
      const [label, sub] = FEED_POOL[feedIdx.current % FEED_POOL.length]; feedIdx.current++;
      feedClock.current += [2, 3, 1, 4][feedIdx.current % 4];
      const m = feedClock.current; const h24 = Math.floor(m / 60); const h = h24 % 12 || 12;
      const time = `${h}:${String(m % 60).padStart(2, '0')} ${h24 < 12 ? 'AM' : 'PM'}`;
      setFeed(prev => [{ id: Date.now(), time, label, sub }, ...prev].slice(0, 5));
    }, 9000);
    return () => clearInterval(id);
  }, [page]);

  const toast = useCallback((t: ToastInput) => {
    const id = idRef.current++;
    setToasts(ts => [...ts.slice(-3), { ...t, id }]);
    setTimeout(() => setToasts(ts => ts.filter(x => x.id !== id)), t.kind === 'error' ? 8000 : 4500);
  }, []);
  const dismiss = (id: number) => setToasts(ts => ts.filter(x => x.id !== id));

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : '';
    document.documentElement.dataset.palette = colorTheme !== 'midnight' ? colorTheme : '';
  }, [dark, colorTheme, view]);
  useEffect(() => {
    const f = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setPalette(p => !p); setPalQ(''); setPalIdx(0); }
      if (e.key === 'Escape') { setPanel(''); setPalette(false); setMoreOpen(false); }
    };
    const md = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      if (panel && !t.closest('.anchor')) setPanel('');
    };
    window.addEventListener('keydown', f);
    window.addEventListener('mousedown', md);
    return () => { window.removeEventListener('keydown', f); window.removeEventListener('mousedown', md); };
  }, [panel]);

  useEffect(() => { if (selOrder) setSelOrder(orders.find(o => o.id === selOrder.id) ?? null); }, [orders]); // eslint-disable-line

  const navigate = useCallback((p: string) => { setPage(p); setPanel(''); setPalette(false); setView('app'); window.scrollTo({ top: 0 }); }, []);
  const openOrder = useCallback((id: string) => { const o = orders.find(x => x.id === id); if (o) { setSelOrder(o); setNoteOpen(false); setNoteText(''); } }, [orders]);
  const ctx: Ctx = { toast, navigate, openOrder, orders, setOrders, products, setProducts, dark, setDark, colorTheme, setColorTheme };

  const selectRange = (r: string) => {
    setRangeKey(r);
    setPanel('');
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 220);
    toast({ title: `Range: ${r}`, body: 'All KPIs and charts updated (demo).' });
  };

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
    if (s.includes('rto')) return `Your RTO rate is 6.8% (amber zone). Worst: COD orders above ₹2,000 to unknown pincodes. Fix: enable partial-COD (₹199 advance) in Settings → Payments. ${orders.filter(o => o.status === 'Returned').length} return(s) waiting in the Shipping queue.`;
    if (s.includes('gst') || s.includes('invoice')) return 'GSTR-1 for January is ready: 214 invoices, tax ₹3,12,480. Download it from Finance → Download GST pack. Filing due 11 Feb.';
    if (s.includes('draft') || s.includes('whatsapp') || s.includes('message')) return 'Here’s a draft: “Namaste {{name}}! Your Kesar & Co. order {{order_id}} is packed. Track it here: {{awb_link}}. Reply YES if anything looks wrong.” — open any order drawer to send.';
    if (s.includes('stock') || s.includes('low')) return `Low stock right now: ${products.filter(p => p.status === 'Active' && p.stock <= p.reorder).map(p => `${p.name} (${p.stock} left)`).join(', ') || 'none'}. Record a purchase from Inventory to restock.`;
    return `Net revenue (30d) is ₹18,42,350, up 12.4%. Best seller: Vitamin C Serum (₹4,60,288). ${newCount} new order(s) need attention. Ask me about RTO, GST, stock or a WhatsApp draft.`;
  };

  if (view === 'login') {
    return (
      <toastCtx.Provider value={toast}>
        <Login onBack={() => setView('landing')} onSuccess={() => { setView('app'); setPage('overview'); toast({ title: 'Welcome back, Aarav', body: 'Signed in with demo OTP · Kesar & Co. store loaded.' }); }} />
        <Toasts toasts={toasts} dismiss={dismiss} />
      </toastCtx.Provider>
    );
  }
  if (view === 'landing') {
    return (
      <toastCtx.Provider value={toast}>
        <Landing openDemo={() => { setView('app'); setPage('overview'); }} onLogin={() => setView('login')} toast={toast} dark={dark} onToggleTheme={() => { setDark(d => !d); toast({ title: dark ? 'Light theme' : 'Dark theme', body: 'Preference saved for this demo.' }); }} />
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
      <div className="app" data-theme={dark ? 'dark' : undefined} data-palette={colorTheme !== 'midnight' ? colorTheme : undefined}>
        {/* ---------- Modern Sidebar ---------- */}
        <aside className={`sidebar ${collapsed ? 'collapsed' : ''}`} aria-label="Main navigation">
          <div className="side-top">
            <div className="logo">
              <LogoMark size={32} />
              <div className="logo-txt" style={{ minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span>KartSetu</span>
                  <span className="side-ver">OS</span>
                </div>
              </div>
            </div>
            <button
              type="button"
              className="side-collapse hide-m"
              onClick={() => setCollapsed(c => !c)}
              aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
              <ChevronRight size={15} style={{ transform: collapsed ? 'rotate(0deg)' : 'rotate(180deg)', transition: 'transform var(--dur-hover) var(--ease-out)' }} />
            </button>
          </div>

          <div className="side-store">
            <LiveDot />
            <span className="lbl" style={{ flex: 1, minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>Kesar &amp; Co.</span>
            <span className="side-pickup lbl">4 PM</span>
          </div>

          <nav className="side-scroll">
            {NAV.map(n => (
              <div key={n.key}>
                {n.group && <div className="side-group"><span>{n.group}</span></div>}
                <button className={`side-item ${page === n.key ? 'active' : ''}`} onClick={() => navigate(n.key)} title={collapsed ? n.label : undefined} aria-current={page === n.key ? 'page' : undefined}>
                  <span className="side-ic"><n.icon size={17} strokeWidth={1.8} /></span>
                  <span className="lbl">{n.label}</span>
                  {n.badge === 'new' && newCount > 0 && <span className="n-badge">{newCount}</span>}
                  {n.badge === 'low' && lowCount > 0 && <span className="n-badge danger">{lowCount}</span>}
                  {n.badge === '2' && <span className="n-badge danger">2</span>}
                </button>
              </div>
            ))}
            <div className="side-group" style={{ marginTop: 6 }}><span>Account</span></div>
            <button className={`side-item ${page === 'settings' ? 'active' : ''}`} onClick={() => navigate('settings')} title={collapsed ? 'Settings' : undefined} aria-current={page === 'settings' ? 'page' : undefined}>
              <span className="side-ic"><Settings size={17} strokeWidth={1.8} /></span>
              <span className="lbl">Settings</span>
            </button>
            <button className={`side-item ${page === 'help' ? 'active' : ''}`} onClick={() => navigate('help')} title={collapsed ? 'Help & support' : undefined} aria-current={page === 'help' ? 'page' : undefined}>
              <span className="side-ic"><LifeBuoy size={17} strokeWidth={1.8} /></span>
              <span className="lbl">Help &amp; support</span>
            </button>
          </nav>

          <div className="side-dock">
            <div className="plan-txt">
              <div className="between" style={{ marginBottom: 6 }}>
                <span className="small bold" style={{ color: 'var(--sidebar-ink)' }}>Growth plan</span>
                <button
                  type="button"
                  className="side-up"
                  onClick={() => toast({ title: 'Growth plan', body: 'Scale (₹5,999/mo) unlocks unlimited orders + 3 warehouses. Demo — no checkout.' })}
                >
                  Upgrade <ChevronRight size={12} className="arrow-shift" />
                </button>
              </div>
              <div className="bar"><i style={{ width: '62%' }} /></div>
              <div className="between" style={{ marginTop: 6 }}>
                <span className="caption num" style={{ color: 'var(--sidebar-mut)' }}>1,240 / 2,000 orders</span>
                <button
                  type="button"
                  className="side-theme-btn"
                  aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
                  title={dark ? 'Light mode' : 'Dark mode'}
                  onClick={() => { setDark(d => !d); toast({ title: dark ? 'Light mode' : 'Dark mode', body: 'Preference saved for this demo.' }); }}
                >
                  {dark ? <Sun size={14} /> : <Moon size={14} />}
                </button>
              </div>
            </div>
          </div>
        </aside>

        {/* ---------- Main ---------- */}
        <div className="main">
          <header className="topbar">
            <button className="icon-btn quiet hide-m" onClick={() => setCollapsed(c => !c)} aria-label="Collapse sidebar"><Menu size={18} /></button>
            <button className="search-btn" onClick={() => { setPalette(true); setPalIdx(0); }} aria-label="Search orders, products, customers… Ctrl K">
              <Search size={16} />
              <span className="ph" style={{ flex: 1 }}>Search orders, products, customers…</span>
              <kbd>Ctrl K</kbd>
            </button>

            <div className="anchor hide-m">
              <button className="chip" onClick={() => setPanel(panel === 'store' ? '' : 'store')} aria-expanded={panel === 'store'}><Store size={16} /> Kesar &amp; Co. <ChevronDown size={14} /></button>
              {panel === 'store' && (
                <div className="pop abs-left" style={{ width: 260, padding: 8 }} role="menu">
                  <div className="menu-item" style={{ cursor: 'default' }}><Store size={16} /><div><b className="small">Kesar &amp; Co.</b><div className="caption" style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>Pune WH · <ShieldCheck size={14} color="var(--success)" /> GSTIN active</div></div></div>
                  <button className="menu-item" onClick={() => { toast({ title: 'Add store (demo)', body: 'Growth plan allows 1 store in this demo.' }); setPanel(''); }}><Plus size={16} /> Add store</button>
                </div>
              )}
            </div>

            <div className="anchor">
              <button className="chip" onClick={() => setPanel(panel === 'range' ? '' : 'range')} aria-expanded={panel === 'range'} aria-label={`Date range: ${range.label}`}><Calendar size={16} /> <span className="hide-m">{range.label}</span><ChevronDown size={14} className="hide-m" /></button>
              {panel === 'range' && (
                <div className="pop abs-left" style={{ width: 220, padding: 8 }} role="menu">
                  {Object.keys(RANGES).map(r => (
                    <button key={r} className="menu-item" onClick={() => selectRange(r)}>
                      <span style={{ width: 16, display: 'inline-flex' }}>{rangeKey === r && <Check size={14} color="var(--brand)" />}</span>
                      {r}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <span style={{ flex: 1 }} />

            <div className="anchor hide-m">
              <div className="split">
                <button className="btn btn-primary" onClick={() => setCreateOrder(true)}><Plus size={16} /> New order</button>
                <button className="btn btn-primary" aria-label="More create options" aria-expanded={panel === 'new'} onClick={() => setPanel(panel === 'new' ? '' : 'new')}><ChevronDown size={14} /></button>
              </div>
              {panel === 'new' && (
                <div className="pop abs" style={{ width: 210, padding: 8 }} role="menu">
                  {([['New order', () => setCreateOrder(true)], ['Add product', () => navigate('products')], ['Add customer', () => navigate('customers')], ['New discount', () => navigate('marketing')]] as [string, () => void][]).map(([l, fn]) => (
                    <button key={l} className="menu-item" onClick={() => { fn(); setPanel(''); }}>{l}</button>
                  ))}
                </div>
              )}
            </div>

            <button className="icon-btn btn-primary show-m" onClick={() => setCreateOrder(true)} aria-label="New order"><Plus size={18} /></button>
            <button className="icon-btn quiet ai" onClick={() => setAiOpen(true)} aria-label="Ask Setu Sahayak AI" title="Setu Sahayak AI"><Sparkles size={18} /></button>

            <div className="anchor">
              <button className="icon-btn quiet" onClick={() => setPanel(panel === 'bell' ? '' : 'bell')} aria-expanded={panel === 'bell'} aria-label={`Notifications, ${unread} unread`}>
                <Bell size={18} />
                {unread > 0 && <span className="dot">{unread > 9 ? '9+' : unread}</span>}
              </button>
              {panel === 'bell' && (
                <div className="pop abs" style={{ width: 'min(390px,92vw)', maxHeight: '78vh', overflowY: 'auto' }} role="dialog" aria-label="Notifications">
                  <div className="between" style={{ padding: '12px 14px 8px' }}><b>Notifications</b><button className="btn btn-ghost btn-sm" onClick={() => { const prev = notifs; setNotifs(ns => ns.map(n => ({ ...n, unread: false }))); toast({ title: 'All marked read', actionLabel: 'Undo', onAction: () => setNotifs(prev) }); }}>Mark all read</button></div>
                  {notifs.map(n => (
                    <button key={n.id} className="menu-item" style={{ alignItems: 'flex-start', borderRadius: 8, padding: '10px 12px' }} onClick={() => { setNotifs(ns => ns.map(x => x.id === n.id ? { ...x, unread: false } : x)); if (n.page) navigate(n.page); setPanel(''); }}>
                      <span className="alert-ic" style={{ background: 'var(--surface2)', color: 'var(--ink2)', width: 34, height: 34 }}>{n.kind === 'Payments' ? <Wallet size={16} /> : n.kind === 'Stock' ? <Package size={16} /> : n.kind === 'Orders' ? <ShoppingBag size={16} /> : <Bell size={16} />}</span>
                      <span style={{ flex: 1, minWidth: 0 }}>
                        <span className="bold small" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>{n.title} {n.unread && <span className="pdot" style={{ width: 7, height: 7, borderRadius: 99, background: 'var(--brand)', flex: 'none' }} />}</span>
                        <span className="sub small" style={{ display: 'block' }}>{n.body}</span>
                        <span className="caption">{n.time}</span>
                      </span>
                    </button>
                  ))}
                  <div style={{ padding: '8px 12px', textAlign: 'center', borderTop: '1px solid var(--line)' }}><button className="btn btn-ghost btn-sm" onClick={() => navigate('notifications')}>View all notifications</button></div>
                </div>
              )}
            </div>

            <div className="anchor hide-m">
              <button className="icon-btn quiet" onClick={() => setPanel(panel === 'help' ? '' : 'help')} aria-expanded={panel === 'help'} aria-label="Help"><LifeBuoy size={18} /></button>
              {panel === 'help' && (
                <div className="pop abs" style={{ width: 240, padding: 8 }} role="menu">
                  {([['Documentation', () => navigate('help')], ['WhatsApp support', () => toast({ title: 'WhatsApp support (demo)', body: '10 AM–7 PM IST · median reply 14 min.' })], ['Keyboard shortcuts', () => toast({ title: 'Shortcuts', body: 'Ctrl/⌘+K search · Esc close panels · Tab through charts & controls.' })], ["What's new", () => toast({ title: 'v2.4.1', body: 'GST pack export · partial COD · faster labels.' })]] as [string, () => void][]).map(([l, fn]) => (
                    <button key={l} className="menu-item" onClick={() => { fn(); setPanel(''); }}>{l}</button>
                  ))}
                </div>
              )}
            </div>

            <div className="anchor">
              <button className="avatar-btn" onClick={() => setPanel(panel === 'profile' ? '' : 'profile')} aria-expanded={panel === 'profile'} aria-label="AM, profile menu"><Avatar name="Aarav Mehta" size={40} className="top" /></button>
              {panel === 'profile' && (
                <div className="pop abs" style={{ width: 300, padding: 16 }} role="dialog" aria-label="Profile">
                  <div className="row" style={{ marginBottom: 12 }}>
                    <Avatar name="Aarav Mehta" size={44} className="lg" />
                    <div>
                      <b>Aarav Mehta</b>
                      <div className="caption" style={{ display: 'flex', alignItems: 'center', gap: 5, marginTop: 2 }}>
                        Owner · Kesar &amp; Co.
                        <span className="pill" style={{ background: 'var(--success-bg)', color: 'var(--success)', height: 20 }}><ShieldCheck size={14} /> GST</span>
                      </div>
                    </div>
                  </div>
                  <div className="small muted" style={{ marginBottom: 8 }}>Plan: <b style={{ color: 'var(--ink)' }}>Growth</b> · 1,240/2,000 orders</div>
                  <div className="progress amber" style={{ marginBottom: 14 }}><i style={{ width: '62%' }} /></div>
                  <button className="menu-item" onClick={() => { setDark(d => !d); toast({ title: dark ? 'Light mode' : 'Dark mode', body: 'Preference saved for this demo.' }); }}>{dark ? <Sun size={16} /> : <Moon size={16} />} {dark ? 'Light mode' : 'Dark mode'}</button>
                  <div style={{ padding: '8px 6px 6px' }}>
                    <div className="caption bold" style={{ display: 'flex', alignItems: 'center', gap: 5, marginBottom: 7 }}><Palette size={14} /> Theme color ({COLOR_THEMES.find(t => t.id === colorTheme)?.name})</div>
                    <div className="theme-grid compact">
                      {COLOR_THEMES.map(t => (
                        <button
                          key={t.id}
                          type="button"
                          title={t.name}
                          aria-label={`Theme ${t.name}`}
                          aria-pressed={colorTheme === t.id}
                          className={`theme-swatch ${colorTheme === t.id ? 'on' : ''}`}
                          onClick={() => { setColorTheme(t.id); toast({ title: `Theme: ${t.name}`, body: dark ? 'Dark variant active.' : 'Light variant active.' }); }}
                        >
                          <span className="theme-dot" style={{ background: `linear-gradient(135deg, ${dark ? t.darkSwatch : t.lightSwatch} 65%, ${t.accentSwatch} 65%)` }} />
                        </button>
                      ))}
                    </div>
                  </div>
                  <button className="menu-item" onClick={() => navigate('settings')}><Settings size={16} /> Settings &amp; team</button>
                  <button className="menu-item" onClick={() => navigate('help')}><LifeBuoy size={16} /> Help &amp; shortcuts (?)</button>
                  <button className="menu-item" onClick={() => navigate('finance')}><IndianRupee size={16} /> Billing &amp; GST invoices</button>
                  <hr style={{ border: 0, borderTop: '1px solid var(--line)', margin: '10px 0' }} />
                  <button className="menu-item danger" onClick={() => { setView('landing'); toast({ title: 'Logged out (demo)', body: 'See you soon, Aarav.' }); }}><LogOut size={16} /> Log out</button>
                  <div className="caption" style={{ marginTop: 8 }}>KartSetu demo v1.0 · Sample data only</div>
                </div>
              )}
            </div>
          </header>

          <main className="content" key={page}>
          <ErrorBoundary onReset={() => navigate('overview')}>
            {page === 'overview' && (
              <DashboardPage
                rangeCompare={range.compare}
                heroVal={heroVal}
                supportKpis={supportKpis}
                chart={chartSlice}
                refreshing={refreshing}
                feed={feed}
                orders={orders}
                products={products}
                lowCount={lowCount}
                newCount={newCount}
                onNavigate={navigate}
                onOpenOrder={openOrder}
                onExportReport={() => { downloadCSV('sales-report.csv', [['Day', 'Revenue ₹', 'Orders'], ...revenueValues.map((v, i) => [`${i + 1} Jan`, v, ordersPerDay[i]])]); toast({ title: 'Report downloaded', body: 'sales-report.csv saved.' }); }}
                onSchedule={() => toast({ title: 'Report scheduled', body: 'Every Monday 9 AM · XLSX to aarav@kesar.example (demo).' })}
              />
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
          </ErrorBoundary>
          </main>

          {/* mobile bottom nav */}
          <nav className="bottom-nav" aria-label="Mobile navigation">
            {([['overview', LayoutGrid, 'Home'], ['orders', ShoppingBag, 'Orders'], ['products', Package, 'Products'], ['finance', Wallet, 'Finance']] as [string, ComponentType<IconProps>, string][]).map(([k, Icon, l]) => (
              <button key={k} className={page === k ? 'on' : ''} onClick={() => navigate(k)} aria-current={page === k ? 'page' : undefined}><Icon size={20} />{l}</button>
            ))}
            <button className={moreOpen ? 'on' : ''} onClick={() => setMoreOpen(o => !o)} aria-expanded={moreOpen}><Menu size={20} />More</button>
          </nav>

          {moreOpen && (
            <>
              <button type="button" className="scrim" onClick={() => setMoreOpen(false)} style={{ zIndex: 75 }} aria-label="Close menu" />
              <div className="more-sheet" role="dialog" aria-modal="true" aria-label="More pages">
                <div className="between" style={{ marginBottom: 12 }}><b>All pages</b><button className="icon-btn quiet" onClick={() => setMoreOpen(false)} aria-label="Close menu"><X size={18} /></button></div>
                <div className="more-grid">
                  {NAV.map(n => (
                    <button key={n.key} className="card" style={{ padding: '14px 8px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 7, fontSize: 12, fontWeight: 600, borderColor: page === n.key ? 'var(--brand)' : undefined }} onClick={() => { navigate(n.key); setMoreOpen(false); }}>
                      <n.icon size={20} color={page === n.key ? 'var(--brand)' : 'var(--ink2)'} />{n.label}
                    </button>
                  ))}
                </div>
                <div className="row" style={{ marginTop: 12, flexWrap: 'wrap' }}>
                  <button className="btn btn-secondary" style={{ flex: 1 }} onClick={() => { navigate('settings'); setMoreOpen(false); }}><Settings size={16} /> Settings</button>
                  <button className="btn btn-secondary" style={{ flex: 1 }} onClick={() => { navigate('notifications'); setMoreOpen(false); }}><Bell size={16} /> Alerts{unread > 0 ? ` (${unread})` : ''}</button>
                  <button className="btn btn-secondary" style={{ flex: 1 }} onClick={() => { navigate('help'); setMoreOpen(false); }}><LifeBuoy size={16} /> Help</button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* ---------- ⌘K palette ---------- */}
      {palette && (
        <>
          <button type="button" className="scrim" onClick={() => setPalette(false)} aria-label="Close search" />
          <div className="palette">
            <div className="palette-box" role="dialog" aria-modal="true" aria-label="Command palette">
              <div className="row" style={{ padding: '0 16px', borderBottom: '1px solid var(--line)' }}>
                <Search size={18} color="var(--ink3)" />
                <input autoFocus placeholder="Search pages, orders, products… try “10482”" value={palQ} onChange={e => { setPalQ(e.target.value); setPalIdx(0); }}
                  onKeyDown={e => { if (e.key === 'ArrowDown') { e.preventDefault(); setPalIdx(i => Math.min(palItems.length - 1, i + 1)); } if (e.key === 'ArrowUp') { e.preventDefault(); setPalIdx(i => Math.max(0, i - 1)); } if (e.key === 'Enter') palItems[palIdx]?.run(); }} />
              </div>
              <div style={{ maxHeight: 380, overflowY: 'auto', padding: 8 }}>
                {palItems.length === 0 && <div className="empty"><div className="bold">No matches for “{palQ}”</div><button className="btn btn-primary btn-sm" style={{ marginTop: 10 }} onClick={() => { setPalette(false); setCreateOrder(true); }}>Create order anyway</button></div>}
                {palItems.map((it, i) => (
                  <button key={i} className={`pal-item ${i === palIdx ? 'on' : ''}`} onMouseEnter={() => setPalIdx(i)} onClick={it.run}>
                    <span className="pill" style={{ background: 'var(--surface2)', color: 'var(--ink2)', minWidth: 64, justifyContent: 'center' }}>{it.kind}</span>
                    <span style={{ flex: 1, minWidth: 0 }}><span className="bold small" style={{ display: 'block' }}>{it.label}</span><span className="caption">{it.sub}</span></span>
                    {i === palIdx && <span className="caption">Enter</span>}
                  </button>
                ))}
              </div>
              <div className="caption" style={{ padding: '10px 18px', borderTop: '1px solid var(--line)' }}>Arrow keys navigate · Enter open · Esc close</div>
            </div>
          </div>
        </>
      )}

      {/* ---------- Order drawer + actions ---------- */}
      {selOrder && (
        <Drawer narrow ariaLabel={`Order ${selOrder.id}`}
          title={<div className="row" style={{ flexWrap: 'wrap', gap: 8 }}><span style={{ fontSize: 18, fontWeight: 800 }}>Order {selOrder.id}</span> <StatusPill status={selOrder.status} /></div>}
          sub={`${selOrder.date} · via ${selOrder.channel} · ${selOrder.warehouse}`}
          onClose={() => setSelOrder(null)}
          footer={<>
            <button className="btn btn-wa-ghost" onClick={() => setWaFor(selOrder)}><MessageCircle size={16} /> WhatsApp</button>
            {selOrder.status === 'New' && selOrder.payment === 'COD' && (
              <button className="btn btn-secondary" onClick={() => updateOrder(selOrder.id, { status: 'Confirmed' }, { title: `Order ${selOrder.id} confirmed`, body: 'COD verified — ready to pack & ship.' })}><Check size={16} /> Confirm COD</button>
            )}
            {(selOrder.status === 'New' || selOrder.status === 'Confirmed') && (
              <button className="btn btn-primary" onClick={() => setShipFor(selOrder)}><Truck size={16} /> Ship order</button>
            )}
            {selOrder.status === 'Delivered' && (
              <button className="btn btn-secondary" onClick={() => updateOrder(selOrder.id, { status: 'Returned' }, { title: `Return opened for ${selOrder.id}`, body: 'Added to Shipping RTO queue & Finance Refunds.' })}><RotateCcw size={16} /> Return</button>
            )}
            <button className="btn btn-secondary" onClick={() => downloadInvoice(selOrder, toast)}><FileText size={16} /> Invoice</button>
            {selOrder.status !== 'Cancelled' && selOrder.status !== 'Refunded' && (
              <button className="btn btn-ghost danger" style={{ marginLeft: 'auto' }} onClick={() => setCancelFor(selOrder)}>Cancel</button>
            )}
          </>}
        >
          <div style={{ padding: 14, marginBottom: 16, background: 'var(--surface2)', borderRadius: 'var(--r-inner)' }}>
            <div className="between">
              <div style={{ minWidth: 0 }}><b>{selOrder.customer}</b><div className="caption">{selOrder.address} · {selOrder.city}, {selOrder.state} · {selOrder.phone}</div></div>
              <div className="row">
                <button className="icon-btn" aria-label="Call customer" onClick={() => toast({ title: 'Calling (demo)', body: `Calling ${selOrder.customer}…` })}><Phone size={16} /></button>
                <button className="icon-btn" aria-label="WhatsApp customer" onClick={() => setWaFor(selOrder)}><MessageCircle size={16} /></button>
              </div>
            </div>
          </div>

          <h2 className="small bold" style={{ margin: '4px 0 8px' }}>Items</h2>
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

          <div style={{ padding: 14, marginTop: 16, background: 'var(--surface2)', borderRadius: 'var(--r-inner)' }}>
            <div className="between small">
              <span className="row"><Truck size={16} color="var(--brand)" /><span><b>{selOrder.payment === 'COD' ? `Collect ${inr(selOrder.total)} on delivery` : `${selOrder.payment} paid`}</b><div className="caption">{selOrder.payment === 'COD' ? 'Confirm on WhatsApp before packing' : 'Transaction confirmed · ' + selOrder.date}</div></span></span>
              <b className="num">{inr(selOrder.total)}</b>
            </div>
            <div className="between small" style={{ marginTop: 10, paddingTop: 10, borderTop: '1px dashed var(--line-strong)' }}>
              <span className="row"><Package size={16} color="var(--brand)" /><span>{selOrder.awb ? <b>{selOrder.carrier} · AWB {selOrder.awb}</b> : <><b>Pack by today, 4:00 PM pickup</b><div className="caption">{selOrder.warehouse} → {selOrder.city}, {selOrder.state} · est. 3 days · label not generated</div></>}</span></span>
            </div>
          </div>

          <LiveTrack order={selOrder}
            onDispatch={() => setShipFor(selOrder)}
            onDelivered={() => updateOrder(selOrder.id, { status: 'Delivered' }, { title: `Order ${selOrder.id} delivered`, body: `${selOrder.customer} · ${selOrder.city} — signed (demo).` })}
            onRestock={() => {
              setProducts(ps => ps.map(p => p.sku === selOrder.items[0].sku ? { ...p, stock: p.stock + selOrder.items[0].qty } : p));
              const ns = selOrder.payment === 'COD' ? 'Cancelled' : 'Refunded';
              updateOrder(selOrder.id, { status: ns }, { title: 'QC passed · restocked', body: `${selOrder.items[0].name} +${selOrder.items[0].qty} back in inventory · ${selOrder.id} marked ${ns}.` });
            }}
          />

          {selOrder.status === 'New' && <div className="banner" style={{ marginTop: 14 }}><MessageCircle size={18} /><span style={{ flex: 1 }}><b>Next step:</b> confirm on WhatsApp, then ship. COD orders need confirmation first.</span><button className="btn btn-wa-ghost btn-sm" onClick={() => setWaFor(selOrder)}>Ping buyer</button></div>}

          <h2 className="small bold" style={{ margin: '20px 0 4px' }}>Timeline</h2>
          <div className="timeline">
            {selOrder.timeline.map((t, i) => <div className="tl-item" key={i}><div className="small bold">{t.label}</div><div className="caption">{t.time}</div></div>)}
            {({ New: ['Confirmed', 'Packed at ' + selOrder.warehouse, 'Shipped', 'Delivered'], Confirmed: ['Shipped', 'Delivered'], Shipped: ['Delivered'] } as Record<string, string[]>)[selOrder.status]?.map(s => <div className="tl-item future" key={s}><div className="small bold">{s}</div><div className="caption">up next</div></div>)}
          </div>

          <div className="caption" style={{ marginTop: 16 }}>Customer history · <button className="btn btn-ghost btn-sm" style={{ padding: 0, height: 'auto', color: 'var(--brand)' }} onClick={() => { setSelOrder(null); navigate('customers'); }}>View in Customers</button></div>
          {noteOpen ? (
            <form className="row" style={{ marginTop: 10 }} onSubmit={e => {
              e.preventDefault();
              if (!noteText.trim()) return;
              setOrders(os => os.map(o => o.id === selOrder.id ? { ...o, timeline: [...o.timeline, { label: `Note: ${noteText.trim()}`, time: 'Just now' }] } : o));
              toast({ title: 'Internal note saved', body: selOrder.id });
              setNoteText('');
              setNoteOpen(false);
            }}>
              <input className="input" style={{ flex: 1 }} value={noteText} onChange={e => setNoteText(e.target.value)} placeholder="e.g. Call before delivery" autoFocus aria-label="Internal note" />
              <button className="btn btn-primary btn-sm" type="submit">Save</button>
              <button className="btn btn-ghost btn-sm" type="button" onClick={() => setNoteOpen(false)}>Cancel</button>
            </form>
          ) : (
            <button className="btn btn-ghost btn-sm" style={{ marginTop: 8, border: '1px dashed var(--line-strong)', width: '100%', justifyContent: 'flex-start', color: 'var(--ink3)' }} onClick={() => setNoteOpen(true)}><Plus size={14} /> Add internal note…</button>
          )}
        </Drawer>
      )}

      {shipFor && <ShipModal order={shipFor} onClose={() => setShipFor(null)} onDone={(awb, carrier) => { updateOrder(shipFor.id, { status: 'Shipped', awb, carrier }, { title: `Order ${shipFor.id} shipped`, body: `${carrier} · AWB ${awb} · buyer notified (demo).` }); setShipFor(null); }} />}
      {cancelFor && <CancelModal order={cancelFor} onClose={() => setCancelFor(null)} onDone={() => { const prevOrder = cancelFor; updateOrder(cancelFor.id, { status: 'Cancelled' }, { title: `Order ${cancelFor.id} cancelled`, body: cancelFor.payment === 'COD' ? 'No refund needed (COD).' : 'Refund initiated to source (demo).', actionLabel: 'Undo', onAction: () => setOrders(os => os.map(o => o.id === prevOrder.id ? prevOrder : o)) }); setCancelFor(null); setSelOrder(null); }} />}
      {waFor && <WhatsAppModal order={waFor} onClose={() => setWaFor(null)} toast={toast} />}
      {createOrder && <CreateOrderModal products={products} onClose={() => setCreateOrder(false)} onCreate={(o) => { setOrders(os => [o, ...os]); setCreateOrder(false); setPage('orders'); toast({ title: `Order ${o.id} created`, body: `${o.customer} · ${inr(o.total)} · ${o.payment}${o.payment === 'COD' ? ' — send confirmation on WhatsApp' : ' paid'} (demo).`, actionLabel: 'View order', onAction: () => openOrder(o.id) }); }} />}

      {/* ---------- AI drawer ---------- */}
      {aiOpen && (
        <Drawer ariaLabel="Setu Sahayak AI Assistant"
          title={<span className="row"><span className="alert-ic" style={{ background: 'var(--warn-bg)', color: 'var(--accent)' }}><Sparkles size={18} /></span> Setu Sahayak <span className="pill" style={{ background: 'var(--warn-bg)', color: 'var(--warn)' }}>AI · demo</span></span>}
          sub="Answers from your demo data — English / Hindi / Hinglish"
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
              <div style={{ maxWidth: '85%', background: m.role === 'user' ? 'var(--brand)' : 'var(--surface2)', color: m.role === 'user' ? 'var(--ink-on-brand)' : 'var(--ink)', borderRadius: m.role === 'user' ? '14px 14px 4px 14px' : '14px 14px 14px 4px', padding: '11px 14px', fontSize: 13.5 }}>{m.text}</div>
            </div>
          ))}
        </Drawer>
      )}

      <Toasts toasts={toasts} dismiss={dismiss} />
    </toastCtx.Provider>
  );
}

/* ================= Orders page ================= */
type OrderSortKey = 'id' | 'total' | 'status';
function OrdersPage({ ctx, openOrder, onCreate }: { ctx: Ctx; openOrder: (id: string) => void; onCreate: () => void }) {
  const [tab, setTab] = useState('All');
  const [q, setQ] = useState('');
  const [sel, setSel] = useState<string[]>([]);
  const [sortKey, setSortKey] = useState<OrderSortKey>('id');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');
  const [pg, setPg] = useState(1);
  const pageSize = 6;
  const matchTab = useCallback((o: Order) => tab === 'All' || (tab === 'Returns' ? o.status === 'Returned' : o.status === tab), [tab]);

  const toggleSort = (k: OrderSortKey) => {
    if (sortKey === k) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    else { setSortKey(k); setSortDir(k === 'total' ? 'desc' : 'asc'); }
  };


  const list = useMemo(() => {
    const filtered = ctx.orders.filter(o => matchTab(o) && (o.id + o.customer + o.city).toLowerCase().includes(q.toLowerCase()));
    return [...filtered].sort((a, b) => {
      const m = sortDir === 'asc' ? 1 : -1;
      if (sortKey === 'total') return (a.total - b.total) * m;
      if (sortKey === 'status') return a.status.localeCompare(b.status) * m;
      return a.id.localeCompare(b.id) * m;
    });
  }, [ctx.orders, q, sortKey, sortDir, matchTab]);

  const paged = list.slice((pg - 1) * pageSize, pg * pageSize);
  const countOf = (s: OrderStatus) => ctx.orders.filter(o => o.status === s).length;
  const codPending = ctx.orders.filter(o => o.status === 'New' && o.payment === 'COD').length;

  return (
    <>
      <div className="page-head">
        <div className="row" style={{ gap: 14 }}>
          <IsoDeliveryBox size={46} />
          <div><h1 className="h1">Orders</h1><div className="sub">{ctx.orders.length} demo orders · tap to inspect</div></div>
        </div>
        <div className="row">
          <button className="btn btn-secondary" onClick={() => { downloadCSV('orders.csv', [['Order', 'Date', 'Customer', 'City', 'Total ₹', 'Payment', 'Channel', 'Status'], ...list.map(o => [o.id, o.date, o.customer, o.city, o.total, o.payment, o.channel, o.status])]); ctx.toast({ title: 'Orders CSV downloaded', body: `${list.length} rows.` }); }}><Download size={16} /> Export</button>
          <button className="btn btn-primary" onClick={onCreate}><Plus size={16} /> Create order</button>
        </div>
      </div>

      <OrderPipeline
        total={ctx.orders.length}
        active={tab}
        codPending={codPending}
        onSelect={t => { setTab(t); setPg(1); }}
        segments={[
          { key: 'New', label: 'New', count: countOf('New'), status: 'New', badge: codPending > 0 ? `COD ${codPending}` : undefined },
          { key: 'Confirmed', label: 'Confirmed', count: countOf('Confirmed'), status: 'Confirmed' },
          { key: 'Shipped', label: 'Shipped', count: countOf('Shipped'), status: 'Shipped' },
          { key: 'Delivered', label: 'Delivered', count: countOf('Delivered'), status: 'Delivered' },
          { key: 'Returns', label: 'Returns', count: countOf('Returned'), status: 'Returned' },
          { key: 'Cancelled', label: 'Cancelled', count: countOf('Cancelled'), status: 'Cancelled' },
          { key: 'Refunded', label: 'Refunded', count: countOf('Refunded'), status: 'Refunded' },
        ]}
      />

      <div className="toolbar">
        <div className="search-wrap"><Search size={16} /><input className="input" placeholder="Search order #, customer, city…" value={q} onChange={e => { setQ(e.target.value); setPg(1); }} aria-label="Search orders" /></div>
        <span className="caption">{list.length} results</span>
        {q && <button className="chip" onClick={() => setQ('')}>“{q}” <X size={14} /></button>}
      </div>

      <TableShell label="Orders table">
        <div className="tbl-wrap">
          <table className="tbl tbl-wide tbl-m">
            <thead>
              <tr>
                <th><input type="checkbox" aria-label="Select all orders" checked={list.length > 0 && sel.length === list.length} onChange={e => setSel(e.target.checked ? list.map(o => o.id) : [])} /></th>
                <th aria-sort={sortKey === 'id' ? (sortDir === 'asc' ? 'ascending' : 'descending') : 'none'}><button className={`th-sort ${sortKey === 'id' ? 'on' : ''}`} onClick={() => toggleSort('id')}><ShoppingBag size={14} /> Order <SortIcon k="id" sortKey={sortKey} sortDir={sortDir} /></button></th>
                <th><span className="th-lbl"><Users size={14} /> Customer</span></th>
                <th><span className="th-lbl"><Package size={14} /> Items</span></th>
                <th><span className="th-lbl"><Wallet size={14} /> Payment</span></th>
                <th><span className="th-lbl"><Store size={14} /> Channel</span></th>
                <th aria-sort={sortKey === 'total' ? (sortDir === 'asc' ? 'ascending' : 'descending') : 'none'}><button className={`th-sort ${sortKey === 'total' ? 'on' : ''}`} onClick={() => toggleSort('total')}><IndianRupee size={14} /> Amount <SortIcon k="total" sortKey={sortKey} sortDir={sortDir} /></button></th>
                <th aria-sort={sortKey === 'status' ? (sortDir === 'asc' ? 'ascending' : 'descending') : 'none'}><button className={`th-sort ${sortKey === 'status' ? 'on' : ''}`} onClick={() => toggleSort('status')}><ShieldCheck size={14} /> Status <SortIcon k="status" sortKey={sortKey} sortDir={sortDir} /></button></th>
              </tr>
            </thead>
            <tbody>
              {paged.map((o, oi) => (
                <tr key={o.id} className="clickable cust-row" style={{ animationDelay: `${oi * 35}ms` }} tabIndex={0} onClick={() => openOrder(o.id)} onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openOrder(o.id); } }}>
                  <td onClick={e => e.stopPropagation()}><input type="checkbox" checked={sel.includes(o.id)} onChange={e => setSel(s => e.target.checked ? [...s, o.id] : s.filter(x => x !== o.id))} aria-label={`Select ${o.id}`} /></td>
                  <td><div style={{ display: 'flex', alignItems: 'center', gap: 10 }}><span className="dash-ord-tile" aria-hidden="true">{o.customer.split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase()}</span><span><div className="bold">{o.id}</div><div className="caption">{o.date}</div></span></div></td>
                  <td data-l="Customer"><div><div className="bold small">{o.customer}</div><div className="caption">{o.city}, {o.state}</div></div></td>
                  <td data-l="Items"><div className="row">{o.items.slice(0, 2).map(it => <ProductArt key={it.sku} sku={it.sku} name={it.name} size={34} />)}{o.items.length > 2 && <span className="caption">+{o.items.length - 2}</span>}</div></td>
                  <td data-l="Payment">{o.payment === 'COD' ? <span className="pill" style={{ background: 'var(--warn-bg)', color: 'var(--warn)' }}><Clock size={14} /> COD</span> : <span className="pill" style={{ background: 'var(--success-bg)', color: 'var(--success)' }}><Check size={14} strokeWidth={2.5} /> {o.payment}</span>}</td>
                  <td data-l="Channel"><span className="row small" style={{ gap: 7 }}><ChannelArt id={channelIdFor(o.channel)} size={26} />{o.channel}</span></td>
                  <td data-l="Amount" className="num bold">{inr(o.total)}</td>
                  <td data-l="Status">{o.status === 'New' && <span className="dash-new-dot" aria-hidden="true" />}<StatusPill status={o.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {list.length === 0 && <EmptyState kind="orders" title="No orders here" body="Nothing matches this tab + search." action={<button className="btn btn-secondary btn-sm" onClick={() => { setTab('All'); setQ(''); }}>Clear filters</button>} />}
        <Pagination page={pg} total={list.length} pageSize={pageSize} onChange={setPg} />
      </TableShell>

      {sel.length > 0 && (
        <div className="bulk-bar">
          <span className="bold small">{sel.length} selected</span>
          <button className="btn btn-ghost btn-sm" onClick={() => { ctx.setOrders(os => os.map(o => sel.includes(o.id) && o.status === 'New' ? { ...o, status: 'Confirmed' } : o)); ctx.toast({ title: `${sel.length} order(s) confirmed`, body: 'Buyers notified (demo).' }); setSel([]); }}><Check size={14} /> Confirm</button>
          <button className="btn btn-ghost btn-sm" onClick={() => { downloadCSV('labels.csv', [['Order', 'AWB', 'Customer'], ...sel.map(id => [id, '7712' + Math.floor(Math.random() * 90000 + 10000), ctx.orders.find(o => o.id === id)?.customer ?? ''])]); ctx.toast({ title: 'Labels exported', body: `${sel.length} labels (demo CSV).` }); }}><Printer size={14} /> Print labels</button>
          <button className="btn btn-ghost btn-sm" onClick={() => setSel([])}><X size={14} /> Clear</button>
        </div>
      )}
    </>
  );
}

function NotificationsPage({ notifs, setNotifs, navigate }: { notifs: Notif[]; setNotifs: Dispatch<SetStateAction<Notif[]>>; navigate: (p: string) => void }) {
  return (
    <>
      <div className="page-head">
        <div className="row" style={{ gap: 14 }}>
          <IsoBell size={46} />
          <div><h1 className="h1">Notifications</h1><div className="sub">Orders · payments · stock · system</div></div>
        </div>
        <button className="btn btn-secondary" onClick={() => setNotifs((ns: Notif[]) => ns.map(n => ({ ...n, unread: false })))}><Check size={16} /> Mark all read</button>
      </div>
      <TableShell>
        {notifs.map(n => (
          <div className="alert-row" key={n.id} role="button" tabIndex={0} style={{ padding: '14px 20px', cursor: 'pointer' }} onClick={() => { setNotifs((ns: Notif[]) => ns.map(x => x.id === n.id ? { ...x, unread: false } : x)); if (n.page) navigate(n.page); }} onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.currentTarget.click(); } }}>
            <span className="alert-ic" style={{ background: 'var(--surface2)', color: 'var(--ink2)' }}><Bell size={18} /></span>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div className="row" style={{ gap: 8 }}><b className="small">{n.title}</b>{n.unread && <span className="pill" style={{ background: 'var(--brand-bg)', color: 'var(--brand-d)', height: 20 }}>New</span>}</div>
              <div className="sub small">{n.body}</div>
            </div>
            <span className="caption">{n.time}</span>
          </div>
        ))}
      </TableShell>
    </>
  );
}

/* ================= Modals ================= */
function ShipModal({ order, onClose, onDone }: { order: Order; onClose: () => void; onDone: (awb: string, carrier: string) => void }) {
  const [carrier, setCarrier] = useState('Delhivery');
  const [stage, setStage] = useState(0);
  const [awb] = useState(() => '7712' + Math.floor(Math.random() * 90000 + 10000));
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
        <div style={{ border: '2px dashed var(--line-strong)', borderRadius: 14, padding: 20, textAlign: 'center', background: 'var(--surface2)' }}>
          <div className="bold">DELIVERY LABEL (demo)</div>
          <div className="num" style={{ fontFamily: 'monospace', letterSpacing: 3, margin: '10px 0' }}>|||| | |||| | {awb}</div>
          <div className="small">{order.customer} · {order.city}, {order.state}<br />{order.items.map(i => `${i.name} ×${i.qty}`).join(', ')}<br />{order.payment === 'COD' ? <b>Collect cash {inr(order.total)}</b> : <b>Prepaid</b>}</div>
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
      footer={<><button className="btn btn-secondary" onClick={onClose}>Cancel</button><button className="btn btn-wa" onClick={() => { toast({ title: 'WhatsApp message sent (demo)', body: `To ${order.customer} · template ${tpl + 1} · delivered mock` }); onClose(); }}><MessageCircle size={16} /> Send message</button></>}>
      <div className="row" style={{ flexWrap: 'wrap', marginBottom: 6 }}>
        {['Order update', 'Payment link', 'Review ask'].map((t, i) => <button key={t} className={`chip ${tpl === i ? 'active' : ''}`} onClick={() => setTpl(i)}>{t}</button>)}
      </div>
      <WhatsAppPreview name="Kesar & Co." time="now">{templates[tpl]}</WhatsAppPreview>
      <p className="caption" style={{ textAlign: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5 }}><Check size={14} color="var(--success)" /> Customer opted in · Consent logged with timestamp (demo)</p>
    </Modal>
  );
}

function CreateOrderModal({ products, onClose, onCreate }: { products: Product[]; onClose: () => void; onCreate: (o: Order) => void }) {
  const [step, setStep] = useState(0);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('Pune');
  const [tried, setTried] = useState(false);
  const [prodId, setProdId] = useState(products.find(p => p.price > 0)?.id ?? '');
  const [qty, setQty] = useState(1);
  const [pay, setPay] = useState<'UPI' | 'COD' | 'Card'>('UPI');
  const prod = products.find(p => p.id === prodId);
  const total = (prod?.price ?? 0) * qty;
  const nameErr = tried && !name.trim() ? 'Enter customer full name.' : undefined;
  const phoneErr = tried && phone.replace(/\D/g, '').length < 10 ? 'Enter a 10-digit Indian mobile number.' : undefined;

  const nextStep = () => {
    if (step === 0) {
      setTried(true);
      if (!name.trim() || phone.replace(/\D/g, '').length < 10) return;
    }
    setStep(s => s + 1);
  };

  const make = (): Order => ({
    id: '#' + (10483 + Math.floor(Math.random() * 400)), date: 'Just now', customer: name.trim(), city: city.trim() || 'Pune', state: 'MH', phone: phone.trim(),
    items: [{ name: prod!.name, qty: Number(qty), price: prod!.price, sku: prod!.sku }], total,
    payment: pay, channel: 'Own store', status: 'New', warehouse: 'Pune WH', gst: Math.round(total * 18 / 118),
    timeline: [{ label: 'Order placed (manual)', time: 'Just now' }, ...(pay === 'COD' ? [] : [{ label: 'Payment confirmed', time: 'Just now' }])],
  });

  return (
    <Modal title="Create order" sub={`Step ${step + 1} of 3 — ${['Customer', 'Items', 'Payment'][step]}`} onClose={onClose} width={560}
      footer={<>
        {step > 0 ? <button className="btn btn-secondary" onClick={() => setStep(s => s - 1)}>Back</button> : <button className="btn btn-secondary" onClick={onClose}>Cancel</button>}
        {step < 2
          ? <button className="btn btn-primary" onClick={nextStep}>Continue <ChevronRight size={16} /></button>
          : <button className="btn btn-primary" onClick={() => onCreate(make())}>Create order · {inr(total)}</button>}
      </>}>
      <div className="progress" style={{ marginBottom: 18 }}><i style={{ width: `${(step + 1) / 3 * 100}%` }} /></div>
      {step === 0 && <>
        <Field label="Customer name" error={nameErr}><input className="input" value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Priya Nair" autoFocus aria-invalid={!!nameErr} /></Field>
        <Field label="Mobile (WhatsApp)" hint="10 digits · used for tracking & invoices" error={phoneErr}><input className="input num" value={phone} onChange={e => setPhone(e.target.value)} placeholder="+91 98220 44000" aria-invalid={!!phoneErr} /></Field>
        <Field label="City"><input className="input" value={city} onChange={e => setCity(e.target.value)} /></Field>
      </>}
      {step === 1 && <>
        <Field label="Product"><select className="select" value={prodId} onChange={e => setProdId(e.target.value)}>{products.filter(p => p.price > 0).map(p => <option key={p.id} value={p.id}>{p.name} — {inr(p.price)}</option>)}</select></Field>
        <Field label="Quantity"><input className="input num" type="number" min={1} value={qty} onChange={e => setQty(Math.max(1, Number(e.target.value)))} /></Field>
        <div style={{ padding: 14, background: 'var(--surface2)', borderRadius: 'var(--r-inner)' }} className="small">{prod?.name} ×{qty} = <b className="num">{inr(total)}</b> <span className="caption">(incl. GST {inr(Math.round(total * 18 / 118))})</span></div>
      </>}
      {step === 2 && <>
        <div className="field"><span className="field-label">Payment</span>
          <div className="row" style={{ flexWrap: 'wrap' }}>
            {(['UPI', 'Card', 'COD'] as const).map(p => (
              <button key={p} className={`chip ${pay === p ? 'active' : ''}`} onClick={() => setPay(p)}>
                {p === 'COD' ? <><Clock size={14} /> COD</> : p === 'UPI' ? 'UPI link' : 'Card'}
              </button>
            ))}
          </div>
        </div>
        <div style={{ padding: 14, background: 'var(--surface2)', borderRadius: 'var(--r-inner)' }} className="small">
          <b>{name}</b> · {city}<br />{prod?.name} ×{qty}<br /><b className="num">{pay === 'COD' ? `Collect ${inr(total)} on delivery` : `Charge ${inr(total)} via ${pay}`}</b>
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
