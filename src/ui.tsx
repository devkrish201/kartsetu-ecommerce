import { Children, cloneElement, createContext, isValidElement, useContext, useEffect, useId, useRef, useState, type ReactElement, type ReactNode } from 'react';
import {
  AlertTriangle, ArrowDown, ArrowDownRight, ArrowUp, ArrowUpDown, ArrowUpRight, BatteryFull, CheckCheck, CheckCircle2,
  ChevronLeft, ChevronRight, Clock, Info, MapPin, Mic, MoreVertical, Package, Phone, Play, RotateCcw, Signal, Truck, Video, Wifi, X, XCircle,
} from './icons';
import { statusMeta, type Order, type OrderStatus } from './data';
import { EmptyScene } from './illustrations';

export interface ToastInput { title: string; body?: string; kind?: 'success' | 'error' | 'warn' | 'info'; actionLabel?: string; onAction?: () => void; }
export interface Toast extends ToastInput { id: number }
export const toastCtx = createContext<(t: ToastInput) => void>(() => {});
export const useToast = () => useContext(toastCtx);

export function Toasts({ toasts, dismiss }: { toasts: Toast[]; dismiss: (id: number) => void }) {
  return (
    <div className="toasts" aria-live="polite">
      {toasts.map(t => (
        <div key={t.id} className={`toast ${t.kind ?? ''}`}>
          {t.kind === 'error' ? <XCircle size={20} color="var(--danger)" /> : t.kind === 'warn' ? <AlertTriangle size={20} color="var(--accent)" /> : t.kind === 'info' ? <Info size={20} color="var(--info)" /> : <CheckCircle2 size={20} color="var(--success)" />}
          <div style={{ flex: 1, minWidth: 0 }}>
            <div className="bold small">{t.title}</div>
            {t.body && <div className="sub small">{t.body}</div>}
            {t.actionLabel && <button className="btn btn-secondary btn-sm" style={{ height: 28, padding: '0 10px', fontSize: 12, marginTop: 6 }} onClick={() => { t.onAction?.(); dismiss(t.id); }}>{t.actionLabel}</button>}
          </div>
          <button className="icon-btn quiet" style={{ width: 36, height: 36 }} onClick={() => dismiss(t.id)} aria-label="Dismiss notification"><X size={16} /></button>
        </div>
      ))}
    </div>
  );
}

export function LogoMark({ size = 32 }: { size?: number }) {
  return (
    <span className="logo-mark" style={{ width: size, height: size, background: 'var(--sidebar-card)', border: '1px solid var(--sidebar-border)', flex: 'none', display: 'grid', placeItems: 'center', borderRadius: 9 }} aria-hidden>
      <svg width={size * 0.72} height={size * 0.72} viewBox="0 0 24 24" fill="none" stroke="var(--amber)" strokeWidth="2" strokeLinecap="round">
        <path d="M3 17c3-6 6-9 9-9s6 3 9 9" /><path d="M6 17c2-3.6 4-5.4 6-5.4s4 1.8 6 5.4" /><path d="M2 20.5h20" stroke="var(--amber)" strokeDasharray="2.5 2.5" />
      </svg>
    </span>
  );
}

const AVATAR_COLORS = ['#0E7C66', '#9A3412', '#0369A1', '#146C34', '#92400E', '#155E75'];
export function avatarBg(name: string) {
  let h = 0; for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) >>> 0;
  return AVATAR_COLORS[h % AVATAR_COLORS.length];
}
export function Avatar({ name, size = 34, className = '' }: { name: string; size?: number; className?: string }) {
  const ini = name.split(' ').filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase();
  const fs = size >= 44 ? 14 : size >= 36 ? 13 : size >= 30 ? 12 : 11;
  return <span className={`avatar ${className}`} style={{ width: size, height: size, background: avatarBg(name), fontSize: fs, color: '#fff' }} aria-hidden>{ini}</span>;
}

export function WhatsAppPreview({ name = 'Kesar & Co.', time = '11:42 AM', children }: { name?: string; time?: string; children: ReactNode }) {
  return (
    <div className="phone" role="img" aria-label={`WhatsApp preview from ${name}`}>
      <div className="wa-status"><span>9:41</span><span style={{ display: 'flex', gap: 4, alignItems: 'center' }}><Signal size={14} /><Wifi size={14} /><BatteryFull size={14} /></span></div>
      <div className="wa-head"><ChevronLeft size={20} /><span className="wa-av">{name.split(' ').map(w => w[0]).slice(0, 2).join('')}</span>
        <span style={{ flex: 1, minWidth: 0 }}><b>{name}</b><span>Business account</span></span>
        <Video size={18} /><Phone size={16} /><MoreVertical size={18} /></div>
      <div className="wa-body">
        <div className="wa-date">TODAY</div>
        <div className="wa-enc">Messages are end-to-end encrypted</div>
        <div className="bubble">{children}<span className="ts">{time}<CheckCheck size={14} color="var(--wa-read)" /></span></div>
      </div>
      <div className="wa-input"><span className="fld">Message</span><span className="mic"><Mic size={18} /></span></div>
      <div className="home-bar" />
    </div>
  );
}

export function useEsc(onClose: () => void) {
  useEffect(() => { const f = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); }; window.addEventListener('keydown', f); return () => window.removeEventListener('keydown', f); }, [onClose]);
}

function useLeave(onClose: () => void) {
  const [leaving, setLeaving] = useState(false);
  const ref = useRef(false);
  const prevFocus = useRef<HTMLElement | null>(null);
  useEffect(() => {
    prevFocus.current = document.activeElement as HTMLElement | null;
    return () => { prevFocus.current?.focus?.(); };
  }, []);
  const close = () => { if (ref.current) return; ref.current = true; setLeaving(true); setTimeout(onClose, 180); };
  useEsc(close);
  return { leaving, close };
}

export function Modal({ title, sub, onClose, children, footer, width = 520 }: { title: string; sub?: string; onClose: () => void; children: ReactNode; footer?: ReactNode; width?: number }) {
  const { leaving, close } = useLeave(onClose);
  return (
    <>
      <button type="button" className={`scrim ${leaving ? 'leaving' : ''}`} onClick={close} aria-label="Close dialog" />
      <div className="modal-wrap" role="dialog" aria-modal="true" aria-label={title}>
        <div className={`modal ${leaving ? 'leaving' : ''}`} style={{ maxWidth: width }}>
          <div className="modal-h">
            <div><div style={{ fontSize: 17, fontWeight: 800 }}>{title}</div>{sub && <div className="sub small" style={{ marginTop: 2 }}>{sub}</div>}</div>
            <button className="icon-btn" onClick={close} aria-label="Close dialog"><X size={18} /></button>
          </div>
          <div className="modal-b">{children}</div>
          {footer && <div className="modal-f">{footer}</div>}
        </div>
      </div>
    </>
  );
}

export function Drawer({ title, ariaLabel, sub, onClose, children, footer, wide, narrow }: { title: ReactNode; ariaLabel?: string; sub?: string; onClose: () => void; children: ReactNode; footer?: ReactNode; wide?: boolean; narrow?: boolean }) {
  const { leaving, close } = useLeave(onClose);
  return (
    <>
      <button type="button" className={`scrim ${leaving ? 'leaving' : ''}`} onClick={close} aria-label="Close drawer" />
      <aside className={`drawer ${wide ? 'wide' : ''} ${narrow ? 'narrow' : ''} ${leaving ? 'leaving' : ''}`} role="dialog" aria-modal="true" aria-label={ariaLabel ?? (typeof title === 'string' ? title : 'Details drawer')}>
        <div className="drawer-h">
          <div style={{ minWidth: 0 }}>{typeof title === 'string' ? <div style={{ fontSize: 17, fontWeight: 800 }}>{title}</div> : title}{sub && <div className="sub small">{sub}</div>}</div>
          <button className="icon-btn" onClick={close} aria-label="Close drawer"><X size={18} /></button>
        </div>
        <div className="drawer-b">{children}</div>
        {footer && <div className="drawer-f">{footer}</div>}
      </aside>
    </>
  );
}

const STATUS_ICONS: Record<OrderStatus, typeof Clock> = {
  New: Clock,
  Confirmed: CheckCircle2,
  Shipped: Truck,
  Delivered: CheckCheck,
  Returned: RotateCcw,
  Cancelled: XCircle,
  Refunded: RotateCcw,
};
export function StatusPill({ status }: { status: OrderStatus }) {
  const m = statusMeta[status];
  const Icon = STATUS_ICONS[status] ?? Clock;
  return <span className="pill" style={{ background: m.bg, color: m.fg }}><Icon size={14} strokeWidth={2.2} aria-hidden />{status}</span>;
}
export function Pill({ bg, fg, children }: { bg: string; fg: string; children: ReactNode }) {
  return <span className="pill" style={{ background: bg, color: fg }}>{children}</span>;
}
export function Delta({ value, good, suffix }: { value: string; good?: boolean; suffix?: string }) {
  const bad = good === false;
  const clean = value.replace(/^[▲▼−]\s*/, '');
  return (
    <span className={`delta ${bad ? 'bad' : ''}`}>
      {bad ? <ArrowDownRight size={14} strokeWidth={2.4} aria-hidden /> : <ArrowUpRight size={14} strokeWidth={2.4} aria-hidden />}
      <span className="num">{clean}</span>
      {suffix && <span style={{ fontWeight: 600 }}>{suffix}</span>}
    </span>
  );
}
export function Field({ label, hint, error, children }: { label: string; hint?: ReactNode; error?: string; children: ReactNode }) {
  const autoId = useId().replace(/[:]/g, '');
  const only = Children.count(children) === 1 ? Children.only(children) : null;
  const native = only && isValidElement(only) && typeof only.type === 'string' ? (only as ReactElement<{ id?: string }>) : null;
  const controlId = native ? (native.props.id ?? autoId) : undefined;
  return (
    <div className="field">
      {native ? <label htmlFor={controlId}>{label}</label> : <span className="field-label">{label}</span>}
      {native ? cloneElement(native, { id: controlId }) : children}
      {error ? <div className="err" role="alert">{error}</div> : hint ? <div className="hint">{hint}</div> : null}
    </div>
  );
}
export function SortIcon({ k, sortKey, sortDir }: { k: string; sortKey: string; sortDir: 'asc' | 'desc' }) {
  return sortKey !== k ? <ArrowUpDown size={14} opacity={0.45} /> : sortDir === 'asc' ? <ArrowUp size={14} /> : <ArrowDown size={14} />;
}
export function LiveDot({ warn }: { warn?: boolean }) {
  return <span className={`live-dot ${warn ? 'warn' : ''}`} aria-hidden="true" />;
}
export function EmptyState({ title, body, action, kind = 'orders' }: { title: string; body: string; action?: ReactNode; kind?: 'orders' | 'products' | 'customers' | 'rto' | 'search' }) {
  return (
    <div className="empty">
      <EmptyScene kind={kind} />
      <div className="bold" style={{ fontSize: 15 }}>{title}</div>
      <p className="sub" style={{ margin: '4px 0 14px' }}>{body}</p>
      {action}
    </div>
  );
}
export function SkeletonRows({ rows = 5 }: { rows?: number }) {
  return <div style={{ padding: 16 }} aria-busy="true" aria-label="Loading rows">{Array.from({ length: rows }).map((_, i) => <div key={i} className="skel" style={{ height: 42, marginBottom: i === rows - 1 ? 0 : 8 }} />)}</div>;
}

export function Pagination({
  page, total, pageSize, onChange,
}: {
  page: number; total: number; pageSize: number; onChange: (p: number) => void;
}) {
  const pages = Math.max(1, Math.ceil(total / pageSize));
  if (total === 0) return null;
  const start = (page - 1) * pageSize + 1;
  const end = Math.min(total, page * pageSize);
  return (
    <nav className="pager" aria-label="Table pagination">
      <span className="caption num">Showing <b>{start}–{end}</b> of <b>{total}</b></span>
      <div className="pager-btns">
        <button
          type="button"
          className="pager-btn"
          disabled={page <= 1}
          aria-label="Previous page"
          onClick={() => onChange(page - 1)}
        >
          <ChevronLeft size={16} />
        </button>
        {Array.from({ length: pages }).map((_, i) => {
          const n = i + 1;
          return (
            <button
              key={n}
              type="button"
              className={`pager-btn num ${n === page ? 'active' : ''}`}
              aria-label={`Page ${n}`}
              aria-current={n === page ? 'page' : undefined}
              onClick={() => onChange(n)}
            >
              {n}
            </button>
          );
        })}
        <button
          type="button"
          className="pager-btn"
          disabled={page >= pages}
          aria-label="Next page"
          onClick={() => onChange(page + 1)}
        >
          <ChevronRight size={16} />
        </button>
      </div>
    </nav>
  );
}

/* ---------------- Live tracking canvas (Orders drawer + Shipping) ---------------- */
const TRACK_PATH = 'M36 96 C140 44 240 118 350 66 C420 34 480 78 524 66';
const TRACK_ICONS = [Package, Truck, MapPin, CheckCircle2];

export function LiveTrack({ order, onDispatch, onDelivered, onRestock }: {
  order: Order;
  onDispatch?: () => void;
  onDelivered?: () => void;
  onRestock?: () => void;
}) {
  const returned = order.status === 'Returned';
  const baseStage = order.status === 'Delivered' || returned ? 3 : order.status === 'Shipped' ? 1 : 0;
  const [stage, setStage] = useState(baseStage);
  const [frac, setFrac] = useState(baseStage / 3);
  const [pathLen, setPathLen] = useState(0);
  const [points, setPoints] = useState<{ x: number; y: number }[]>([]);
  const [sim, setSim] = useState(false);
  const [rider, setRider] = useState<{ x: number; y: number; a: number } | null>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const lenRef = useRef(0);
  const fracRef = useRef(baseStage / 3);
  const simTimer = useRef<number | undefined>(undefined);

  const statusKey = `${order.id}|${order.status}`;
  const [syncedKey, setSyncedKey] = useState('');
  if (statusKey !== syncedKey) { setSyncedKey(statusKey); setStage(baseStage); }
  useEffect(() => () => window.clearTimeout(simTimer.current), []);

  const pointAt = (p: SVGPathElement, len: number, f: number) => {
    const clamped = Math.min(1, Math.max(0, f));
    const pt = p.getPointAtLength(len * clamped);
    const f2 = clamped >= 0.99 ? clamped - 0.02 : clamped + 0.02;
    const pt2 = p.getPointAtLength(len * Math.min(1, Math.max(0, f2)));
    return { x: pt.x, y: pt.y, a: (Math.atan2(pt2.y - pt.y, pt2.x - pt.x) * 180) / Math.PI };
  };

  useEffect(() => {
    const p = pathRef.current;
    if (!p) return;
    const len = p.getTotalLength();
    lenRef.current = len;
    setPathLen(len);
    setPoints([0, 1 / 3, 2 / 3, 1].map(f => { const pt = p.getPointAtLength(len * f); return { x: pt.x, y: pt.y }; }));
    setRider(pointAt(p, len, baseStage / 3));
  }, [baseStage]);

  useEffect(() => {
    const target = stage / 3;
    const from = fracRef.current;
    if (from === target) return;
    const dur = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 800;
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const k = dur === 0 ? 1 : Math.min(1, (t - t0) / dur);
      const v = from + (target - from) * (1 - Math.pow(1 - k, 3));
      fracRef.current = v;
      setFrac(v);
      const p = pathRef.current;
      if (p && lenRef.current) setRider(pointAt(p, lenRef.current, v));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [stage]);

  if (order.status === 'Cancelled' || order.status === 'Refunded') return null;

  const marker = returned ? 'var(--violet)' : order.status === 'Delivered' ? 'var(--success)' : 'var(--brand)';
  const eta = returned ? 'RTO received · QC pending'
    : order.status === 'Delivered' ? 'Delivered · signed'
    : stage === 0 ? `4 PM pickup · ${order.warehouse}`
    : stage === 1 ? 'Arriving in 2 days · at hub'
    : stage === 2 ? 'Arriving in 18 min'
    : 'Delivered · signed';
  const nodeNames = [order.warehouse, 'Hub', order.city, 'Doorstep'];
  const simulate = () => {
    setSim(true);
    if (stage === 0) setStage(1);
    simTimer.current = window.setTimeout(() => { setStage(2); setSim(false); }, stage === 0 ? 2100 : 1100);
  };

  return (
    <section className="track" aria-label={`Live tracking for order ${order.id}`}>
      <div className="between" style={{ gap: 8, flexWrap: 'wrap' }}>
        <span className="row" style={{ gap: 8 }}><LiveDot warn={returned} /><b className="small">Live tracking</b></span>
        <span className="row" style={{ gap: 8, flexWrap: 'wrap' }}>
          <span aria-live="polite"><Pill bg={returned ? 'var(--violet-bg)' : order.status === 'Delivered' ? 'var(--success-bg)' : 'var(--brand-bg)'} fg={returned ? 'var(--violet)' : order.status === 'Delivered' ? 'var(--success)' : 'var(--brand-d)'}><Clock size={14} /> {eta}</Pill></span>
          {order.awb && <span className="caption num">{order.carrier} · AWB {order.awb}</span>}
        </span>
      </div>

      <svg className="track-svg" viewBox="0 0 560 140" role="img" aria-label={`Route from ${order.warehouse} to ${order.city}, currently at ${nodeNames[stage]}`}>
        <path ref={pathRef} d={TRACK_PATH} fill="none" stroke="var(--line-strong)" strokeWidth="2.5" strokeDasharray="1 7" strokeLinecap="round" />
        {pathLen > 0 && <path d={TRACK_PATH} fill="none" stroke={marker} strokeWidth="3.5" strokeLinecap="round" strokeDasharray={`${pathLen * frac} ${pathLen}`} />}
        {points.map((p, i) => (
          <g key={i}>
            <circle cx={p.x} cy={p.y} r={i === stage ? 9 : 7.5} fill={i <= stage ? marker : 'var(--surface)'} stroke={i <= stage ? marker : 'var(--line-strong)'} strokeWidth="2.5" />
            {i < stage && <path d={`M ${p.x - 4} ${p.y} l 3 3 l 5.5 -6.5`} fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />}
          </g>
        ))}
        {rider && (
          <g transform={`translate(${rider.x} ${rider.y}) rotate(${rider.a})`}>
            <circle className="track-pulse" r="16" fill="none" stroke={marker} strokeWidth="2" />
            <rect x="-16" y="-9" width="20" height="14" rx="2.5" fill={marker} stroke="var(--surface)" strokeWidth="1.6" />
            <path d="M4 -9 L11.5 -4.5 L11.5 5 L4 5 Z" fill={marker} stroke="var(--surface)" strokeWidth="1.6" strokeLinejoin="round" />
            <rect x="-12.5" y="-6" width="9" height="7" rx="1" fill="var(--surface)" opacity=".92" />
            <circle cx="-9" cy="7.5" r="3.2" fill="var(--ink)" stroke="var(--surface)" strokeWidth="1.3" />
            <circle cx="8" cy="7.5" r="3.2" fill="var(--ink)" stroke="var(--surface)" strokeWidth="1.3" />
          </g>
        )}
      </svg>

      <div className="track-nodes">
        {nodeNames.map((name, i) => {
          const Icon = TRACK_ICONS[i];
          const donePhase = ['Packed', 'Handed over', 'Out for delivery', 'Delivered'];
          const nowPhase = ['Packing', 'In transit', 'Out for delivery', 'Delivered'];
          const word = i < stage ? donePhase[i] : i === stage ? (returned ? 'Returned' : order.status === 'Delivered' ? 'Delivered' : nowPhase[i]) : i === stage + 1 ? 'Next stop' : 'Scheduled';
          return (
            <div className="track-node" key={name}>
              <span className="alert-ic" style={{ background: i <= stage ? 'var(--brand-bg)' : 'var(--surface)', color: i <= stage ? 'var(--brand-d)' : 'var(--ink3)' }}><Icon size={15} /></span>
              <span className="small bold" style={{ overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '100%' }}>{name}</span>
              <span className="caption">{word}</span>
            </div>
          );
        })}
      </div>

      {(returned ? !!onRestock : order.status !== 'Delivered') && (
      <div className="row" style={{ gap: 8, flexWrap: 'wrap', marginTop: 12 }}>
        {returned
          ? onRestock && <button className="btn btn-primary btn-sm" onClick={onRestock}><RotateCcw size={14} /> QC restock</button>
          : <>
            {stage === 0 && !order.awb && onDispatch && <button className="btn btn-primary btn-sm" onClick={onDispatch}><Truck size={14} /> Dispatch rider</button>}
            {stage < 2 && <button className="btn btn-secondary btn-sm" disabled={sim} onClick={simulate}><Play size={14} /> {sim ? 'Simulating…' : 'Simulate transit'}</button>}
            {stage === 2 && onDelivered && <button className="btn btn-primary btn-sm" onClick={() => { setStage(3); onDelivered(); }}><CheckCircle2 size={14} /> Mark delivered</button>}
          </>}
      </div>
      )}
    </section>
  );
}
