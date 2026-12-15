import { createContext, useContext, useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { AlertTriangle, ArrowDownRight, ArrowUpRight, BatteryFull, CheckCheck, CheckCircle2, ChevronLeft, Info, Mic, MoreVertical, Phone, Signal, Video, Wifi, X, XCircle } from 'lucide-react';
import { statusMeta, type OrderStatus } from './data';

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
            {t.actionLabel && <button className="btn btn-ghost btn-sm" style={{ color: 'var(--brand)', paddingLeft: 0 }} onClick={() => { t.onAction?.(); dismiss(t.id); }}>{t.actionLabel} →</button>}
          </div>
          <button className="icon-btn quiet" style={{ width: 32, height: 32 }} onClick={() => dismiss(t.id)} aria-label="Dismiss"><X size={16} /></button>
        </div>
      ))}
    </div>
  );
}

export function LogoMark({ size = 32 }: { size?: number }) {
  return (
    <span className="logo-mark" style={{ width: size, height: size, background: '#101E33', border: '1px solid #2A3D5C', flex: 'none', display: 'grid', placeItems: 'center', borderRadius: 9 }} aria-hidden>
      <svg width={size * 0.72} height={size * 0.72} viewBox="0 0 24 24" fill="none" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round">
        <path d="M3 17c3-6 6-9 9-9s6 3 9 9" /><path d="M6 17c2-3.6 4-5.4 6-5.4s4 1.8 6 5.4" /><path d="M2 20.5h20" stroke="#F59E0B" strokeDasharray="2.5 2.5" />
      </svg>
    </span>
  );
}
const AVATAR_COLORS = ['#0F766E', '#9A3412', '#0369A1', '#166534', '#92400E', '#155E75'];
export function avatarBg(name: string) {
  let h = 0; for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) >>> 0;
  return AVATAR_COLORS[h % AVATAR_COLORS.length];
}
export function Avatar({ name, size = 34, className = '' }: { name: string; size?: number; className?: string }) {
  const ini = name.split(' ').filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase();
  const fs = size >= 44 ? 14 : size >= 36 ? 13 : size >= 30 ? 12 : 11;
  return <span className={`avatar ${className}`} style={{ width: size, height: size, background: avatarBg(name), fontSize: fs }} aria-hidden>{ini}</span>;
}
const ART: Record<string, { tone: string; bg: string; fill: string }> = {
  bottle: { tone: '#92400E', bg: '#FFFBEB', fill: '#F59E0B' },
  dropper: { tone: '#BE185D', bg: '#FDF2F8', fill: '#EC4899' },
  tube: { tone: '#15803D', bg: '#F0FDF4', fill: '#22C55E' },
  spray: { tone: '#BE123C', bg: '#FFF1F2', fill: '#F43F5E' },
  tin: { tone: '#92400E', bg: '#FFF7ED', fill: '#B45309' },
  jar: { tone: '#9A3412', bg: '#FFF7ED', fill: '#EA580C' },
  comb: { tone: '#78350F', bg: '#FFFBEB', fill: '#78350F' },
};
export function ProductArt({ sku, name, size = 38, kind: kindProp }: { sku: string; name: string; size?: number; kind?: string }) {
  const uid = useId().replace(/[:]/g, '');
  const kind = kindProp ?? (sku.includes('SR') ? 'dropper' : sku.includes('FW') ? 'tube' : sku.includes('TN') ? 'spray' : sku.includes('LB') ? 'tin' : sku.includes('CB') ? 'comb' : sku.includes('GC') ? 'jar' : 'bottle');
  const { tone, fill } = ART[kind] ?? ART.bottle;
  const bodyFill = `url(#pa-${uid})`;
  return (
    <span className="thumb" style={{ background: `color-mix(in srgb, ${fill} 15%, var(--surface))`, width: size, height: size, boxShadow: 'inset 0 1px 0 rgb(255 255 255/.35), inset 0 -3px 6px rgb(16 24 40/.10), 0 3px 8px rgb(16 24 40/.12), inset 0 0 0 1px rgb(16 24 40/.06)' }} role="img" aria-label={name}>
      <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke={tone} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <defs><linearGradient id={`pa-${uid}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={fill} stopOpacity=".95" /><stop offset="100%" stopColor={tone} stopOpacity=".75" /></linearGradient></defs>
        <ellipse cx="9" cy="8" rx="4.6" ry="2.6" fill="#fff" opacity=".28" transform="rotate(-18 9 8)" stroke="none" />
        {kind === 'bottle' && <><path d="M10 3h4v2h-4z" fill={fill} stroke="none" /><path d="M11 5v2l-2.2 3.2V20a2 2 0 0 0 2 2h2.4a2 2 0 0 0 2-2v-9.8L13 7V5" fill={bodyFill} /><path d="M8.8 14h6.4M8.8 17.5h6.4" opacity=".65" /></>}
        {kind === 'dropper' && <><circle cx="12" cy="3.4" r="1.7" fill={fill} stroke="none" /><path d="M12 5.1V8M9.5 6h5l1.2 3H8.3L9.5 6Z" /><path d="M9 9h6v10a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2V9Z" fill={bodyFill} /><path d="M12 12v5" opacity=".65" /></>}
        {kind === 'tube' && <><path d="M8 3l1.4 1.7L10.8 3l1.4 1.7L13.6 3l1.4 1.7L16.4 4.7 16 6H8V3Z" /><path d="M10 6v2.2L8.8 19a2 2 0 0 0 2 2.4h2.4a2 2 0 0 0 2-2.4L14 8.2V6" fill={bodyFill} /><path d="M9.1 12h5.8" opacity=".65" /></>}
        {kind === 'spray' && <><circle cx="18.6" cy="3.6" r="1" fill={fill} stroke="none" /><circle cx="20.4" cy="6" r=".8" fill={fill} stroke="none" /><path d="M10 8h4.5M11 8V5h5.5M16.5 5l1.8 1.8" /><path d="M9.5 8H15V20a1.5 1.5 0 0 1-1.5 1.5h-3A1.5 1.5 0 0 1 9.5 20V8Z" fill={bodyFill} /></>}
        {kind === 'tin' && <><ellipse cx="12" cy="6.5" rx="7" ry="2.3" fill={bodyFill} /><path d="M5 6.5v9.5c0 1.3 3.1 2.4 7 2.4s7-1.1 7-2.4V6.5" /><path d="M5 11c0 1.3 3.1 2.4 7 2.4s7-1.1 7-2.4" opacity=".65" /></>}
        {kind === 'jar' && <><path d="M7 3.5h10V7H7z" fill={fill} stroke="none" /><path d="M7.5 9h9l.7 10a2 2 0 0 1-2 2.2H8.8a2 2 0 0 1-2-2.2L7.5 9Z" fill={bodyFill} /><path d="M9.5 13.5c1.6-1.4 3.4 1.2 5 0" opacity=".65" /></>}
        {kind === 'comb' && <><path d="M4 4h16v3.2H4z" fill={fill} stroke="none" /><path d="M6.5 7.2v10M9.8 7.2v12M13.1 7.2v12M16.4 7.2v12M19.7 7.2v9" /></>}
      </svg>
    </span>
  );
}
export function WhatsAppPreview({ name = 'Kesar & Co.', time = '11:42 AM', children }: { name?: string; time?: string; children: ReactNode }) {
  return (
    <div className="phone" role="img" aria-label={`WhatsApp preview from ${name}`}>
      <div className="wa-status"><span>9:41</span><span style={{ display: 'flex', gap: 4, alignItems: 'center' }}><Signal size={12} /><Wifi size={12} /><BatteryFull size={14} /></span></div>
      <div className="wa-head"><ChevronLeft size={20} /><span className="wa-av">{name.split(' ').map(w => w[0]).slice(0, 2).join('')}</span>
        <span style={{ flex: 1, minWidth: 0 }}><b>{name}</b><span>Business account</span></span>
        <Video size={20} /><Phone size={17} /><MoreVertical size={18} /></div>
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
  const close = () => { if (ref.current) return; ref.current = true; setLeaving(true); setTimeout(onClose, 180); };
  useEsc(close);
  return { leaving, close };
}

export function Modal({ title, sub, onClose, children, footer, width = 520 }: { title: string; sub?: string; onClose: () => void; children: ReactNode; footer?: ReactNode; width?: number }) {
  const { leaving, close } = useLeave(onClose);
  return (
    <>
      <div className={`scrim ${leaving ? 'leaving' : ''}`} onClick={close} />
      <div className="modal-wrap" role="dialog" aria-modal="true" aria-label={title}>
        <div className={`modal ${leaving ? 'leaving' : ''}`} style={{ maxWidth: width }}>
          <div className="modal-h">
            <div><div style={{ fontSize: 17, fontWeight: 800 }}>{title}</div>{sub && <div className="sub small" style={{ marginTop: 2 }}>{sub}</div>}</div>
            <button className="icon-btn" onClick={close} aria-label="Close"><X size={18} /></button>
          </div>
          <div className="modal-b">{children}</div>
          {footer && <div className="modal-f">{footer}</div>}
        </div>
      </div>
    </>
  );
}

export function Drawer({ title, sub, onClose, children, footer, wide, narrow }: { title: ReactNode; sub?: string; onClose: () => void; children: ReactNode; footer?: ReactNode; wide?: boolean; narrow?: boolean }) {
  const { leaving, close } = useLeave(onClose);
  return (
    <>
      <div className={`scrim ${leaving ? 'leaving' : ''}`} onClick={close} />
      <aside className={`drawer ${wide ? 'wide' : ''} ${narrow ? 'narrow' : ''} ${leaving ? 'leaving' : ''}`} role="dialog" aria-modal="true">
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

export function StatusPill({ status }: { status: OrderStatus }) {
  const m = statusMeta[status];
  return <span className="pill" style={{ background: m.bg, color: m.fg }}><span className="pdot" aria-hidden />{status}</span>;
}
export function Pill({ bg, fg, children }: { bg: string; fg: string; children: ReactNode }) {
  return <span className="pill" style={{ background: bg, color: fg }}>{children}</span>;
}
export function Delta({ value, good }: { value: string; good?: boolean }) {
  const bad = good === false;
  const clean = value.replace(/^[▲▼−]\s*/, '');
  return <span className={`delta ${bad ? 'bad' : ''}`}>{bad ? <ArrowDownRight size={12} strokeWidth={2.5} /> : <ArrowUpRight size={12} strokeWidth={2.5} />}{clean}</span>;
}
export function Field({ label, hint, error, children }: { label: string; hint?: string; error?: string; children: ReactNode }) {
  return <div className="field"><label>{label}</label>{children}{error ? <div className="err">{error}</div> : hint ? <div className="hint">{hint}</div> : null}</div>;
}
export function EmptyState({ title, body, action }: { title: string; body: string; action?: ReactNode }) {
  return (
    <div className="empty">
      <svg width="120" height="72" viewBox="0 0 120 72" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
        <rect x="14" y="22" width="52" height="36" rx="6" /><path d="M14 34h52M40 22v36" /><circle cx="88" cy="30" r="12" /><path d="m83 30 4 4 7-8" />
      </svg>
      <div className="bold" style={{ fontSize: 15 }}>{title}</div><p className="sub" style={{ margin: '4px 0 14px' }}>{body}</p>{action}
    </div>
  );
}
export function GlanceStrip({ items }: { items: { label: string; value: string; dot?: string; onClick?: () => void }[] }) {
  return (
    <div className="strip small muted" role="group" aria-label="Summary">
      {items.map(it => (
        <span key={it.label} className={it.onClick ? '' : ''}>
          {it.dot && <span className="pdot" style={{ display: 'inline-block', width: 8, height: 8, borderRadius: 99, background: it.dot, marginRight: 7, verticalAlign: 0 }} />}
          {it.label} {it.onClick
            ? <button className="btn btn-ghost btn-sm num" style={{ padding: '0 2px', height: 'auto', fontWeight: 800, color: 'var(--ink)', textDecoration: 'underline', textUnderlineOffset: 3, textDecorationColor: 'var(--brand)' }} onClick={it.onClick}>{it.value}</button>
            : <b className="num" style={{ color: 'var(--ink)' }}>{it.value}</b>}
        </span>
      ))}
    </div>
  );
}
export function SkeletonRows({ rows = 5 }: { rows?: number }) {
  return <div>{Array.from({ length: rows }).map((_, i) => <div key={i} className="skel" style={{ height: 44, marginBottom: 8 }} />)}</div>;
}
