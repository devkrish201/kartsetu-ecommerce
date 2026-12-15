import type { CSSProperties, ReactNode } from 'react';
import './table.css';

/** Flush table section — replaces the boxed .card.flush / .region-table wrappers.
 *  No outer box: hairline rules top/bottom, sticky-free header, rows carry the structure.
 *  Pair with .tbl-wrap + table.tbl (+ .tbl-m for ≤640px labelled cards). */
export function TableShell({ children, label, style }: { children: ReactNode; label?: string; style?: CSSProperties }) {
  return <section className="dtable" aria-label={label} style={style}>{children}</section>;
}
