import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { TrendingDown, TrendingUp } from 'lucide-react';
import { inr, inrShort } from './data';

/* count-up hook: animates whenever value changes */
export function useCountUp(value: number, dur = 700) {
  const [display, setDisplay] = useState(value);
  const prev = useRef(0);
  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) { setDisplay(value); prev.current = value; return; }
    const from = prev.current; const t0 = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / dur); const e = 1 - Math.pow(1 - p, 3);
      const v = from + (value - from) * e; setDisplay(v);
      if (p < 1) raf = requestAnimationFrame(tick); else prev.current = value;
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value, dur]);
  return display;
}

export function Sparkline({ data, color = '#0F766E', w = 112, h = 36, domain, label }: { data: number[]; color?: string; w?: number; h?: number; domain?: [number, number]; label?: string }) {
  const uid = useId().replace(/[:]/g, '');
  const rawMin = Math.min(...data), rawMax = Math.max(...data), range = (rawMax - rawMin) || 1;
  const [min, max] = domain ?? [rawMin - range * 0.25, rawMax + range * 0.25];
  const px = (i: number) => 2 + (i / (data.length - 1)) * (w - 4);
  const py = (v: number) => h - 4 - ((v - min) / (max - min || 1)) * (h - 8);
  const line = data.map((v, i) => `${i === 0 ? 'M' : 'L'}${px(i).toFixed(1)},${py(v).toFixed(1)}`).join(' ');
  const area = `${line} L${px(data.length - 1).toFixed(1)},${h - 1} L2,${h - 1} Z`;
  const last = data[data.length - 1];
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} role="img" aria-label={label} style={{ overflow: 'visible', flex: 'none' }}>
      <defs><linearGradient id={`sp-${uid}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={color} stopOpacity=".28" /><stop offset="100%" stopColor={color} stopOpacity="0" /></linearGradient></defs>
      <line x1={2} x2={w - 2} y1={py(min)} y2={py(min)} stroke="var(--chart-grid)" strokeDasharray="3 3" />
      <path d={area} fill={`url(#sp-${uid})`} />
      <path className="spark-line" pathLength={1} d={line} fill="none" stroke={color} strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round" />
      <circle cx={px(0)} cy={py(data[0])} r="2" fill={color} opacity=".5" />
      <circle cx={px(data.length - 1)} cy={py(last)} r="3.2" fill={color} stroke="#fff" strokeWidth="1.5" />
    </svg>
  );
}

const axisFmt = (v: number) => { const l = v / 100000; return '₹' + (l >= 1 ? l.toFixed(l >= 10 ? 0 : 1).replace(/\.0$/, '') + 'L' : Math.round(v / 1000) + 'k'); };
function smoothPath(pts: [number, number][]) {
  if (pts.length < 2) return '';
  let d = `M${pts[0][0]},${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
    const c1x = p1[0] + (p2[0] - p0[0]) / 6, c1y = p1[1] + (p2[1] - p0[1]) / 6;
    const c2x = p2[0] - (p3[0] - p1[0]) / 6, c2y = p2[1] - (p3[1] - p1[1]) / 6;
    d += ` C${c1x.toFixed(1)},${c1y.toFixed(1)} ${c2x.toFixed(1)},${c2y.toFixed(1)} ${p2[0]},${p2[1]}`;
  }
  return d;
}

export function RevenueChart({ values, orders, highlight = -1, start = 1, interactive = true }: { values: number[]; orders: number[]; highlight?: number; start?: number; interactive?: boolean }) {
  const [hover, setHover] = useState<number | null>(null);
  const uid = useId().replace(/[:]/g, '');
  const W = 720, H = 320, padL = 54, padB = 26, padT = 44;
  const maxY = 320000;
  const bw = (W - padL - 12) / values.length;
  const y = (v: number) => padT + (1 - v / maxY) * (H - padB - padT);
  const avg7 = values.map((_, i) => { const s = values.slice(Math.max(0, i - 6), i + 1); return s.reduce((a, b) => a + b, 0) / s.length; });
  const pts: [number, number][] = values.map((v, i) => [padL + bw * i + bw / 2, y(v)]);
  const ptsAvg: [number, number][] = values.map((_, i) => [padL + bw * i + bw / 2, y(avg7[i])]);
  const hiAvg = highlight >= 0 ? avg7[highlight] : 0;
  const hiPct = highlight >= 0 && hiAvg ? Math.round((values[highlight] / hiAvg - 1) * 100) : 0;
  const ticks = [0, 100000, 200000, 300000];
  const areaD = `${smoothPath(pts)} L${pts[pts.length - 1][0]},${H - padB} L${pts[0][0]},${H - padB} Z`;
  return (
    <div style={{ position: 'relative' }}>
      <div className="legend-row" style={{ justifyContent: 'flex-end', marginBottom: 4, fontSize: 11.5 }}>
        <span><span className="sw" style={{ background: 'linear-gradient(180deg,var(--chart-line),transparent)', border: '1px solid var(--chart-line)' }} />Daily revenue</span>
        <span><span className="ln" style={{ background: 'repeating-linear-gradient(90deg,var(--chart-axis) 0 6px,transparent 6px 10px)' }} />7-day average</span>
        <span><span style={{ display: 'inline-block', width: 9, height: 9, borderRadius: 99, background: '#D97706', marginRight: 5, verticalAlign: -1 }} />Peak day</span>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label={`Daily revenue area chart, ${start} to ${start + values.length - 1} January. Peak ${values[highlight] ? inr(values[highlight]) : ''} on ${start + highlight} Jan.`}>
        <defs>
          <linearGradient id={`area2-${uid}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="var(--chart-line)" stopOpacity=".30" /><stop offset="100%" stopColor="var(--chart-line)" stopOpacity="0" /></linearGradient>
        </defs>
        {ticks.map(t => (
          <g key={t}>
            <line x1={padL} x2={W - 6} y1={y(t)} y2={y(t)} stroke={t === 0 ? 'var(--line-strong)' : 'var(--chart-grid)'} strokeDasharray={t === 0 ? undefined : '3 4'} strokeWidth={t === 0 ? 1.5 : 1} />
            <text x={padL - 8} y={y(t) + 4} textAnchor="end" fontSize="11" fontWeight="600" fill="var(--chart-axis)">{t === 0 ? '₹0' : axisFmt(t)}</text>
          </g>
        ))}
        <path d={areaD} fill={`url(#area2-${uid})`} pointerEvents="none" style={{ animation: 'annoIn .8s var(--ease-out) .3s both' }} />
        <path className="rev-line" pathLength={1} d={smoothPath(ptsAvg)} fill="none" stroke="var(--chart-axis)" strokeWidth="1.6" strokeDasharray="6 4" strokeLinejoin="round" pointerEvents="none" opacity=".75" />
        <path className="rev-line" pathLength={1} d={smoothPath(pts)} fill="none" stroke="var(--chart-line)" strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round" pointerEvents="none" />
        {hover !== null && <line x1={pts[hover][0]} x2={pts[hover][0]} y1={padT - 6} y2={H - padB} stroke="var(--chart-line)" strokeDasharray="3 3" opacity=".65" pointerEvents="none" />}
        {hover !== null && <circle cx={pts[hover][0]} cy={pts[hover][1]} r="5" fill="var(--chart-line)" stroke="#fff" strokeWidth="2" pointerEvents="none" />}
        <circle cx={pts[pts.length - 1][0]} cy={pts[pts.length - 1][1]} r="3.5" fill="var(--chart-line)" stroke="#fff" strokeWidth="1.5" pointerEvents="none" />
        {highlight >= 0 && (() => {
          const cx = pts[highlight][0]; const topY = pts[highlight][1];
          const pillX = Math.min(W - 168, Math.max(padL + 2, cx - 76));
          return (
            <g className="rev-anno" pointerEvents="none">
              <line x1={cx} x2={cx} y1={topY - 24} y2={topY - 7} stroke="#101E33" strokeWidth="1.3" />
              <circle cx={cx} cy={topY} r="5" fill="#D97706" stroke="#fff" strokeWidth="2" />
              <rect x={pillX} y={topY - 48} width="152" height="24" rx="12" fill="#101E33" />
              <text x={pillX + 76} y={topY - 32} textAnchor="middle" fontSize="12" fontWeight="700" fill="#fff">{start + highlight} Jan · {axisFmt(values[highlight])} · +{hiPct}%</text>
            </g>
          );
        })()}
        {interactive && values.map((v, i) => (
          <rect key={i} x={padL + bw * i} y={padT - 16} width={bw} height={H - padB - padT + 16} fill="transparent" tabIndex={0}
            aria-label={`${start + i} Jan, revenue ${inr(v)}, ${orders[i]} orders, average order value ${inr(v / orders[i])}, 7-day average ${inr(avg7[i])}`}
            onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)} onFocus={() => setHover(i)} onBlur={() => setHover(null)} style={{ cursor: 'pointer', outline: 'none' }} />
        ))}
        {values.map((_, i) => (i % 3 === 0 || i === highlight || i === values.length - 1) && <text key={i} x={padL + bw * i + bw / 2} y={H - 8} textAnchor="middle" fontSize="10.5" fill="var(--chart-axis)">{start + i} Jan</text>)}
      </svg>
      {interactive && hover !== null && (
        <div style={{ position: 'absolute', left: `${Math.min(84, Math.max(12, (padL + bw * hover + bw / 2) / W * 100))}%`, top: 34, transform: 'translateX(-50%)', width: 190, background: '#101E33', color: '#fff', borderRadius: 12, padding: '10px 12px', fontSize: 12, pointerEvents: 'none', zIndex: 3, boxShadow: '0 12px 28px rgb(16 24 40/.3)' }}>
          <div style={{ fontWeight: 800, fontSize: 13 }}>{start + hover} Jan 2026{hover === highlight ? ' · Republic Day sale' : ''}</div>
          <div className="num" style={{ fontSize: 16, fontWeight: 800, margin: '2px 0 4px' }}>{inr(values[hover])}</div>
          <div className="num" style={{ color: '#C3CEDD' }}>Orders {orders[hover]} · AOV {inr(values[hover] / orders[hover])}<br />vs 7d avg {values[hover] >= avg7[hover] ? '▲' : '▼'} {Math.abs(Math.round((values[hover] / avg7[hover] - 1) * 100))}%</div>
        </div>
      )}
    </div>
  );
}

export function RadialProgress({ pct, timeAt, size = 178, track = '#22385E', from = '#F59E0B', to = '#FBBF24', centerValue, centerSub, label }: { pct: number; timeAt?: number; size?: number; track?: string; from?: string; to?: string; centerValue: string; centerSub: string; label: string }) {
  const uid = useId().replace(/[:]/g, '');
  const [frac, setFrac] = useState(0);
  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) { setFrac(1); return; }
    let raf = 0; const t0 = performance.now();
    const tick = (t: number) => { const p = Math.min(1, (t - t0) / 1150); setFrac(1 - Math.pow(1 - p, 3)); if (p < 1) raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick); return () => cancelAnimationFrame(raf);
  }, []);
  const shown = pct * frac;
  const R = 82, C = 2 * Math.PI * R;
  const marker = timeAt !== undefined ? (() => { const a = timeAt * 2 * Math.PI - Math.PI / 2; return { x: 100 + R * Math.cos(a), y: 100 + R * Math.sin(a) }; })() : null;
  return (
    <div style={{ position: 'relative', width: size, height: size, margin: '0 auto' }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(pct)} aria-label={label}>
      <svg viewBox="0 0 200 200" style={{ width: '100%', height: '100%', display: 'block', overflow: 'visible' }}>
        <defs><linearGradient id={`rg-${uid}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor={from} /><stop offset="100%" stopColor={to} /></linearGradient></defs>
        <circle cx="100" cy="100" r={R} fill="none" stroke={track} strokeWidth="15" />
        <circle cx="100" cy="100" r={R} fill="none" stroke={`url(#rg-${uid})`} strokeWidth="15" strokeLinecap="round"
          strokeDasharray={C} strokeDashoffset={C - (shown / 100) * C} transform="rotate(-90 100 100)"
          style={{ filter: 'drop-shadow(0 6px 14px rgb(245 158 11/.45))' }} />
        {[0.25, 0.5, 0.75].map(f => { const a = f * 2 * Math.PI - Math.PI / 2; return <line key={f} x1={100 + (R - 12) * Math.cos(a)} y1={100 + (R - 12) * Math.sin(a)} x2={100 + (R - 5) * Math.cos(a)} y2={100 + (R - 5) * Math.sin(a)} stroke="rgb(255 255 255/.4)" strokeWidth="2" strokeLinecap="round" />; })}
        {marker && <circle cx={marker.x} cy={marker.y} r="6" fill="#fff" stroke="#0C1B30" strokeWidth="2.5" />}
      </svg>
      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none' }}>
        <div className="num" style={{ fontSize: 34, fontWeight: 800, letterSpacing: '-.02em', color: '#fff', lineHeight: 1 }}>{centerValue.replace(/\d+(?:\.\d+)?%/, `${shown.toFixed(1)}%`)}</div>
        <div style={{ fontSize: 12, color: '#A9BED6', marginTop: 5 }}>{centerSub}</div>
      </div>
    </div>
  );
}

export function DonutChart({ segments, totalLabel, totalSub }: { segments: { label: string; pct: number; color: string; value: string }[]; totalLabel: string; totalSub: string }) {
  const [active, setActive] = useState<string | null>(null);
  const [frac, setFrac] = useState(0);
  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) { setFrac(1); return; }
    let raf = 0; const t0 = performance.now();
    const tick = (t: number) => { const p = Math.min(1, (t - t0) / 900); setFrac(1 - Math.pow(1 - p, 3)); if (p < 1) raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick); return () => cancelAnimationFrame(raf);
  }, []);
  const R = 76, C = 2 * Math.PI * R, GAP = 3.5;
  let acc = 0;
  const act = segments.find(s => s.label === active);
  return (
    <div>
      <div style={{ position: 'relative', width: 196, height: 196, margin: '0 auto' }}>
        <svg viewBox="0 0 200 200" style={{ width: '100%', height: '100%', display: 'block', overflow: 'visible' }} role="img" aria-label={segments.map(s => `${s.label} ${s.pct}%`).join(', ')}>
          <circle cx="100" cy="100" r={R} fill="none" stroke="var(--surface2)" strokeWidth="30" />
          <g transform="rotate(-90 100 100)">
            {segments.map(s => {
              const startLen = acc / 100 * C * frac; const len = Math.max(s.pct / 100 * C * frac - GAP, 0.01);
              const midFrac = (acc + s.pct / 2) / 100; acc += s.pct;
              const a = midFrac * 2 * Math.PI - Math.PI / 2;
              const isAct = active === s.label;
              return <circle key={s.label} cx="100" cy="100" r={R} fill="none" stroke={s.color} strokeWidth="30"
                strokeDasharray={`${len} ${C - len}`} strokeDashoffset={-startLen} tabIndex={0}
                aria-label={`${s.label} ${s.pct}%`}
                onMouseEnter={() => setActive(s.label)} onMouseLeave={() => setActive(null)} onFocus={() => setActive(s.label)} onBlur={() => setActive(null)}
                style={{ cursor: 'pointer', outline: 'none', transition: 'opacity .25s ease, transform .25s cubic-bezier(.2,.8,.25,1), filter .25s ease', opacity: active === null || isAct ? 1 : 0.32, transform: isAct ? `translate(${Math.cos(a) * 7}px, ${Math.sin(a) * 7}px)` : 'none', filter: isAct ? 'drop-shadow(0 8px 12px rgb(16 24 40/.35))' : 'drop-shadow(0 3px 5px rgb(16 24 40/.18))' }} />;
            })}
          </g>
        </svg>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none', textAlign: 'center' }}>
          <div className="num" style={{ fontSize: 21, fontWeight: 800, letterSpacing: '-.01em' }}>{act ? `${act.pct}%` : totalLabel}</div>
          <div className="caption" style={{ marginTop: 2 }}>{act ? act.label : totalSub}</div>
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '9px 16px', marginTop: 16 }}>
        {segments.map(s => (
          <div key={s.label} tabIndex={0} onMouseEnter={() => setActive(s.label)} onMouseLeave={() => setActive(null)} onFocus={() => setActive(s.label)} onBlur={() => setActive(null)}
            style={{ display: 'flex', alignItems: 'center', gap: 8, opacity: active === null || active === s.label ? 1 : 0.45, transition: 'opacity .2s ease', cursor: 'default', outline: 'none' }}>
            <span style={{ width: 10, height: 10, borderRadius: 3, background: s.color, flex: 'none', boxShadow: 'inset 0 1px 0 rgb(255 255 255/.5), 0 2px 4px rgb(16 24 40/.2)' }} />
            <span className="small" style={{ fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{s.label}</span>
            <span className="caption num">{s.value}</span>
            <b className="num" style={{ marginLeft: 'auto', fontSize: 13 }}>{s.pct}%</b>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Funnel({ steps }: { steps: { label: string; value: number }[] }) {
  const max = steps[0].value;
  const convs = steps.map((s, i) => i === 0 ? 100 : s.value / steps[i - 1].value);
  const worst = convs.indexOf(Math.min(...convs.slice(1)));
  const [on, setOn] = useState(false);
  useEffect(() => { const r = requestAnimationFrame(() => setOn(true)); return () => cancelAnimationFrame(r); }, []);
  const grads = [
    'linear-gradient(90deg,#0B5E57,#0F766E)',
    'linear-gradient(90deg,#0F766E,#14B8A6)',
    'linear-gradient(90deg,#B45309,#D97706)',
    'linear-gradient(90deg,#1F9E8A,#2BB39A)',
    'linear-gradient(90deg,#F59E0B,#FBBF24)',
  ];
  return (
    <div role="list" aria-label="Conversion funnel">
      {steps.map((s, i) => {
        const pct = s.value / max * 100;
        const isWorst = i === worst;
        return (
          <div key={s.label} role="listitem" className="funnel-row" aria-label={`${s.label}, ${s.value.toLocaleString('en-IN')} people, ${Math.round(pct)}% of sessions${i > 0 ? `, ${Math.round(convs[i] * 100)}% conversion from previous step${isWorst ? ' — biggest drop' : ''}` : ''}`} style={{ marginBottom: i === steps.length - 1 ? 0 : 14 }}>
            <span className="small bold" style={{ whiteSpace: 'nowrap' }}>{s.label}</span>
            <div style={{ position: 'relative', height: 46 }}>
              <div style={{ position: 'absolute', inset: 0, width: on ? `${Math.max(pct, 3.5)}%` : '0%', borderRadius: 11, backgroundImage: grads[Math.min(i, grads.length - 1)], transition: `width .7s cubic-bezier(.2,.8,.25,1) ${i * 90}ms`, boxShadow: 'inset 0 1px 0 rgb(255 255 255/.5), inset 0 -4px 8px rgb(16 24 40/.18), 0 6px 14px rgb(16 24 40/.18)', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', paddingRight: pct >= 12 ? 12 : 0, overflow: 'visible' }}>
                {pct >= 12 && <span className="num" style={{ fontSize: 12.5, fontWeight: 700, color: i === steps.length - 1 ? '#141C29' : '#fff', whiteSpace: 'nowrap' }}>{s.value.toLocaleString('en-IN')} · {Math.round(pct)}%</span>}
              </div>
              {isWorst && <span style={{ position: 'absolute', top: 5, right: 8, fontSize: 9.5, fontWeight: 800, letterSpacing: '.04em', color: '#fff', background: 'rgb(120 40 8/.55)', borderRadius: 5, padding: '2px 6px' }}>▼ BIGGEST DROP</span>}
            </div>
            <span style={{ minWidth: 118 }}>
              {i === 0 ? <span className="caption">100% of sessions</span> : <>
                <span className={`f-chip ${isWorst ? 'bad' : 'good'}`}>{isWorst ? <TrendingDown size={12} /> : <TrendingUp size={12} />}{Math.round(convs[i] * 100)}%</span>
                <span className="caption num" style={{ display: 'block', marginTop: 3 }}>−{(steps[i - 1].value - s.value).toLocaleString('en-IN')} lost</span>
              </>}
            </span>
          </div>
        );
      })}
    </div>
  );
}

export function HBar({ label, value, max, display, color = '#0F766E', delta }: { label: string; value: number; max: number; display: string; color?: string; delta?: ReactNode }) {
  const [on, setOn] = useState(false);
  useEffect(() => { const r = requestAnimationFrame(() => setOn(true)); return () => cancelAnimationFrame(r); }, []);
  return (
    <div style={{ marginBottom: 13 }}>
      <div className="between small" style={{ marginBottom: 5 }}><span>{label}</span><span className="row" style={{ gap: 8 }}><b className="num">{display}</b>{delta}</span></div>
      <div className="progress" style={{ height: 10 }}><i style={{ width: on ? `${(value / max) * 100}%` : 0, background: `linear-gradient(90deg, ${color}CC, ${color})` }} /></div>
    </div>
  );
}

export interface WaterfallSeg { label: string; start: number; end: number; color: string; value: string; chip?: ReactNode; hatch?: boolean }
export function Waterfall({ segs }: { segs: WaterfallSeg[] }) {
  const [on, setOn] = useState(false);
  useEffect(() => { const r = requestAnimationFrame(() => setOn(true)); return () => cancelAnimationFrame(r); }, []);
  const hatchCss = 'repeating-linear-gradient(45deg, rgb(255 255 255/.28) 0 5px, transparent 5px 10px)';
  return (
    <div>
      {segs.map((s, i) => (
        <div key={s.label} style={{ marginBottom: 16 }}>
          <div className="between small" style={{ marginBottom: 6 }}>
            <span className="bold">{s.label} {s.chip}</span>
            <b className="num">{s.value}</b>
          </div>
          <div style={{ position: 'relative', height: 20, background: 'var(--surface2)', borderRadius: 6 }} role="img" aria-label={`${s.label} ${s.value}`}>
            <div style={{ position: 'absolute', top: 0, bottom: 0, left: `${s.start}%`, width: on ? `${s.end - s.start}%` : 0, minWidth: on ? 10 : 0, borderRadius: 6, transition: `width .5s cubic-bezier(.2,.8,.25,1) ${i * 120}ms`, ...(s.hatch ? { backgroundColor: s.color, backgroundImage: hatchCss } : s.color.startsWith('linear') ? { backgroundImage: s.color } : { backgroundColor: s.color }) }} />
            {i < segs.length - 1 && <span style={{ position: 'absolute', top: 2, bottom: 2, left: `${s.end}%`, borderLeft: '2px dashed var(--line-strong)' }} />}
          </div>
        </div>
      ))}
    </div>
  );
}
