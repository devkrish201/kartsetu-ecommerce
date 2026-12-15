import type { ReactNode } from 'react';
import './OrderPipeline.css';

export interface SegBarSeg {
  key: string;
  label: string;
  count: number;
  bg: string;
  fg: string;
}

/** Proportional segmented filter — the Orders pipeline pattern, generalized (Customers RFM etc.).
 *  Segment widths follow counts; active segment fills with its fg token (surface-contrast in both themes). */
export function SegBar({ segments, active, onSelect, total, noun, right }: {
  segments: SegBarSeg[];
  active: string;
  onSelect: (key: string) => void;
  total: number;
  noun: string;
  right?: ReactNode;
}) {
  const activeSeg = segments.find(s => s.key === active);
  return (
    <div className="opipe-wrap">
      <div className="opipe" role="group" aria-label={`Filter ${noun} by segment`}>
        {segments.map(s => {
          const isActive = active === s.key;
          return (
            <button
              key={s.key}
              type="button"
              aria-pressed={isActive}
              title={`${s.label}: ${s.count}`}
              onClick={() => onSelect(s.key)}
              style={{
                flexGrow: Math.max(s.count, 0.6),
                flexBasis: 0,
                background: isActive ? s.fg : s.bg,
                color: isActive ? 'var(--surface)' : s.fg,
              }}
            >
              <span className="opipe-lbl">{s.label}</span>
              <span className="opipe-cnt num">{s.count}</span>
            </button>
          );
        })}
      </div>
      <div className="opipe-cap">
        <span aria-live="polite">
          <b style={{ color: 'var(--ink)' }}>{active === 'All' ? `All ${noun}` : activeSeg?.label}</b>
          {' · '}{active === 'All' ? total : activeSeg?.count} of {total}
        </span>
        {active !== 'All' && (
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => onSelect('All')}>View all</button>
        )}
        {right && <span style={{ marginLeft: 'auto' }}>{right}</span>}
      </div>
    </div>
  );
}
