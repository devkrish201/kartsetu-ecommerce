import type { ComponentType, ReactNode } from 'react';
import {
  AlertTriangle, Clock, ImageIcon, MapPin, MessageCircle, Package, Percent, Pencil,
  RefreshCw, RotateCcw, ShieldCheck, Store, Tag, TrendingUp, type IconProps,
} from './icons';
import {
  IsoAnalyticsBlocks, IsoChatBubbles, IsoCoins, IsoCustomers, IsoDeliveryBox, IsoGstSeal,
  IsoLifebuoy, IsoProductBox, IsoShelf, IsoStarCluster, IsoTruckRoute, IsoWallet,
} from './illustrations';
import './StatArt.css';

export type StatKind =
  | 'revenue' | 'orders' | 'conversion' | 'aov'
  | 'refunds' | 'fees' | 'recon'
  | 'stock' | 'reserved' | 'dead'
  | 'active' | 'lowStock' | 'drafts' | 'totalSkus'
  | 'codes' | 'read'
  | 'carriers' | 'pincodes' | 'rto'
  | 'tickets' | 'reply' | 'hours'
  | 'store' | 'gstin' | 'team' | 'api'
  | 'rating' | 'photos'
  | 'bestDay' | 'topState' | 'repeat';

const CAPSULES: Partial<Record<StatKind, { icon: ComponentType<IconProps>; bg: string; fg: string }>> = {
  refunds: { icon: RotateCcw, bg: 'var(--danger-bg)', fg: 'var(--danger)' },
  fees: { icon: Percent, bg: 'var(--warn-bg)', fg: 'var(--warn)' },
  reserved: { icon: Package, bg: 'var(--info-bg)', fg: 'var(--info)' },
  dead: { icon: Package, bg: 'var(--surface2)', fg: 'var(--ink3)' },
  lowStock: { icon: AlertTriangle, bg: 'var(--warn-bg)', fg: 'var(--warn)' },
  drafts: { icon: Pencil, bg: 'var(--surface2)', fg: 'var(--ink3)' },
  codes: { icon: Tag, bg: 'var(--success-bg)', fg: 'var(--success)' },
  pincodes: { icon: MapPin, bg: 'var(--info-bg)', fg: 'var(--info)' },
  rto: { icon: RotateCcw, bg: 'var(--violet-bg)', fg: 'var(--violet)' },
  reply: { icon: MessageCircle, bg: 'var(--success-bg)', fg: 'var(--success)' },
  hours: { icon: Clock, bg: 'var(--warn-bg)', fg: 'var(--warn)' },
  store: { icon: Store, bg: 'var(--brand-bg)', fg: 'var(--brand-d)' },
  api: { icon: ShieldCheck, bg: 'var(--info-bg)', fg: 'var(--info)' },
  photos: { icon: ImageIcon, bg: 'var(--warn-bg)', fg: 'var(--warn)' },
  bestDay: { icon: TrendingUp, bg: 'var(--warn-bg)', fg: 'var(--warn)' },
  topState: { icon: MapPin, bg: 'var(--brand-bg)', fg: 'var(--brand-d)' },
  repeat: { icon: RefreshCw, bg: 'var(--success-bg)', fg: 'var(--success)' },
};

/** Themed 3D-vector art for a stat card — the illustration matches what the number means.
 *  Decorative (aria-hidden): the adjacent label/value text carries the meaning. */
export function StatArt({ kind, size = 30 }: { kind: StatKind; size?: number }) {
  const isoMap: Partial<Record<StatKind, ReactNode>> = {
    revenue: <IsoCoins size={size} />,
    orders: <IsoDeliveryBox size={size} />,
    conversion: <IsoAnalyticsBlocks size={size} />,
    aov: <IsoWallet size={size} />,
    recon: <IsoGstSeal size={size} />,
    stock: <IsoShelf size={size} />,
    active: <IsoProductBox size={size} />,
    totalSkus: <IsoShelf size={size} />,
    read: <IsoChatBubbles size={size} />,
    carriers: <IsoTruckRoute size={size} />,
    tickets: <IsoLifebuoy size={size} />,
    gstin: <IsoGstSeal size={size} />,
    team: <IsoCustomers size={size} />,
    rating: <IsoStarCluster size={size} />,
  };
  const iso = isoMap[kind];
  if (iso) return <span className="stat-art" aria-hidden="true">{iso}</span>;
  const cap = CAPSULES[kind];
  if (!cap) return null;
  const Icon = cap.icon;
  return (
    <span className="stat-art stat-art-ic" aria-hidden="true" style={{ width: size - 2, height: size - 2, background: cap.bg, color: cap.fg }}>
      <Icon size={size - 12} strokeWidth={2} />
    </span>
  );
}
