import type { ComponentType } from 'react';
import { CheckCheck, CheckCircle2, Clock, RotateCcw, Truck, XCircle, type IconProps } from './icons';
import { statusMeta, type OrderStatus } from './data';
import './OrderPipeline.css';

const SEG_ICONS: Record<OrderStatus, ComponentType<IconProps>> = {
  New: Clock,
  Confirmed: CheckCircle2,
  Shipped: Truck,
  Delivered: CheckCheck,
  Returned: RotateCcw,
  Cancelled: XCircle,
  Refunded: RotateCcw,
};

export interface PipelineSeg {
  key: string;
  label: string;
  count: number;
  status: OrderStatus;
  badge?: string;
}

/** Proportional order pipeline — one control replacing glance-strip + tabs duplication.
 *  Segment widths follow live counts; the COD-pending exception surfaces as a badge + quick action. */
export function OrderPipeline({ segments, active, onSelect, total, codPending }: {
  segments: PipelineSeg[];
  active: string;
  onSelect: (key: string) => void;
  total: number;
  codPending: number;
}) {
  const activeSeg = segments.find(s => s.key === active);
  return (
    <div className="opipe-wrap">
      <div className="opipe" role="group" aria-label="Order pipeline — select a status to filter orders">
        {segments.map(s => {
          const meta = statusMeta[s.status];
          const SegIcon = SEG_ICONS[s.status];
          const isActive = active === s.key;
          return (
            <button
              key={s.key}
              type="button"
              aria-pressed={isActive}
              title={`${s.label}: ${s.count} orders${s.badge ? `, ${s.badge} pending confirmation` : ''}`}
              onClick={() => onSelect(s.key)}
              style={{
                flexGrow: Math.max(s.count, 0.6),
                flexBasis: 0,
                background: isActive ? meta.fg : meta.bg,
                color: isActive ? 'var(--surface)' : meta.fg,
              }}
            >
              <SegIcon size={13} aria-hidden className="opipe-ic" />
              <span className="opipe-lbl">{s.label}</span>
              <span className="opipe-cnt num">{s.count}</span>
              {s.badge && <span className="opipe-badge num">{s.badge}</span>}
            </button>
          );
        })}
      </div>
      <div className="opipe-cap">
        <span aria-live="polite">
          <b style={{ color: 'var(--ink)' }}>{active === 'All' ? 'All orders' : activeSeg?.label}</b>
          {' · '}{active === 'All' ? total : activeSeg?.count} of {total}
        </span>
        {active !== 'All' && (
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => onSelect('All')}>View all</button>
        )}
        {codPending > 0 && active !== 'New' && (
          <button type="button" className="btn btn-ghost btn-sm opipe-cod" onClick={() => onSelect('New')}>
            {codPending} COD to confirm
          </button>
        )}
      </div>
    </div>
  );
}
