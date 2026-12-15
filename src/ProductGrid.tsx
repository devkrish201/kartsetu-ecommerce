import { AlertTriangle, CheckCircle2, CircleDot, Pencil, Trash2 } from './icons';
import { inr, type Product } from './data';
import { Pill } from './ui';
import { ProductArt } from './ProductArt';
import './ProductGrid.css';

/** Grid-canvas product view — same data/handlers as the table, recreated as tactile cards. */
export function ProductGrid({ items, onEdit, onArchive }: {
  items: Product[];
  onEdit: (p: Product) => void;
  onArchive: (p: Product) => void;
}) {
  return (
    <div className="pgrid" role="list" aria-label="Products grid">
      {items.map(p => {
        const margin = p.price ? Math.round((1 - p.cost / p.price) * 100) : null;
        const low = p.status === 'Active' && p.stock <= p.reorder;
        return (
          <article className="pcard" key={p.id} role="listitem" aria-label={`${p.name}, ${p.price ? inr(p.price) : 'no price'}, ${p.status}${low ? ', low stock' : ''}`}>
            <div className="pcard-art"><ProductArt sku={p.sku} name={p.name} kind={p.art} size={72} /></div>
            <button type="button" className="pcard-name" onClick={() => onEdit(p)}>{p.name}</button>
            <div className="caption">{p.sku} · GST {p.gst}% · {p.units} sold</div>
            <div className="pcard-price num">
              <b>{p.price ? inr(p.price) : '—'}</b>
              {p.price > 0 && p.mrp > p.price && <><span className="mrp">{inr(p.mrp)}</span><span className="disc">−{Math.round((1 - p.price / p.mrp) * 100)}%</span></>}
            </div>
            <div className="between small">
              <span className="muted">Margin <b className="num" style={{ color: 'var(--ink)' }}>{margin !== null ? `${margin}%` : '—'}</b></span>
              <span className={`num${low ? ' pcard-low' : ''}`}><b>{p.stock}</b> <span className="caption">/ {p.reorder}</span></span>
            </div>
            <div className="between" style={{ marginTop: 8 }}>
              <Pill bg={p.status === 'Active' ? 'var(--success-bg)' : p.status === 'Draft' ? 'var(--warn-bg)' : 'var(--surface2)'} fg={p.status === 'Active' ? 'var(--success)' : p.status === 'Draft' ? 'var(--warn)' : 'var(--ink2)'}>
                {p.status === 'Active' ? <CheckCircle2 size={14} /> : <CircleDot size={14} />} {p.status}
              </Pill>
              <span className="row" style={{ gap: 4 }}>
                <button className="icon-btn quiet" style={{ width: 36, height: 36 }} aria-label={`Edit ${p.name}`} onClick={() => onEdit(p)}><Pencil size={16} /></button>
                <button className="icon-btn quiet danger" style={{ width: 36, height: 36 }} aria-label={`Archive ${p.name}`} onClick={() => onArchive(p)}><Trash2 size={16} /></button>
              </span>
            </div>
            {low && <div className="pcard-warn"><AlertTriangle size={14} /> Low stock — reorder soon</div>}
          </article>
        );
      })}
    </div>
  );
}
