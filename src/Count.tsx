import { inr } from './data';
import { useCountUp } from './charts';

export type CountFormat = 'inr' | 'pct' | 'pct2' | 'num' | 'rating' | 'matched';

/** Animated number — counts up on mount and whenever value changes (reduced-motion snaps). */
export function CountVal({ value, format = 'num', suffix }: { value: number; format?: CountFormat; suffix?: string }) {
  const d = useCountUp(value);
  const text = format === 'inr' ? inr(d)
    : format === 'pct' ? `${d.toFixed(1)}%`
    : format === 'pct2' ? `${d.toFixed(2)}%`
    : format === 'rating' ? d.toFixed(1)
    : format === 'matched' ? `${d.toFixed(1)}% matched`
    : Math.round(d).toLocaleString('en-IN');
  return <>{text}{suffix}</>;
}
