import { useId } from 'react';
import './ProductArt.css';

/* ProductArt recreated (round 26): unique-per-product duotone vectors, alive with motion.
   Silhouettes are drawn from the actual SKU (kesar strands, duo bottles, neem leaf,
   rose petals, balm swirl, ajar turmeric lid…) — not generic category shapes.
   Motion: falling serum droplet, sloshing oil, rising bubbles, spray mist (CSS in
   ProductArt.css, all killed under prefers-reduced-motion). */

const ART: Record<string, { tone: string; fill: string; light: string; accent: string; cap: string }> = {
  bottle:  { tone: '#7C2D12', fill: '#D97706', light: '#FBBF24', accent: '#FFF7ED', cap: '#451407' },
  duo:     { tone: '#7C2D12', fill: '#C2410C', light: '#FB923C', accent: '#FFF7ED', cap: '#451407' },
  dropper: { tone: '#831843', fill: '#DB2777', light: '#F9A8D4', accent: '#FDF2F8', cap: '#500724' },
  tube:    { tone: '#14532D', fill: '#16A34A', light: '#86EFAC', accent: '#F0FDF4', cap: '#052E16' },
  spray:   { tone: '#881337', fill: '#E11D48', light: '#FDA4AF', accent: '#FFF1F2', cap: '#4C0519' },
  tin:     { tone: '#78350F', fill: '#B45309', light: '#FCD34D', accent: '#FEF3C7', cap: '#92400E' },
  jar:     { tone: '#7C2D12', fill: '#C2410C', light: '#FDBA74', accent: '#FFF7ED', cap: '#431407' },
  comb:    { tone: '#7C2D12', fill: '#92400E', light: '#D6A05A', accent: '#FFF7ED', cap: '#78350F' },
};

export function ProductArt({ sku, name, size = 40, kind: kindProp }: { sku: string; name: string; size?: number; kind?: string }) {
  const uid = useId().replace(/[:]/g, '');
  const kind = sku === 'KC-HO-002' ? 'duo'
    : kindProp ?? (sku.includes('SR') ? 'dropper' : sku.includes('FW') ? 'tube' : sku.includes('TN') ? 'spray' : sku.includes('LB') ? 'tin' : sku.includes('CB') ? 'comb' : sku.includes('GC') ? 'jar' : 'bottle');
  const { tone, fill, light, accent, cap } = ART[kind] ?? ART.bottle;
  const bodyFill = `url(#pa-${uid})`;
  const capFill = `url(#pac-${uid})`;
  return (
    <span
      className="thumb pk-thumb"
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
      <svg width={Math.round(size * 0.8)} height={Math.round(size * 0.8)} viewBox="0 0 28 28" fill="none" stroke={tone} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <defs>
          <linearGradient id={`pa-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={light} />
            <stop offset="55%" stopColor={fill} />
            <stop offset="100%" stopColor={tone} stopOpacity=".92" />
          </linearGradient>
          <linearGradient id={`pac-${uid}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor={cap} />
            <stop offset="50%" stopColor={light} stopOpacity=".5" />
            <stop offset="100%" stopColor={cap} />
          </linearGradient>
        </defs>
        <ellipse cx="14" cy="25" rx="7.5" ry="1.8" fill={tone} fillOpacity=".28" stroke="none" />

        {kind === 'bottle' && (
          <g className="pk-slosh">
            <path d="M12 6.6v1.8L8.6 11.6V22a2.2 2.2 0 0 0 2.2 2.2h6.4a2.2 2.2 0 0 0 2.2-2.2V11.6L16 8.4V6.6" fill={bodyFill} />
            <rect x="10" y="13" width="8" height="7.4" rx="1" fill={accent} stroke="none" />
            <path d="M11.4 16c.9-1.3 1.8-1.3 2.7 0s1.8 1.3 2.7 0M11.4 18.4c.9-1.3 1.8-1.3 2.7 0s1.8 1.3 2.7 0" stroke="#EA580C" strokeWidth="1.2" fill="none" />
            <circle className="pk-bub" cx="11.6" cy="21" r="1" fill="#fff" opacity=".65" stroke="none" />
            <circle className="pk-bub d2" cx="15.8" cy="21.6" r=".7" fill="#fff" opacity=".55" stroke="none" />
            <path d="M10.6 11v9.6" stroke="#fff" strokeOpacity=".7" strokeWidth="1.7" />
          </g>
        )}
        {kind === 'bottle' && (
          <g>
            <rect x="10.8" y="3" width="6.4" height="3.6" rx="1" fill={capFill} />
            <path d="M12.6 4.6v1.2M14 4.6v1.2M15.4 4.6v1.2" stroke="#fff" strokeOpacity=".75" strokeWidth="1" />
          </g>
        )}

        {kind === 'duo' && (
          <g>
            <path d="M15.6 5.4v2L12.8 10.6v11.6a2 2 0 0 0 2 2h4.6a2 2 0 0 0 2-2V10.6l-2.8-3.2v-2" fill={bodyFill} opacity=".88" />
            <rect x="14.6" y="2.8" width="6" height="3.2" rx="1" fill={capFill} />
            <g className="pk-slosh">
              <path d="M11.4 7.6v1.8L8.2 12.4v9.8a2.2 2.2 0 0 0 2.2 2.2h5.4a2.2 2.2 0 0 0 2.2-2.2v-9.8l-3.2-3V7.6" fill={bodyFill} />
              <rect x="10.2" y="14" width="7.6" height="6.8" rx="1" fill={accent} stroke="none" />
              <path d="M11.6 17.2c.8-1.2 1.6-1.2 2.4 0s1.6 1.2 2.4 0" stroke="#EA580C" strokeWidth="1.1" fill="none" />
            </g>
            <rect x="10.4" y="4.4" width="6.2" height="3.4" rx="1" fill={capFill} />
          </g>
        )}

        {kind === 'dropper' && (
          <g>
            <circle cx="14" cy="3.4" r="2.1" fill={capFill} />
            <path d="M12.8 5.2h2.4l.7 2.3h-3.8l.7-2.3Z" fill={cap} stroke="none" opacity=".85" />
            <path d="M9.2 9.8h9.6v12.1a2.6 2.6 0 0 1-2.6 2.6H11.8a2.6 2.6 0 0 1-2.6-2.6V9.8Z" fill={bodyFill} />
            <circle className="pk-drop" cx="14" cy="11.5" r="1.5" fill={light} stroke="none" />
            <rect x="11" y="14.8" width="6" height="6.6" rx="1" fill={accent} stroke="none" />
            <path d="M12.2 17.2h3.6M12.2 19.3h2.5" stroke={tone} strokeWidth="1.1" opacity=".65" />
            <path d="M11.1 12v8.6" stroke="#fff" strokeOpacity=".7" strokeWidth="1.7" />
          </g>
        )}

        {kind === 'tube' && (
          <g>
            <g className="pk-capspin">
              <path d="M8.3 3.4h11.4l-.9 3.4H9.2L8.3 3.4Z" fill={capFill} />
              <path d="M14 4.2v1.8" stroke="#fff" strokeOpacity=".7" strokeWidth="1.2" />
            </g>
            <path d="M9.2 6.8h9.6l-1.2 13.8a1.9 1.9 0 0 1-1.9 1.7H12.3a1.9 1.9 0 0 1-1.9-1.7L9.2 6.8Z" fill={bodyFill} />
            <rect x="10.9" y="10.6" width="6.2" height="8.2" rx="1" fill={accent} stroke="none" />
            <path d="M14 12.4c1.8.4 2.8 1.6 2.9 3.3-1.7-.2-2.9-1.3-2.9-3.3Zm0 0c-.2 1.9-1.2 3-2.8 3.3.2-1.7 1.2-2.9 2.8-3.3Z" fill="#15803D" stroke="none" opacity=".9" />
            <path d="M11 8.6l.8 10.2" stroke="#fff" strokeOpacity=".7" strokeWidth="1.7" />
          </g>
        )}

        {kind === 'spray' && (
          <g>
            <path d="M11.3 9.2V5.6h5.4l3.4 3.1h-8.8Z" fill={capFill} />
            <circle className="pk-mist" cx="22.5" cy="6.2" r="1.1" fill={light} stroke="none" />
            <circle className="pk-mist d2" cx="24" cy="8" r=".9" fill={light} stroke="none" />
            <circle className="pk-mist d3" cx="22.8" cy="9.8" r=".7" fill={light} stroke="none" />
            <rect x="9.5" y="9.2" width="9" height="15" rx="2.2" fill={bodyFill} />
            <rect x="11.2" y="12.6" width="5.6" height="7.2" rx="1" fill={accent} stroke="none" />
            <path d="M14 14.2c1.5.5 2.2 1.8 1.9 3.2-1.5-.4-2.4-1.6-1.9-3.2Zm0 0c-.5 1.6-1.7 2.4-3.1 2 .3-1.4 1.5-2.3 3.1-2Z" fill="#E11D48" stroke="none" opacity=".75" />
            <path d="M11.3 11v10.4" stroke="#fff" strokeOpacity=".7" strokeWidth="1.7" />
          </g>
        )}

        {kind === 'tin' && (
          <g>
            <path d="M6 13.5v5.3c0 2.2 3.6 3.9 8 3.9s8-1.7 8-3.9v-5.3" fill={bodyFill} />
            <ellipse cx="14" cy="13.5" rx="8" ry="3.4" fill={light} />
            <path className="pk-swirl" d="M9.5 13.4c1.2-1.6 3-2.3 4.5-1.6 1.9.8 2.2 3 .6 4.2-1.4 1-3.4.6-4.2-.7" stroke={tone} strokeWidth="1.3" fill="none" opacity=".7" />
            <path d="M6 17.6c2.4 1.1 5 1.7 8 1.7s5.6-.6 8-1.7" stroke={accent} strokeWidth="2.4" fill="none" opacity=".9" />
            <path d="M8.4 15.4v2.4" stroke="#fff" strokeOpacity=".7" strokeWidth="1.7" />
          </g>
        )}

        {kind === 'jar' && (
          <g>
            <path d="M9 9.4c1.2-1.6 3-2.4 5-2.4s3.8.8 5 2.4c.4.5.2 1.2-.4 1.4-3 1-6.2 1-9.2 0-.6-.2-.8-.9-.4-1.4Z" fill="#EA580C" stroke="none" opacity=".9" />
            <g className="pk-lid">
              <rect x="7.6" y="3.4" width="12.8" height="4.2" rx="1.7" fill={capFill} transform="rotate(-5 14 5.5)" />
              <path d="M10.4 4.6v1.5M13.4 4.3v1.5M16.4 4.3v1.5M19.2 4.7v1.4" stroke="#fff" strokeOpacity=".6" strokeWidth="1" />
            </g>
            <path d="M7.2 10.6h13.6l1 10.4a3.2 3.2 0 0 1-3.2 3.4H9.4a3.2 3.2 0 0 1-3.2-3.4l1-10.4Z" fill={bodyFill} />
            <rect x="9.7" y="13.4" width="8.6" height="6.8" rx="1" fill={accent} stroke="none" />
            <path d="M11.2 15.8h5.6M11.2 18.1h4" stroke={tone} strokeWidth="1.1" opacity=".65" />
            <path d="M9.7 12.2v7.6" stroke="#fff" strokeOpacity=".7" strokeWidth="1.7" />
          </g>
        )}

        {kind === 'comb' && (
          <g>
            <path d="M6.8 10.2v10.4M10.2 10.2v12M13.6 10.2v12M17 10.2v12M20.4 10.2v10.4" strokeWidth="2.1" />
            <rect x="3.8" y="5.4" width="20.4" height="4.8" rx="2.2" fill={capFill} />
            <path d="M14 6.4c1.4.3 2.2 1.3 2.3 2.7-1.4-.2-2.3-1.1-2.3-2.7Zm0 0c-.2 1.6-1 2.5-2.3 2.7.2-1.4 1-2.4 2.3-2.7Z" fill="#fff" opacity=".85" stroke="none" />
            <path d="M6 7.4h4" stroke="#fff" strokeOpacity=".55" strokeWidth="1.3" />
          </g>
        )}
      </svg>
    </span>
  );
}
