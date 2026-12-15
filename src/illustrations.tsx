/* Soft-3D Isometric Vector Illustration System (theme-aware via CSS vars, 1.5px keylines, rounded joins) */

interface IsoProps {
  size?: number;
  className?: string;
}

/** 1. KPI Hero / Finance: Stacked 3D ₹ Rupee Coins */
export function IsoCoins({ size = 48, className = '' }: IsoProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <ellipse cx="32" cy="54" rx="22" ry="6" fill="var(--iso-shadow)" />
      {/* Bottom coin */}
      <path d="M14 43v6c0 3.3 8.1 6 18 6s18-2.7 18-6v-6" fill="var(--accent)" stroke="var(--iso-stroke)" strokeWidth="1.5" strokeLinejoin="round" />
      <ellipse cx="32" cy="43" rx="18" ry="6" fill="var(--amber)" stroke="var(--iso-stroke)" strokeWidth="1.5" />
      {/* Middle coin */}
      <path d="M16 33v6c0 3.1 7.2 5.6 16 5.6s16-2.5 16-5.6v-6" fill="var(--accent)" stroke="var(--iso-stroke)" strokeWidth="1.5" strokeLinejoin="round" />
      <ellipse cx="32" cy="33" rx="16" ry="5.6" fill="var(--amber-bright)" stroke="var(--iso-stroke)" strokeWidth="1.5" />
      {/* Top coin tilted highlight */}
      <path d="M18 22v6c0 3 6.3 5.4 14 5.4s14-2.4 14-5.4v-6" fill="var(--amber)" stroke="var(--iso-stroke)" strokeWidth="1.5" strokeLinejoin="round" />
      <ellipse cx="32" cy="22" rx="14" ry="5.4" fill="var(--chart-hot-a)" stroke="var(--iso-stroke)" strokeWidth="1.5" />
      {/* Crisp ₹ rupee mark on top face */}
      <path d="M28 19.5h8M28 21.8h7M29.5 19.5c2 0 3.5.8 3.5 2.2s-1.5 2.2-3.5 2.2l4 2.6" stroke="var(--ink-on-amber)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      {/* Spark accent */}
      <path d="M51 12v6M48 15h6" stroke="var(--chart-bar-a)" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

/** 2. Orders: 3D Isometric Delivery Box + Route Line */
export function IsoDeliveryBox({ size = 48, className = '' }: IsoProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <ellipse cx="32" cy="54" rx="20" ry="6" fill="var(--iso-shadow)" />
      {/* Top diamond */}
      <polygon points="32,12 52,22 32,32 12,22" fill="var(--iso-top)" stroke="var(--iso-stroke)" strokeWidth="1.5" strokeLinejoin="round" />
      {/* Left face */}
      <polygon points="12,22 32,32 32,52 12,42" fill="var(--iso-left)" stroke="var(--iso-stroke)" strokeWidth="1.5" strokeLinejoin="round" />
      {/* Right shaded face */}
      <polygon points="52,22 32,32 32,52 52,42" fill="var(--iso-right)" stroke="var(--iso-stroke)" strokeWidth="1.5" strokeLinejoin="round" />
      {/* Emerald shipping tape across top + front */}
      <polygon points="22,17 27,14.5 47,24.5 42,27" fill="var(--brand)" opacity=".9" />
      <polygon points="42,27 47,24.5 47,33 42,35.5" fill="var(--brand-d)" />
      {/* Marigold route indicator dot & dashed arc */}
      <path d="M8 14c5-5 12-7 19-6" stroke="var(--amber)" strokeWidth="1.6" strokeDasharray="3 3" strokeLinecap="round" />
      <circle cx="8" cy="14" r="3" fill="var(--amber)" stroke="var(--iso-stroke)" strokeWidth="1.3" />
    </svg>
  );
}

/** 3. Inventory: Isometric Warehouse Shelf & Boxes */
export function IsoShelf({ size = 48, className = '' }: IsoProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <ellipse cx="32" cy="55" rx="23" ry="5.5" fill="var(--iso-shadow)" />
      {/* Back upright pillars */}
      <path d="M14 16v34M34 8v34M50 18v34" stroke="var(--iso-stroke)" strokeWidth="1.5" strokeLinecap="round" />
      {/* Lower shelf deck */}
      <polygon points="34,36 52,45 30,54 12,45" fill="var(--iso-left)" stroke="var(--iso-stroke)" strokeWidth="1.5" strokeLinejoin="round" />
      {/* Upper shelf deck */}
      <polygon points="34,20 52,29 30,38 12,29" fill="var(--iso-top)" stroke="var(--iso-stroke)" strokeWidth="1.5" strokeLinejoin="round" />
      {/* Carton 1 (emerald) on top shelf */}
      <polygon points="30,13 39,17.5 30,22 21,17.5" fill="var(--chart-bar-a)" stroke="var(--iso-stroke)" strokeWidth="1.4" strokeLinejoin="round" />
      <polygon points="21,17.5 30,22 30,31 21,26.5" fill="var(--brand)" stroke="var(--iso-stroke)" strokeWidth="1.4" strokeLinejoin="round" />
      <polygon points="39,17.5 30,22 30,31 39,26.5" fill="var(--brand-d)" stroke="var(--iso-stroke)" strokeWidth="1.4" strokeLinejoin="round" />
      {/* Carton 2 (marigold) on lower shelf */}
      <polygon points="39,32 47,36 39,40 31,36" fill="var(--chart-hot-a)" stroke="var(--iso-stroke)" strokeWidth="1.4" strokeLinejoin="round" />
      <polygon points="31,36 39,40 39,48 31,44" fill="var(--amber)" stroke="var(--iso-stroke)" strokeWidth="1.4" strokeLinejoin="round" />
      <polygon points="47,36 39,40 39,48 47,44" fill="var(--accent)" stroke="var(--iso-stroke)" strokeWidth="1.4" strokeLinejoin="round" />
    </svg>
  );
}

/** 4. Finance: Isometric Wallet + Ledger Coin */
export function IsoWallet({ size = 48, className = '' }: IsoProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <ellipse cx="32" cy="54" rx="21" ry="5.5" fill="var(--iso-shadow)" />
      {/* Wallet back fold */}
      <polygon points="14,24 38,14 52,21 28,31" fill="var(--brand-d)" stroke="var(--iso-stroke)" strokeWidth="1.5" strokeLinejoin="round" />
      {/* Wallet main isometric body */}
      <polygon points="12,25 36,16 52,24 28,33" fill="var(--brand)" stroke="var(--iso-stroke)" strokeWidth="1.5" strokeLinejoin="round" />
      <polygon points="12,25 28,33 28,50 12,42" fill="var(--brand-d)" stroke="var(--iso-stroke)" strokeWidth="1.5" strokeLinejoin="round" />
      <polygon points="52,24 28,33 28,50 52,41" fill="var(--iso-right)" stroke="var(--iso-stroke)" strokeWidth="1.5" strokeLinejoin="round" />
      {/* Clasp flap */}
      <polygon points="42,31 53,27 53,35 42,39" fill="var(--amber)" stroke="var(--iso-stroke)" strokeWidth="1.5" strokeLinejoin="round" />
      <circle cx="46" cy="34" r="1.8" fill="var(--ink-on-amber)" />
      {/* Floating gold coin dropping in */}
      <ellipse cx="31" cy="14" rx="8" ry="4" fill="var(--amber-bright)" stroke="var(--iso-stroke)" strokeWidth="1.5" />
    </svg>
  );
}

/** 5. GST: Isometric Document + Verified Seal */
export function IsoGstSeal({ size = 48, className = '' }: IsoProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <ellipse cx="31" cy="55" rx="19" ry="5" fill="var(--iso-shadow)" />
      {/* Stacked back sheet */}
      <rect x="18" y="10" width="30" height="38" rx="4" fill="var(--iso-left)" stroke="var(--iso-stroke)" strokeWidth="1.5" />
      {/* Front invoice sheet */}
      <rect x="13" y="14" width="30" height="38" rx="4" fill="var(--iso-top)" stroke="var(--iso-stroke)" strokeWidth="1.5" />
      {/* Invoice lines */}
      <path d="M19 23h16M19 29h12M19 35h18M19 41h10" stroke="var(--iso-stroke)" strokeWidth="1.5" strokeLinecap="round" opacity=".55" />
      {/* Emerald 3D verified seal */}
      <circle cx="44" cy="43" r="10.5" fill="var(--brand)" stroke="var(--iso-stroke)" strokeWidth="1.5" />
      <circle cx="44" cy="41.5" r="9.5" fill="var(--chart-bar-a)" opacity=".28" />
      <path d="M40 43l2.8 2.8L48.5 40" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** 6. Marketing / WhatsApp: Stacked 3D Chat Bubbles */
export function IsoChatBubbles({ size = 48, className = '' }: IsoProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <ellipse cx="32" cy="55" rx="20" ry="5" fill="var(--iso-shadow)" />
      {/* Back bubble (marigold tint) */}
      <rect x="22" y="11" width="30" height="22" rx="7" fill="var(--amber-bright)" stroke="var(--iso-stroke)" strokeWidth="1.5" />
      <path d="M29 19h16M29 24h10" stroke="var(--ink-on-amber)" strokeWidth="1.6" strokeLinecap="round" />
      {/* Front bubble (emerald) */}
      <path d="M12 29a7 7 0 0 1 7-7h22a7 7 0 0 1 7 7v11a7 7 0 0 1-7 7H22l-7 5v-5.5A7 7 0 0 1 12 40V29Z" fill="var(--brand)" stroke="var(--iso-stroke)" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M19 32h18M19 37h12" stroke="#fff" strokeWidth="1.7" strokeLinecap="round" />
      {/* Double tick */}
      <path d="M36 41l2 2 4-4M40 41l2 2 4-4" stroke="var(--chart-hot-a)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** 7. Analytics: 3D Isometric Bar-Chart Blocks */
export function IsoAnalyticsBlocks({ size = 48, className = '' }: IsoProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <ellipse cx="32" cy="55" rx="23" ry="5.5" fill="var(--iso-shadow)" />
      {/* Bar 1 (short) */}
      <polygon points="15,35 22,31.5 29,35 22,38.5" fill="var(--iso-top)" stroke="var(--iso-stroke)" strokeWidth="1.4" strokeLinejoin="round" />
      <polygon points="15,35 22,38.5 22,50 15,46.5" fill="var(--iso-left)" stroke="var(--iso-stroke)" strokeWidth="1.4" strokeLinejoin="round" />
      <polygon points="29,35 22,38.5 22,50 29,46.5" fill="var(--iso-right)" stroke="var(--iso-stroke)" strokeWidth="1.4" strokeLinejoin="round" />
      {/* Bar 2 (mid emerald) */}
      <polygon points="26,26 33,22.5 40,26 33,29.5" fill="var(--chart-bar-a)" stroke="var(--iso-stroke)" strokeWidth="1.4" strokeLinejoin="round" />
      <polygon points="26,26 33,29.5 33,50 26,46.5" fill="var(--brand)" stroke="var(--iso-stroke)" strokeWidth="1.4" strokeLinejoin="round" />
      <polygon points="40,26 33,29.5 33,50 40,46.5" fill="var(--brand-d)" stroke="var(--iso-stroke)" strokeWidth="1.4" strokeLinejoin="round" />
      {/* Bar 3 (tall marigold peak) */}
      <polygon points="37,15 44,11.5 51,15 44,18.5" fill="var(--chart-hot-a)" stroke="var(--iso-stroke)" strokeWidth="1.4" strokeLinejoin="round" />
      <polygon points="37,15 44,18.5 44,50 37,46.5" fill="var(--amber)" stroke="var(--iso-stroke)" strokeWidth="1.4" strokeLinejoin="round" />
      <polygon points="51,15 44,18.5 44,50 51,46.5" fill="var(--accent)" stroke="var(--iso-stroke)" strokeWidth="1.4" strokeLinejoin="round" />
    </svg>
  );
}

/** 8. Shipping: 3D Isometric Truck + Route Path */
export function IsoTruckRoute({ size = 48, className = '' }: IsoProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <ellipse cx="33" cy="54" rx="23" ry="5.5" fill="var(--iso-shadow)" />
      {/* Route dashed curve */}
      <path d="M8 48c7 4 14 5 22 4" stroke="var(--amber)" strokeWidth="1.7" strokeDasharray="3 3" strokeLinecap="round" />
      {/* Cargo container */}
      <polygon points="13,22 33,13 46,19 26,28" fill="var(--iso-top)" stroke="var(--iso-stroke)" strokeWidth="1.5" strokeLinejoin="round" />
      <polygon points="13,22 26,28 26,45 13,39" fill="var(--iso-left)" stroke="var(--iso-stroke)" strokeWidth="1.5" strokeLinejoin="round" />
      <polygon points="46,19 26,28 26,45 46,36" fill="var(--iso-right)" stroke="var(--iso-stroke)" strokeWidth="1.5" strokeLinejoin="round" />
      {/* Cab (emerald) */}
      <polygon points="36,27 46,23 54,27 44,31" fill="var(--chart-bar-a)" stroke="var(--iso-stroke)" strokeWidth="1.5" strokeLinejoin="round" />
      <polygon points="36,27 44,31 44,44 36,40" fill="var(--brand)" stroke="var(--iso-stroke)" strokeWidth="1.5" strokeLinejoin="round" />
      <polygon points="54,27 44,31 44,44 54,40" fill="var(--brand-d)" stroke="var(--iso-stroke)" strokeWidth="1.5" strokeLinejoin="round" />
      {/* Wheels */}
      <circle cx="23" cy="45" r="4" fill="var(--sidebar)" stroke="var(--iso-stroke)" strokeWidth="1.5" />
      <circle cx="46" cy="43" r="4" fill="var(--sidebar)" stroke="var(--iso-stroke)" strokeWidth="1.5" />
    </svg>
  );
}

/** 9. Reviews: 3D Faceted Star Cluster */
export function IsoStarCluster({ size = 48, className = '' }: IsoProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <ellipse cx="32" cy="54" rx="18" ry="5" fill="var(--iso-shadow)" />
      {/* Main 3D faceted star */}
      <path d="M32 10l6.2 12.8L52 24.8l-10 9.8 2.4 13.8L32 41.8l-12.4 6.6L22 34.6l-10-9.8 13.8-2L32 10Z" fill="var(--amber)" stroke="var(--iso-stroke)" strokeWidth="1.5" strokeLinejoin="round" />
      {/* Bright top-left facet */}
      <path d="M32 10l-6.2 12.8L12 24.8l10 9.8 10-5.6V10Z" fill="var(--chart-hot-a)" opacity=".7" />
      {/* Supporting emerald mini star */}
      <path d="M51 10l2.1 4.2 4.6.7-3.3 3.2.8 4.6-4.2-2.2-4.2 2.2.8-4.6-3.3-3.2 4.6-.7L51 10Z" fill="var(--chart-bar-a)" stroke="var(--iso-stroke)" strokeWidth="1.3" strokeLinejoin="round" />
    </svg>
  );
}

/** 10. Login Brand Panel: Floating Isometric Dashboard Planes */
export function IsoDashboardPlanes({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 280 132" fill="none" className={className} style={{ width: '100%', maxWidth: 280, height: 'auto', display: 'block' }} aria-hidden="true">
      {/* Ground glow ellipse */}
      <ellipse cx="140" cy="118" rx="108" ry="12" fill="rgb(0 0 0 / .28)" />
      {/* Base navy dashboard plane */}
      <polygon points="140,26 250,62 140,104 30,68" fill="#132B4A" stroke="#33557D" strokeWidth="1.5" strokeLinejoin="round" />
      {/* Inset chart panel plane */}
      <polygon points="132,38 206,62 132,90 58,66" fill="#0E223D" stroke="#2A4A70" strokeWidth="1.2" strokeLinejoin="round" />
      {/* Isometric rising revenue path */}
      <polyline points="80,68 104,61 124,66 150,53 182,59" stroke="#2DD4BF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="182" cy="59" r="3.5" fill="#F5A524" stroke="#fff" strokeWidth="1.5" />
      {/* Floating emerald KPI plane (top-left) */}
      <polygon points="82,12 136,29 88,48 34,31" fill="#0E7C66" stroke="#2DD4BF" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M62 27l24 8M62 33l16 5" stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity=".9" />
      {/* Floating marigold order badge plane (top-right) */}
      <polygon points="204,20 250,35 212,50 166,35" fill="#F5A524" stroke="#FCD34D" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M192 33l20 6" stroke="#141C29" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

/** 12. Products: 3D Isometric Product Carton + Price Tag */
export function IsoProductBox({ size = 48, className = '' }: IsoProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <ellipse cx="32" cy="54" rx="20" ry="5.5" fill="var(--iso-shadow)" />
      {/* Isometric product box */}
      <polygon points="30,14 48,23 30,32 12,23" fill="var(--iso-top)" stroke="var(--iso-stroke)" strokeWidth="1.5" strokeLinejoin="round" />
      <polygon points="12,23 30,32 30,50 12,41" fill="var(--iso-left)" stroke="var(--iso-stroke)" strokeWidth="1.5" strokeLinejoin="round" />
      <polygon points="48,23 30,32 30,50 48,41" fill="var(--iso-right)" stroke="var(--iso-stroke)" strokeWidth="1.5" strokeLinejoin="round" />
      {/* Front brand label */}
      <polygon points="16,29 26,34 26,43 16,38" fill="var(--brand)" stroke="var(--iso-stroke)" strokeWidth="1.2" strokeLinejoin="round" />
      {/* Floating 3D price tag */}
      <polygon points="40,10 54,17 48,29 34,22" fill="var(--amber)" stroke="var(--iso-stroke)" strokeWidth="1.4" strokeLinejoin="round" />
      <circle cx="46" cy="17" r="2" fill="var(--ink-on-amber)" />
    </svg>
  );
}

/** 13. Customers: 3D Isometric Customer Profile Cards + VIP Crown Dot */
export function IsoCustomers({ size = 48, className = '' }: IsoProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <ellipse cx="32" cy="54" rx="21" ry="5.5" fill="var(--iso-shadow)" />
      {/* Back isometric profile tile */}
      <polygon points="36,12 54,21 36,30 18,21" fill="var(--iso-right)" stroke="var(--iso-stroke)" strokeWidth="1.4" strokeLinejoin="round" />
      <polygon points="18,21 36,30 36,44 18,35" fill="var(--iso-left)" stroke="var(--iso-stroke)" strokeWidth="1.4" strokeLinejoin="round" />
      {/* Front isometric customer card */}
      <polygon points="28,18 48,28 28,38 8,28" fill="var(--iso-top)" stroke="var(--iso-stroke)" strokeWidth="1.5" strokeLinejoin="round" />
      <polygon points="8,28 28,38 28,52 8,42" fill="var(--brand)" stroke="var(--iso-stroke)" strokeWidth="1.5" strokeLinejoin="round" />
      <polygon points="48,28 28,38 28,52 48,42" fill="var(--brand-d)" stroke="var(--iso-stroke)" strokeWidth="1.5" strokeLinejoin="round" />
      {/* Avatar & lines on top */}
      <ellipse cx="24" cy="27" rx="5.5" ry="3.2" fill="var(--amber)" stroke="var(--iso-stroke)" strokeWidth="1.3" />
      <path d="M31 27l8 4M20 33l10 5" stroke="var(--iso-stroke)" strokeWidth="1.5" strokeLinecap="round" />
      {/* VIP Gold star */}
      <circle cx="48" cy="14" r="4" fill="var(--amber-bright)" stroke="var(--iso-stroke)" strokeWidth="1.4" />
    </svg>
  );
}

/** 14. Automations: 3D Isometric Lightning Bolt + Trigger Node */
export function IsoLightning({ size = 48, className = '' }: IsoProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <ellipse cx="32" cy="54" rx="19" ry="5.5" fill="var(--iso-shadow)" />
      {/* Isometric base pad */}
      <polygon points="32,26 52,36 32,46 12,36" fill="var(--iso-top)" stroke="var(--iso-stroke)" strokeWidth="1.5" strokeLinejoin="round" />
      <polygon points="12,36 32,46 32,51 12,41" fill="var(--iso-left)" stroke="var(--iso-stroke)" strokeWidth="1.5" strokeLinejoin="round" />
      <polygon points="52,36 32,46 32,51 52,41" fill="var(--iso-right)" stroke="var(--iso-stroke)" strokeWidth="1.5" strokeLinejoin="round" />
      {/* 3D Amber Bolt */}
      <path d="M35 8L19 30h12l-3 14 17-22H33l2-14Z" fill="var(--amber)" stroke="var(--iso-stroke)" strokeWidth="1.5" strokeLinejoin="round" />
      <circle cx="50" cy="16" r="3.5" fill="var(--chart-bar-a)" stroke="var(--iso-stroke)" strokeWidth="1.3" />
    </svg>
  );
}

/** 15. Channels: 3D Isometric Storefront + Synced Nodes */
export function IsoChannels({ size = 48, className = '' }: IsoProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <ellipse cx="32" cy="54" rx="21" ry="5.5" fill="var(--iso-shadow)" />
      {/* Storefront isometric body */}
      <polygon points="32,16 50,25 32,34 14,25" fill="var(--brand)" stroke="var(--iso-stroke)" strokeWidth="1.5" strokeLinejoin="round" />
      <polygon points="14,25 32,34 32,50 14,41" fill="var(--iso-left)" stroke="var(--iso-stroke)" strokeWidth="1.5" strokeLinejoin="round" />
      <polygon points="50,25 32,34 32,50 50,41" fill="var(--iso-right)" stroke="var(--iso-stroke)" strokeWidth="1.5" strokeLinejoin="round" />
      {/* Awning stripes */}
      <polygon points="22,20 27,17.5 45,26.5 40,29" fill="var(--amber)" stroke="var(--iso-stroke)" strokeWidth="1.2" strokeLinejoin="round" />
      {/* Store window */}
      <polygon points="36,35 46,30 46,40 36,45" fill="var(--chart-bar-a)" stroke="var(--iso-stroke)" strokeWidth="1.2" strokeLinejoin="round" />
      {/* Orbiting sync nodes */}
      <circle cx="11" cy="16" r="3.2" fill="var(--amber-bright)" stroke="var(--iso-stroke)" strokeWidth="1.3" />
      <circle cx="53" cy="16" r="3.2" fill="var(--chart-bar-a)" stroke="var(--iso-stroke)" strokeWidth="1.3" />
    </svg>
  );
}

/** 16. Help & Support: 3D Isometric Lifebuoy + Chat Dot */
export function IsoLifebuoy({ size = 48, className = '' }: IsoProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <ellipse cx="32" cy="54" rx="20" ry="5.5" fill="var(--iso-shadow)" />
      {/* Outer ring */}
      <ellipse cx="32" cy="31" rx="20" ry="16" fill="var(--iso-top)" stroke="var(--iso-stroke)" strokeWidth="1.6" />
      <ellipse cx="32" cy="31" rx="9" ry="7" fill="var(--bg)" stroke="var(--iso-stroke)" strokeWidth="1.6" />
      {/* 4 Brand & Amber quadrant bands */}
      <path d="M26 16l3 7M38 16l-3 7M26 46l3-7M38 46l-3-7" stroke="var(--brand)" strokeWidth="4.2" strokeLinecap="round" />
      <path d="M13 28l8 2M51 28l-8 2" stroke="var(--amber)" strokeWidth="4.2" strokeLinecap="round" />
      <circle cx="49" cy="14" r="4" fill="var(--brand)" stroke="var(--iso-stroke)" strokeWidth="1.3" />
    </svg>
  );
}

/** 17. Notifications: 3D Isometric Bell + Live Dot */
export function IsoBell({ size = 48, className = '' }: IsoProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <ellipse cx="32" cy="54" rx="18" ry="5" fill="var(--iso-shadow)" />
      <path d="M32 13c-9 0-15 6.8-15 16 0 7.2-3.2 10.5-4.5 12h39c-1.3-1.5-4.5-4.8-4.5-12 0-9.2-6-16-15-16Z" fill="var(--iso-top)" stroke="var(--iso-stroke)" strokeWidth="1.5" strokeLinejoin="round" />
      <ellipse cx="32" cy="41" rx="19.5" ry="4" fill="var(--iso-left)" stroke="var(--iso-stroke)" strokeWidth="1.5" />
      <circle cx="32" cy="47" r="4.2" fill="var(--amber)" stroke="var(--iso-stroke)" strokeWidth="1.4" />
      <circle cx="47" cy="16" r="5" fill="var(--danger)" stroke="var(--iso-stroke)" strokeWidth="1.4" />
    </svg>
  );
}

/** 18. Dashboard Overview: 3D Isometric Command Board */
export function IsoDashboardBadge({ size = 48, className = '' }: IsoProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <ellipse cx="32" cy="54" rx="21" ry="5.5" fill="var(--iso-shadow)" />
      {/* Base board */}
      <polygon points="32,14 54,25 32,36 10,25" fill="var(--iso-top)" stroke="var(--iso-stroke)" strokeWidth="1.5" strokeLinejoin="round" />
      <polygon points="10,25 32,36 32,48 10,37" fill="var(--iso-left)" stroke="var(--iso-stroke)" strokeWidth="1.5" strokeLinejoin="round" />
      <polygon points="54,25 32,36 32,48 54,37" fill="var(--iso-right)" stroke="var(--iso-stroke)" strokeWidth="1.5" strokeLinejoin="round" />
      {/* Rising mini bars on top face */}
      <polygon points="22,22 27,24.5 22,27 17,24.5" fill="var(--brand)" stroke="var(--iso-stroke)" strokeWidth="1.2" strokeLinejoin="round" />
      <polygon points="32,18 37,20.5 32,23 27,20.5" fill="var(--chart-bar-a)" stroke="var(--iso-stroke)" strokeWidth="1.2" strokeLinejoin="round" />
      <polygon points="41,22 46,24.5 41,27 36,24.5" fill="var(--amber)" stroke="var(--iso-stroke)" strokeWidth="1.2" strokeLinejoin="round" />
    </svg>
  );
}

/** 11. Full Isometric Empty-State Scenes */
export function EmptyScene({ kind = 'orders' }: { kind?: 'orders' | 'products' | 'customers' | 'rto' | 'search' }) {
  return (
    <svg width="164" height="104" viewBox="0 0 180 110" fill="none" style={{ margin: '0 auto 12px', display: 'block' }} aria-hidden="true">
      <ellipse cx="90" cy="96" rx="64" ry="10" fill="var(--iso-shadow)" />
      {/* Isometric platform */}
      <polygon points="90,46 146,68 90,90 34,68" fill="var(--surface2)" stroke="var(--line-strong)" strokeWidth="1.5" strokeLinejoin="round" />
      {kind === 'rto' ? (
        <>
          <circle cx="90" cy="52" r="22" fill="var(--success-bg)" stroke="var(--success)" strokeWidth="1.5" />
          <path d="M80 52l7 7 14-14" stroke="var(--success)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        </>
      ) : kind === 'search' ? (
        <>
          <circle cx="84" cy="46" r="18" fill="var(--iso-top)" stroke="var(--iso-stroke)" strokeWidth="1.6" />
          <circle cx="84" cy="46" r="11" fill="var(--surface2)" stroke="var(--brand)" strokeWidth="1.5" />
          <path d="M98 59l14 13" stroke="var(--brand)" strokeWidth="3.5" strokeLinecap="round" />
        </>
      ) : (
        <>
          {/* Open isometric parcel */}
          <polygon points="90,26 118,38 90,50 62,38" fill="var(--iso-top)" stroke="var(--iso-stroke)" strokeWidth="1.5" strokeLinejoin="round" />
          <polygon points="62,38 90,50 90,74 62,62" fill="var(--iso-left)" stroke="var(--iso-stroke)" strokeWidth="1.5" strokeLinejoin="round" />
          <polygon points="118,38 90,50 90,74 118,62" fill="var(--iso-right)" stroke="var(--iso-stroke)" strokeWidth="1.5" strokeLinejoin="round" />
          {/* Open flaps */}
          <polygon points="62,38 50,28 78,16 90,26" fill="var(--brand-bg)" stroke="var(--brand)" strokeWidth="1.4" strokeLinejoin="round" />
          <polygon points="118,38 130,28 102,16 90,26" fill="var(--warn-bg)" stroke="var(--amber)" strokeWidth="1.4" strokeLinejoin="round" />
        </>
      )}
    </svg>
  );
}
