import { useId } from 'react';

/* ProductArt rebuilt (round 23): bolder duotone vectors that stay legible at 32px.
   Deep saturated fills, 1.75px keylines in darkened tones, ridged caps, high-contrast
   labels, stronger tile tint — replaces the washed-out original in ui.tsx. */

const ART: Record<string, { tone: string; fill: string; light: string; accent: string; cap: string }> = {
  bottle:  { tone: '#7C2D12', fill: '#D97706', light: '#FBBF24', accent: '#FFF7ED', cap: '#78350F' },
  dropper: { tone: '#831843', fill: '#DB2777', light: '#F9A8D4', accent: '#FDF2F8', cap: '#500724' },
  tube:    { tone: '#14532D', fill: '#16A34A', light: '#86EFAC', accent: '#F0FDF4', cap: '#052E16' },
  spray:   { tone: '#881337', fill: '#E11D48', light: '#FDA4AF', accent: '#FFF1F2', cap: '#4C0519' },
  tin:     { tone: '#78350F', fill: '#B45309', light: '#FCD34D', accent: '#FEF3C7', cap: '#92400E' },
  jar:     { tone: '#7C2D12', fill: '#C2410C', light: '#FDBA74', accent: '#FFF7ED', cap: '#431407' },
  comb:    { tone: '#7C2D12', fill: '#92400E', light: '#D6A05A', accent: '#FFF7ED', cap: '#78350F' },
};

export function ProductArt({ sku, name, size = 40, kind: kindProp }: { sku: string; name: string; size?: number; kind?: string }) {
  const uid = useId().replace(/[:]/g, '');
  const kind = kindProp ?? (sku.includes('SR') ? 'dropper' : sku.includes('FW') ? 'tube' : sku.includes('TN') ? 'spray' : sku.includes('LB') ? 'tin' : sku.includes('CB') ? 'comb' : sku.includes('GC') ? 'jar' : 'bottle');
  const { tone, fill, light, accent, cap } = ART[kind] ?? ART.bottle;
  const bodyFill = `url(#pa-${uid})`;
  const capFill = `url(#pac-${uid})`;
  return (
    <span
      className="thumb"
      style={{
        background: `radial-gradient(circle at 30% 18%, color-mix(in srgb, ${light} 42%, var(--surface)), color-mix(in srgb, ${fill} 24%, var(--surface2)))`,
        border: `1px solid color-mix(in srgb, ${tone} 26%, transparent)`,
        width: size,
        height: size,
        boxShadow: 'inset 0 1px 0 rgb(255 255 255/.5), inset 0 -2px 5px rgb(11 31 58/.10), 0 2px 6px rgb(11 31 58/.10)',
      }}
      role="img"
      aria-label={name}
    >
      <svg width={Math.round(size * 0.78)} height={Math.round(size * 0.78)} viewBox="0 0 28 28" fill="none" stroke={tone} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <defs>
          <linearGradient id={`pa-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={light} />
            <stop offset="55%" stopColor={fill} />
            <stop offset="100%" stopColor={tone} stopOpacity=".92" />
          </linearGradient>
          <linearGradient id={`pac-${uid}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor={cap} />
            <stop offset="50%" stopColor={light} stopOpacity=".55" />
            <stop offset="100%" stopColor={cap} />
          </linearGradient>
        </defs>
        <ellipse cx="14" cy="25" rx="7.5" ry="1.8" fill={tone} fillOpacity=".28" stroke="none" />
        {kind === 'bottle' && <>
          <rect x="10.8" y="3" width="6.4" height="3.6" rx="1" fill={capFill} />
          <path d="M12.6 4.6v1.2M14 4.6v1.2M15.4 4.6v1.2" stroke="#fff" strokeOpacity=".75" strokeWidth="1" />
          <path d="M12 6.6v1.8L8.6 11.6V22a2.2 2.2 0 0 0 2.2 2.2h6.4a2.2 2.2 0 0 0 2.2-2.2V11.6L16 8.4V6.6" fill={bodyFill} />
          <rect x="10" y="13.2" width="8" height="7" rx="1" fill={accent} stroke="none" />
          <path d="M11.6 15.4h4.8M11.6 17.8h3.6" stroke={tone} strokeWidth="1.1" opacity=".65" />
          <path d="M10.6 11v9.6" stroke="#fff" strokeOpacity=".7" strokeWidth="1.7" />
        </>}
        {kind === 'dropper' && <>
          <path d="M14 2.6c1.5 0 2.4 1.1 2.4 2.6v1.9H11.6V5.2c0-1.5.9-2.6 2.4-2.6Z" fill={capFill} />
          <rect x="10" y="7.1" width="8" height="2.4" rx="1" fill={tone} stroke="none" opacity=".9" />
          <path d="M9.2 9.5h9.6v12.4a2.6 2.6 0 0 1-2.6 2.6H11.8a2.6 2.6 0 0 1-2.6-2.6V9.5Z" fill={bodyFill} />
          <rect x="11" y="12.6" width="6" height="7.4" rx="1" fill={accent} stroke="none" />
          <path d="M12.2 15h3.6M12.2 17.4h2.6" stroke={tone} strokeWidth="1.1" opacity=".65" />
          <path d="M11.1 11v10" stroke="#fff" strokeOpacity=".7" strokeWidth="1.7" />
        </>}
        {kind === 'tube' && <>
          <path d="M8.3 3.4h11.4l-.9 3.4H9.2L8.3 3.4Z" fill={capFill} />
          <path d="M9.2 6.8h9.6l-1.2 13.8a1.9 1.9 0 0 1-1.9 1.7H12.3a1.9 1.9 0 0 1-1.9-1.7L9.2 6.8Z" fill={bodyFill} />
          <rect x="10.9" y="11" width="6.2" height="7.4" rx="1" fill={accent} stroke="none" />
          <path d="M12.2 13.6h3.6M12.2 16h2.5" stroke={tone} strokeWidth="1.1" opacity=".65" />
          <path d="M11 8.6l.8 10.2" stroke="#fff" strokeOpacity=".7" strokeWidth="1.7" />
        </>}
        {kind === 'spray' && <>
          <path d="M11.3 9.2V5.2h5.8l1.8 2v2h-7.6Z" fill={capFill} />
          <path d="M16.4 5.6h3.4" strokeWidth="2" />
          <rect x="9.5" y="9.2" width="9" height="15" rx="2.2" fill={bodyFill} />
          <rect x="11.2" y="12.8" width="5.6" height="7" rx="1" fill={accent} stroke="none" />
          <path d="M12.3 15.2h3.4M12.3 17.5h2.4" stroke={tone} strokeWidth="1.1" opacity=".65" />
          <path d="M11.3 11v10.4" stroke="#fff" strokeOpacity=".7" strokeWidth="1.7" />
        </>}
        {kind === 'tin' && <>
          <path d="M6 11v6.8c0 2.1 3.6 3.7 8 3.7s8-1.6 8-3.7V11" fill={bodyFill} />
          <ellipse cx="14" cy="11" rx="8" ry="3.4" fill={light} />
          <ellipse cx="14" cy="10.6" rx="5.2" ry="2" fill="none" stroke={tone} strokeWidth="1.1" opacity=".55" />
          <path d="M6 15.4h16" stroke={accent} strokeWidth="3" opacity=".9" />
          <path d="M8.4 13.4v3.4" stroke="#fff" strokeOpacity=".7" strokeWidth="1.7" />
        </>}
        {kind === 'jar' && <>
          <rect x="7.8" y="4" width="12.4" height="4.4" rx="1.6" fill={capFill} />
          <path d="M10 5.4v1.6M13 5.4v1.6M16 5.4v1.6M19 5.4v1.6" stroke="#fff" strokeOpacity=".6" strokeWidth="1" />
          <path d="M7.4 8.4h13.2l1 11.4a3.2 3.2 0 0 1-3.2 3.4H9.6a3.2 3.2 0 0 1-3.2-3.4l1-11.4Z" fill={bodyFill} />
          <rect x="9.7" y="12.4" width="8.6" height="6.8" rx="1" fill={accent} stroke="none" />
          <path d="M11.2 14.8h5.6M11.2 17.1h4" stroke={tone} strokeWidth="1.1" opacity=".65" />
          <path d="M9.7 10.4v9.4" stroke="#fff" strokeOpacity=".7" strokeWidth="1.7" />
        </>}
        {kind === 'comb' && <>
          <rect x="3.8" y="5.6" width="20.4" height="4.6" rx="2" fill={capFill} />
          <path d="M6.8 10.2v10.4M10.2 10.2v12M13.6 10.2v12M17 10.2v12M20.4 10.2v10.4" strokeWidth="2.1" />
          <path d="M6 7.2h16" stroke="#fff" strokeOpacity=".55" strokeWidth="1.3" />
        </>}
      </svg>
    </span>
  );
}
