import type { SVGProps } from 'react';

export interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number;
  strokeWidth?: number;
}

const Base = ({ size = 18, strokeWidth = 1.75, children, ...rest }: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    {...rest}
  >
    {children}
  </svg>
);

/* ---------------- Navigation & Workspace ---------------- */
export const LayoutGrid = (p: IconProps) => (
  <Base {...p}>
    <rect x="3" y="3" width="8" height="8" rx="2.2" fill="currentColor" fillOpacity="0.16" />
    <rect x="13" y="3" width="8" height="8" rx="2.2" />
    <rect x="3" y="13" width="8" height="8" rx="2.2" />
    <rect x="13" y="13" width="8" height="8" rx="2.2" fill="currentColor" fillOpacity="0.16" />
  </Base>
);

export const ShoppingBag = (p: IconProps) => (
  <Base {...p}>
    <path d="M5 8.5h14l-1.1 11.2a2 2 0 0 1-2 1.8H8.1a2 2 0 0 1-2-1.8L5 8.5Z" fill="currentColor" fillOpacity="0.14" />
    <path d="M5 8.5h14l-1.1 11.2a2 2 0 0 1-2 1.8H8.1a2 2 0 0 1-2-1.8L5 8.5Z" />
    <path d="M9 8.5V6.2a3 3 0 0 1 6 0v2.3" />
    <path d="M9.5 13h5" />
  </Base>
);

export const Package = (p: IconProps) => (
  <Base {...p}>
    <path d="M12 2.8 20 7.2v9.6l-8 4.4-8-4.4V7.2l8-4.4Z" fill="currentColor" fillOpacity="0.13" />
    <path d="M12 2.8 20 7.2v9.6l-8 4.4-8-4.4V7.2l8-4.4Z" />
    <path d="M4 7.2 12 11.6l8-4.4" />
    <path d="M12 11.6v9.6" />
    <path d="m8.2 4.9 7.8 4.4" />
  </Base>
);

export const Boxes = (p: IconProps) => (
  <Base {...p}>
    <path d="M8.5 3.5 12 5.4v4.1l-3.5 1.9L5 9.5V5.4l3.5-1.9Z" fill="currentColor" fillOpacity="0.15" />
    <path d="M16 12.2 19.5 14v4.1L16 20l-3.5-1.9V14l3.5-1.8Z" fill="currentColor" fillOpacity="0.15" />
    <path d="M8.5 3.5 12 5.4v4.1l-3.5 1.9L5 9.5V5.4l3.5-1.9Z" />
    <path d="M5 5.4 8.5 7.3 12 5.4M8.5 7.3v4.1" />
    <path d="M8 12.2 11.5 14v4.1L8 20l-3.5-1.9V14L8 12.2Z" />
    <path d="M4.5 14 8 15.9 11.5 14M8 15.9V20" />
    <path d="M16 12.2 19.5 14v4.1L16 20l-3.5-1.9V14l3.5-1.8Z" />
    <path d="M12.5 14 16 15.9 19.5 14M16 15.9V20" />
  </Base>
);

export const Users = (p: IconProps) => (
  <Base {...p}>
    <circle cx="9.2" cy="7.5" r="3.4" fill="currentColor" fillOpacity="0.15" />
    <path d="M3.2 19.5a6 6 0 0 1 12 0" fill="currentColor" fillOpacity="0.12" />
    <circle cx="9.2" cy="7.5" r="3.4" />
    <path d="M3.2 19.5a6 6 0 0 1 12 0" />
    <path d="M16.2 5.2a2.8 2.8 0 0 1 0 5.4" />
    <path d="M17.5 14.2a4.6 4.6 0 0 1 3.3 5.3" />
  </Base>
);

export const Megaphone = (p: IconProps) => (
  <Base {...p}>
    <path d="M4 10.2h3.4l9.8-4.4v12.4l-9.8-4.4H4a1.5 1.5 0 0 1-1.5-1.5v-.6A1.5 1.5 0 0 1 4 10.2Z" fill="currentColor" fillOpacity="0.14" />
    <path d="M4 10.2h3.4l9.8-4.4v12.4l-9.8-4.4H4a1.5 1.5 0 0 1-1.5-1.5v-.6A1.5 1.5 0 0 1 4 10.2Z" />
    <path d="M7.5 13.8 9 19.5h2.4l-1.2-5.1" />
    <path d="M20 9.6a3.4 3.4 0 0 1 0 4.8" />
  </Base>
);

export const Star = ({ fill, ...p }: IconProps) => (
  <Base {...p}>
    <path
      d="m12 3 2.65 5.4 5.95.86-4.3 4.2 1.02 5.93L12 16.58l-5.32 2.81 1.02-5.93-4.3-4.2 5.95-.86L12 3Z"
      fill={fill || 'currentColor'}
      fillOpacity={fill && fill !== 'none' ? 1 : 0.14}
    />
  </Base>
);

export const Zap = (p: IconProps) => (
  <Base {...p}>
    <path d="M13.2 2.6 4.8 13h6.4l-1 8.4L19.2 11h-6.4l.4-8.4Z" fill="currentColor" fillOpacity="0.16" />
    <path d="M13.2 2.6 4.8 13h6.4l-1 8.4L19.2 11h-6.4l.4-8.4Z" />
  </Base>
);

export const Wallet = (p: IconProps) => (
  <Base {...p}>
    <rect x="3" y="6.2" width="18" height="13.8" rx="2.6" fill="currentColor" fillOpacity="0.13" />
    <rect x="3" y="6.2" width="18" height="13.8" rx="2.6" />
    <path d="M5 6.2V4.8A1.8 1.8 0 0 1 6.8 3h10.4A1.8 1.8 0 0 1 19 4.8v1.4" />
    <path d="M15.5 11.4H21v3.8h-5.5a1.9 1.9 0 0 1 0-3.8Z" fill="currentColor" fillOpacity="0.18" />
    <circle cx="16.4" cy="13.3" r="0.8" fill="currentColor" stroke="none" />
  </Base>
);

export const BarChart3 = (p: IconProps) => (
  <Base {...p}>
    <rect x="4" y="13" width="3.6" height="7" rx="1.1" fill="currentColor" fillOpacity="0.16" />
    <rect x="10.2" y="8" width="3.6" height="12" rx="1.1" fill="currentColor" fillOpacity="0.16" />
    <rect x="16.4" y="4" width="3.6" height="16" rx="1.1" fill="currentColor" fillOpacity="0.24" />
    <rect x="4" y="13" width="3.6" height="7" rx="1.1" />
    <rect x="10.2" y="8" width="3.6" height="12" rx="1.1" />
    <rect x="16.4" y="4" width="3.6" height="16" rx="1.1" />
  </Base>
);

export const Store = (p: IconProps) => (
  <Base {...p}>
    <path d="M3.6 9.5h16.8v9.8a1.5 1.5 0 0 1-1.5 1.5H5.1a1.5 1.5 0 0 1-1.5-1.5V9.5Z" fill="currentColor" fillOpacity="0.12" />
    <path d="M2.8 9.2 4.6 4h14.8l1.8 5.2a2.5 2.5 0 0 1-4.8.6 2.5 2.5 0 0 1-4.4 0 2.5 2.5 0 0 1-4.4 0 2.5 2.5 0 0 1-4.8-.6Z" fill="currentColor" fillOpacity="0.16" />
    <path d="M4.2 11.4v7.9a1.5 1.5 0 0 0 1.5 1.5h12.6a1.5 1.5 0 0 0 1.5-1.5v-7.9" />
    <path d="M9.5 20.8v-5.2a2.5 2.5 0 0 1 5 0v5.2" />
  </Base>
);

export const Truck = (p: IconProps) => (
  <Base {...p}>
    <rect x="2.5" y="5.5" width="11.5" height="10.5" rx="1.6" fill="currentColor" fillOpacity="0.14" />
    <path d="M14 9h4.2l3.3 3.4V16H14V9Z" fill="currentColor" fillOpacity="0.18" />
    <rect x="2.5" y="5.5" width="11.5" height="10.5" rx="1.6" />
    <path d="M14 9h4.2l3.3 3.4V16H14V9Z" />
    <circle cx="7" cy="17.5" r="2.1" fill="currentColor" fillOpacity="0.18" />
    <circle cx="17.5" cy="17.5" r="2.1" fill="currentColor" fillOpacity="0.18" />
  </Base>
);

export const Settings = (p: IconProps) => (
  <Base {...p}>
    <circle cx="12" cy="12" r="3.1" fill="currentColor" fillOpacity="0.18" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.08a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.08a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" />
  </Base>
);

export const LifeBuoy = (p: IconProps) => (
  <Base {...p}>
    <circle cx="12" cy="12" r="9" fill="currentColor" fillOpacity="0.12" />
    <circle cx="12" cy="12" r="9" />
    <circle cx="12" cy="12" r="3.8" />
    <path d="m6.2 6.2 3.1 3.1M14.7 14.7l3.1 3.1M17.8 6.2l-3.1 3.1M9.3 14.7l-3.1 3.1" />
  </Base>
);

export const Menu = (p: IconProps) => (
  <Base {...p}>
    <path d="M4 6.5h16M4 12h12M4 17.5h16" />
  </Base>
);

export const Globe = (p: IconProps) => (
  <Base {...p}>
    <circle cx="12" cy="12" r="9" fill="currentColor" fillOpacity="0.12" />
    <circle cx="12" cy="12" r="9" />
    <ellipse cx="12" cy="12" rx="3.8" ry="9" />
    <path d="M3.5 9.5h17M3.5 14.5h17" />
  </Base>
);

/* ---------------- Arrows, Chevrons & Sort ---------------- */
export const ArrowLeft = (p: IconProps) => (
  <Base {...p}>
    <circle cx="12" cy="12" r="9" fill="currentColor" fillOpacity="0.12" stroke="none" />
    <path d="M18 12H6m5.5-5.5L6 12l5.5 5.5" />
  </Base>
);

export const ArrowRight = (p: IconProps) => (
  <Base {...p}>
    <circle cx="12" cy="12" r="9" fill="currentColor" fillOpacity="0.12" stroke="none" />
    <path d="M6 12h12m-5.5-5.5L18 12l-5.5 5.5" />
  </Base>
);

export const ArrowUp = (p: IconProps) => (
  <Base {...p}>
    <circle cx="12" cy="12" r="9" fill="currentColor" fillOpacity="0.12" stroke="none" />
    <path d="M12 18V6m-5 5 5-5 5 5" />
  </Base>
);

export const ArrowDown = (p: IconProps) => (
  <Base {...p}>
    <circle cx="12" cy="12" r="9" fill="currentColor" fillOpacity="0.12" stroke="none" />
    <path d="M12 6v12m-5-5 5 5 5-5" />
  </Base>
);

export const ArrowUpDown = (p: IconProps) => (
  <Base {...p}>
    <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" fill="currentColor" fillOpacity="0.10" stroke="none" />
    <path d="m7.5 9 3-3 3 3M10.5 6v12" />
    <path d="m16.5 15-3 3-3-3M13.5 18V6" opacity="0.65" />
  </Base>
);

export const ArrowUpRight = (p: IconProps) => (
  <Base {...p}>
    <rect x="4" y="4" width="16" height="16" rx="4" fill="currentColor" fillOpacity="0.12" stroke="none" />
    <path d="M7.5 16.5 16.5 7.5M9.5 7.5h7v7" />
  </Base>
);

export const ArrowDownRight = (p: IconProps) => (
  <Base {...p}>
    <rect x="4" y="4" width="16" height="16" rx="4" fill="currentColor" fillOpacity="0.12" stroke="none" />
    <path d="M7.5 7.5 16.5 16.5M16.5 9.5v7h-7" />
  </Base>
);

export const ChevronLeft = (p: IconProps) => (
  <Base {...p}>
    <rect x="4" y="4" width="16" height="16" rx="4.5" fill="currentColor" fillOpacity="0.12" stroke="none" />
    <path d="m14.2 17-5-5 5-5" />
  </Base>
);

export const ChevronRight = (p: IconProps) => (
  <Base {...p}>
    <rect x="4" y="4" width="16" height="16" rx="4.5" fill="currentColor" fillOpacity="0.12" stroke="none" />
    <path d="m9.8 7 5 5-5 5" />
  </Base>
);

export const ChevronDown = (p: IconProps) => (
  <Base {...p}>
    <rect x="4" y="4" width="16" height="16" rx="4.5" fill="currentColor" fillOpacity="0.12" stroke="none" />
    <path d="m7 9.8 5 5 5-5" />
  </Base>
);

/* ---------------- Actions & Commerce ---------------- */
export const Search = (p: IconProps) => (
  <Base {...p}>
    <circle cx="10.8" cy="10.8" r="6.8" fill="currentColor" fillOpacity="0.16" />
    <circle cx="10.8" cy="10.8" r="6.8" />
    <path d="m20.2 20.2-4.3-4.3" />
  </Base>
);

export const Plus = (p: IconProps) => (
  <Base {...p}>
    <rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="currentColor" fillOpacity="0.16" stroke="none" />
    <path d="M12 6.5v11M6.5 12h11" />
  </Base>
);

export const Download = (p: IconProps) => (
  <Base {...p}>
    <rect x="4.5" y="14" width="15" height="6" rx="2" fill="currentColor" fillOpacity="0.16" stroke="none" />
    <path d="M12 4v10.5m0 0-4-4m4 4 4-4" />
    <path d="M4.5 15.5v2.2A2.3 2.3 0 0 0 6.8 20h10.4a2.3 2.3 0 0 0 2.3-2.3v-2.2" />
  </Base>
);

export const Upload = (p: IconProps) => (
  <Base {...p}>
    <rect x="4.5" y="14" width="15" height="6" rx="2" fill="currentColor" fillOpacity="0.16" stroke="none" />
    <path d="M12 14.5V4m0 0-4 4m4-4 4 4" />
    <path d="M4.5 15.5v2.2A2.3 2.3 0 0 0 6.8 20h10.4a2.3 2.3 0 0 0 2.3-2.3v-2.2" />
  </Base>
);

export const Printer = (p: IconProps) => (
  <Base {...p}>
    <path d="M7 8V3.8h10V8" />
    <rect x="3.5" y="8" width="17" height="8" rx="2" fill="currentColor" fillOpacity="0.14" />
    <rect x="3.5" y="8" width="17" height="8" rx="2" />
    <rect x="7" y="13.5" width="10" height="6.7" rx="1.2" fill="var(--surface, #fff)" />
    <rect x="7" y="13.5" width="10" height="6.7" rx="1.2" />
    <path d="M9.5 16.8h5" />
  </Base>
);

export const Copy = (p: IconProps) => (
  <Base {...p}>
    <rect x="8.5" y="8.5" width="11.5" height="11.5" rx="2.2" fill="currentColor" fillOpacity="0.14" />
    <rect x="8.5" y="8.5" width="11.5" height="11.5" rx="2.2" />
    <path d="M15.5 8.5V6.2A2.2 2.2 0 0 0 13.3 4H6.2A2.2 2.2 0 0 0 4 6.2v7.1a2.2 2.2 0 0 0 2.2 2.2h2.3" />
  </Base>
);

export const Pencil = (p: IconProps) => (
  <Base {...p}>
    <path d="m14.8 5.2 4 4L8.6 19.4 4 20l.6-4.6L14.8 5.2Z" fill="currentColor" fillOpacity="0.14" />
    <path d="m14.8 5.2 4 4L8.6 19.4 4 20l.6-4.6L14.8 5.2Z" />
    <path d="m12.8 7.2 4 4" />
  </Base>
);

export const Trash2 = (p: IconProps) => (
  <Base {...p}>
    <path d="M5.8 7h12.4l-.9 11.8a2 2 0 0 1-2 1.8H8.7a2 2 0 0 1-2-1.8L5.8 7Z" fill="currentColor" fillOpacity="0.13" />
    <path d="M3.8 7h16.4M9.2 7V4.6A1.1 1.1 0 0 1 10.3 3.5h3.4a1.1 1.1 0 0 1 1.1 1.1V7" />
    <path d="M5.8 7l.9 11.8a2 2 0 0 0 2 1.8h6.6a2 2 0 0 0 2-1.8L18.2 7" />
    <path d="M10 11v5.5M14 11v5.5" />
  </Base>
);

export const RefreshCw = (p: IconProps) => (
  <Base {...p}>
    <path d="M20 5.5v4.8h-4.8" />
    <path d="M4 18.5v-4.8h4.8" />
    <path d="M19.5 10.3A7.8 7.8 0 0 0 6.2 7.2L4.5 8.8M4.5 13.7a7.8 7.8 0 0 0 13.3 3.1l1.7-1.6" />
  </Base>
);

export const Eye = (p: IconProps) => (
  <Base {...p}>
    <path d="M2.5 12s3.6-6.5 9.5-6.5S21.5 12 21.5 12s-3.6 6.5-9.5 6.5S2.5 12 2.5 12Z" fill="currentColor" fillOpacity="0.12" />
    <path d="M2.5 12s3.6-6.5 9.5-6.5S21.5 12 21.5 12s-3.6 6.5-9.5 6.5S2.5 12 2.5 12Z" />
    <circle cx="12" cy="12" r="2.8" fill="currentColor" fillOpacity="0.22" />
  </Base>
);

export const LogOut = (p: IconProps) => (
  <Base {...p}>
    <path d="M14.5 16.5v2A2.5 2.5 0 0 1 12 21H6.5A2.5 2.5 0 0 1 4 18.5v-13A2.5 2.5 0 0 1 6.5 3H12a2.5 2.5 0 0 1 2.5 2.5v2" />
    <path d="M10 12h10m-3.2-3.2L20 12l-3.2 3.2" />
  </Base>
);

export const Play = (p: IconProps) => (
  <Base {...p}>
    <path d="M7.5 5.4 18.5 12l-11 6.6V5.4Z" fill="currentColor" fillOpacity="0.22" />
    <path d="M7.5 5.4 18.5 12l-11 6.6V5.4Z" />
  </Base>
);

export const Calendar = (p: IconProps) => (
  <Base {...p}>
    <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" fill="currentColor" fillOpacity="0.12" />
    <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
    <path d="M3.5 9.8h17M8 3.2v3.4M16 3.2v3.4" />
    <circle cx="8.5" cy="14" r="1" fill="currentColor" stroke="none" />
    <circle cx="12" cy="14" r="1" fill="currentColor" stroke="none" />
  </Base>
);

export const FileText = (p: IconProps) => (
  <Base {...p}>
    <path d="M6 3.5h8.2L18.5 7.8V19a1.8 1.8 0 0 1-1.8 1.8H6.8A1.8 1.8 0 0 1 5 19V5.3A1.8 1.8 0 0 1 6.8 3.5Z" fill="currentColor" fillOpacity="0.13" />
    <path d="M6.8 3.5h7.4l4.3 4.3V19a1.8 1.8 0 0 1-1.8 1.8H6.8A1.8 1.8 0 0 1 5 19V5.3A1.8 1.8 0 0 1 6.8 3.5Z" />
    <path d="M14 3.6v4.4h4.4M8.5 12h7M8.5 15.6h5" />
  </Base>
);

export const Banknote = (p: IconProps) => (
  <Base {...p}>
    <rect x="2.5" y="6" width="19" height="12" rx="2.2" fill="currentColor" fillOpacity="0.13" />
    <rect x="2.5" y="6" width="19" height="12" rx="2.2" />
    <circle cx="12" cy="12" r="2.6" fill="currentColor" fillOpacity="0.18" />
    <path d="M6 9.5v5M18 9.5v5" />
  </Base>
);

export const IndianRupee = (p: IconProps) => (
  <Base {...p}>
    <path d="M6.5 5h11M6.5 9.5h11M6.5 5a4.5 4.5 0 0 1 0 9H11l5.5 6" />
  </Base>
);

export const ImageIcon = (p: IconProps) => (
  <Base {...p}>
    <rect x="3.5" y="4.5" width="17" height="15" rx="2.5" fill="currentColor" fillOpacity="0.12" />
    <rect x="3.5" y="4.5" width="17" height="15" rx="2.5" />
    <circle cx="8.8" cy="9.5" r="1.5" fill="currentColor" fillOpacity="0.3" />
    <path d="m20 15.5-4.5-4.5-6.8 6.8" />
  </Base>
);

/* ---------------- Status, Alerts & Communication ---------------- */
export const Check = (p: IconProps) => (
  <Base {...p}><path d="m5 12.6 4.4 4.4L19 7.4" /></Base>
);

export const CheckCircle2 = (p: IconProps) => (
  <Base {...p}>
    <circle cx="12" cy="12" r="9" fill="currentColor" fillOpacity="0.15" />
    <circle cx="12" cy="12" r="9" />
    <path d="m8.4 12.2 2.5 2.5 4.9-5" />
  </Base>
);

export const CheckCheck = (p: IconProps) => (
  <Base {...p}>
    <path d="m3 12.5 3.8 3.8L14.5 8.5M9.5 16.3l1.6 1.6L20.8 8.2" />
  </Base>
);

export const X = (p: IconProps) => (
  <Base {...p}><path d="M6.5 6.5 17.5 17.5M17.5 6.5 6.5 17.5" /></Base>
);

export const XCircle = (p: IconProps) => (
  <Base {...p}>
    <circle cx="12" cy="12" r="9" fill="currentColor" fillOpacity="0.15" />
    <circle cx="12" cy="12" r="9" />
    <path d="m9.2 9.2 5.6 5.6m0-5.6-5.6 5.6" />
  </Base>
);

export const AlertTriangle = (p: IconProps) => (
  <Base {...p}>
    <path d="M10.4 4.2 2.9 17.5A1.8 1.8 0 0 0 4.5 20h15a1.8 1.8 0 0 0 1.6-2.5L13.6 4.2a1.8 1.8 0 0 0-3.2 0Z" fill="currentColor" fillOpacity="0.15" />
    <path d="M10.4 4.2 2.9 17.5A1.8 1.8 0 0 0 4.5 20h15a1.8 1.8 0 0 0 1.6-2.5L13.6 4.2a1.8 1.8 0 0 0-3.2 0Z" />
    <path d="M12 9.5v4.2" />
    <circle cx="12" cy="16.6" r="0.8" fill="currentColor" stroke="none" />
  </Base>
);

export const Info = (p: IconProps) => (
  <Base {...p}>
    <circle cx="12" cy="12" r="9" fill="currentColor" fillOpacity="0.14" />
    <circle cx="12" cy="12" r="9" />
    <path d="M12 11.2v5" />
    <circle cx="12" cy="8" r="0.8" fill="currentColor" stroke="none" />
  </Base>
);

export const Clock = (p: IconProps) => (
  <Base {...p}>
    <circle cx="12" cy="12" r="9" fill="currentColor" fillOpacity="0.13" />
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7.2v5l3.4 2" />
  </Base>
);

export const CircleDot = (p: IconProps) => (
  <Base {...p}>
    <circle cx="12" cy="12" r="9" fill="currentColor" fillOpacity="0.13" />
    <circle cx="12" cy="12" r="9" />
    <circle cx="12" cy="12" r="2.6" fill="currentColor" />
  </Base>
);

export const PauseCircle = (p: IconProps) => (
  <Base {...p}>
    <circle cx="12" cy="12" r="9" fill="currentColor" fillOpacity="0.13" />
    <circle cx="12" cy="12" r="9" />
    <path d="M10 9.2v5.6M14 9.2v5.6" />
  </Base>
);

export const RotateCcw = (p: IconProps) => (
  <Base {...p}>
    <path d="M4 5.5v4.8h4.8" />
    <path d="M5 10.3a7.6 7.6 0 1 1 1.5 6.8" />
  </Base>
);

export const ShieldCheck = (p: IconProps) => (
  <Base {...p}>
    <path d="M12 3 4.8 6v5.7c0 4.6 3.1 8.5 7.2 9.8 4.1-1.3 7.2-5.2 7.2-9.8V6L12 3Z" fill="currentColor" fillOpacity="0.14" />
    <path d="M12 3 4.8 6v5.7c0 4.6 3.1 8.5 7.2 9.8 4.1-1.3 7.2-5.2 7.2-9.8V6L12 3Z" />
    <path d="m9.2 12.2 2 2 3.8-4" />
  </Base>
);

export const Sparkles = (p: IconProps) => (
  <Base {...p}>
    <path d="m12 3 1.7 4.7L18.4 9.4l-4.7 1.7L12 15.8l-1.7-4.7-4.7-1.7 4.7-1.7L12 3Z" fill="currentColor" fillOpacity="0.2" />
    <path d="m12 3 1.7 4.7L18.4 9.4l-4.7 1.7L12 15.8l-1.7-4.7-4.7-1.7 4.7-1.7L12 3Z" />
    <path d="M18.5 15.5v3M17 17h3M5.5 16.5v2.4M4.3 17.7h2.4" />
  </Base>
);

export const Bell = (p: IconProps) => (
  <Base {...p}>
    <path d="M18 9.8a6 6 0 1 0-12 0c0 5-2.2 6.4-2.2 6.4h16.4S18 14.8 18 9.8Z" fill="currentColor" fillOpacity="0.14" />
    <path d="M18 9.8a6 6 0 1 0-12 0c0 5-2.2 6.4-2.2 6.4h16.4S18 14.8 18 9.8Z" />
    <path d="M10.2 19.2a2 2 0 0 0 3.6 0" />
  </Base>
);

export const MessageCircle = (p: IconProps) => (
  <Base {...p}>
    <path d="M20.2 11.8a8.2 8.2 0 0 1-12 7.2l-4.2 1 1-4.1a8.2 8.2 0 1 1 15.2-4.1Z" fill="currentColor" fillOpacity="0.14" />
    <path d="M20.2 11.8a8.2 8.2 0 0 1-12 7.2l-4.2 1 1-4.1a8.2 8.2 0 1 1 15.2-4.1Z" />
    <path d="M9 11.8h6" />
  </Base>
);

export const Phone = (p: IconProps) => (
  <Base {...p}>
    <path d="M5.4 4.2h3.2l1.5 3.6-2 1.6a12 12 0 0 0 6.5 6.5l1.6-2 3.6 1.5v3.2a1.8 1.8 0 0 1-1.9 1.8A14.5 14.5 0 0 1 3.6 6.1a1.8 1.8 0 0 1 1.8-1.9Z" fill="currentColor" fillOpacity="0.14" />
    <path d="M5.4 4.2h3.2l1.5 3.6-2 1.6a12 12 0 0 0 6.5 6.5l1.6-2 3.6 1.5v3.2a1.8 1.8 0 0 1-1.9 1.8A14.5 14.5 0 0 1 3.6 6.1a1.8 1.8 0 0 1 1.8-1.9Z" />
  </Base>
);

export const Smartphone = (p: IconProps) => (
  <Base {...p}>
    <rect x="6.5" y="2.8" width="11" height="18.4" rx="2.3" fill="currentColor" fillOpacity="0.13" />
    <rect x="6.5" y="2.8" width="11" height="18.4" rx="2.3" />
    <path d="M10.5 18h3" />
  </Base>
);

export const Sun = (p: IconProps) => (
  <Base {...p}>
    <circle cx="12" cy="12" r="4" fill="currentColor" fillOpacity="0.2" />
    <circle cx="12" cy="12" r="4" />
    <path d="M12 3v2M12 19v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M3 12h2M19 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </Base>
);

export const Moon = (p: IconProps) => (
  <Base {...p}>
    <path d="M19.5 14.5A7.8 7.8 0 0 1 9.5 4.5a7.8 7.8 0 1 0 10 10Z" fill="currentColor" fillOpacity="0.18" />
    <path d="M19.5 14.5A7.8 7.8 0 0 1 9.5 4.5a7.8 7.8 0 1 0 10 10Z" />
  </Base>
);

export const TrendingUp = (p: IconProps) => (
  <Base {...p}>
    <path d="m3.5 16.5 5.5-5.5 4 4L20.5 7.5" />
    <path d="M15.5 7.5h5v5" />
  </Base>
);

export const TrendingDown = (p: IconProps) => (
  <Base {...p}>
    <path d="m3.5 7.5 5.5 5.5 4-4 7.5 7.5" />
    <path d="M15.5 16.5h5v-5" />
  </Base>
);

/* ---------------- WhatsApp Mock & Social ---------------- */
export const Signal = (p: IconProps) => (
  <Base {...p}><path d="M4 18v-2M9 18v-5M14 18v-8M19 18V6" /></Base>
);

export const Wifi = (p: IconProps) => (
  <Base {...p}>
    <path d="M4.5 10.5a11 11 0 0 1 15 0M7.8 14a6.4 6.4 0 0 1 8.4 0" />
    <circle cx="12" cy="17.5" r="1" fill="currentColor" stroke="none" />
  </Base>
);

export const BatteryFull = (p: IconProps) => (
  <Base {...p}>
    <rect x="3" y="7.5" width="16" height="9" rx="1.8" fill="currentColor" fillOpacity="0.18" />
    <rect x="3" y="7.5" width="16" height="9" rx="1.8" />
    <path d="M21 10.5v3" />
    <rect x="5.5" y="10" width="11" height="4" rx="0.8" fill="currentColor" stroke="none" />
  </Base>
);

export const Video = (p: IconProps) => (
  <Base {...p}>
    <rect x="3" y="6.5" width="12.5" height="11" rx="2" fill="currentColor" fillOpacity="0.14" />
    <rect x="3" y="6.5" width="12.5" height="11" rx="2" />
    <path d="m15.5 10.5 5.5-3v9l-5.5-3v-3Z" fill="currentColor" fillOpacity="0.18" />
  </Base>
);

export const Mic = (p: IconProps) => (
  <Base {...p}>
    <rect x="9" y="3.5" width="6" height="10" rx="3" fill="currentColor" fillOpacity="0.16" />
    <rect x="9" y="3.5" width="6" height="10" rx="3" />
    <path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3" />
  </Base>
);

export const MoreVertical = (p: IconProps) => (
  <Base {...p}>
    <circle cx="12" cy="5.5" r="1.2" fill="currentColor" stroke="none" />
    <circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none" />
    <circle cx="12" cy="18.5" r="1.2" fill="currentColor" stroke="none" />
  </Base>
);

export const Twitter = (p: IconProps) => (
  <Base {...p}>
    <path d="M5 4.5 19 19.5M19 4.5 5 19.5" />
  </Base>
);

export const Linkedin = (p: IconProps) => (
  <Base {...p}>
    <rect x="3.5" y="3.5" width="17" height="17" rx="3" fill="currentColor" fillOpacity="0.12" />
    <rect x="3.5" y="3.5" width="17" height="17" rx="3" />
    <path d="M8.2 10.8v5.2M12 16v-5.2m0 1.8a2.2 2.2 0 0 1 4 1.2V16" />
    <circle cx="8.2" cy="8" r="0.8" fill="currentColor" stroke="none" />
  </Base>
);

export const Instagram = (p: IconProps) => (
  <Base {...p}>
    <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" fill="currentColor" fillOpacity="0.12" />
    <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
    <circle cx="12" cy="12" r="3.6" />
    <circle cx="16.8" cy="7.2" r="0.8" fill="currentColor" stroke="none" />
  </Base>
);

export const Youtube = (p: IconProps) => (
  <Base {...p}>
    <rect x="3" y="5.5" width="18" height="13" rx="3.5" fill="currentColor" fillOpacity="0.14" />
    <rect x="3" y="5.5" width="18" height="13" rx="3.5" />
    <path d="m10.2 9.4 4.8 2.6-4.8 2.6V9.4Z" fill="currentColor" stroke="none" />
  </Base>
);

export const Palette = (p: IconProps) => (
  <Base {...p}>
    <path d="M12 3a9 9 0 0 0 0 18c1.2 0 2-.8 2-1.8 0-.5-.2-.9-.5-1.3-.3-.4-.5-.8-.5-1.3 0-1 .8-1.8 1.8-1.8H17a4 4 0 0 0 4-4c0-4.4-4-7.8-9-7.8Z" fill="currentColor" fillOpacity="0.14" />
    <path d="M12 3a9 9 0 0 0 0 18c1.2 0 2-.8 2-1.8 0-.5-.2-.9-.5-1.3-.3-.4-.5-.8-.5-1.3 0-1 .8-1.8 1.8-1.8H17a4 4 0 0 0 4-4c0-4.4-4-7.8-9-7.8Z" />
    <circle cx="7.5" cy="10.5" r="1" fill="currentColor" stroke="none" />
    <circle cx="10.8" cy="7.5" r="1" fill="currentColor" stroke="none" />
    <circle cx="15" cy="8.5" r="1" fill="currentColor" stroke="none" />
  </Base>
);

export const Tag = (p: IconProps) => (
  <Base {...p}>
    <path d="M11.6 3.5H5.5a2 2 0 0 0-2 2v6.1a2 2 0 0 0 .6 1.4l7.4 7.4a2 2 0 0 0 2.8 0l5.6-5.6a2 2 0 0 0 0-2.8L13 4.1a2 2 0 0 0-1.4-.6Z" fill="currentColor" fillOpacity="0.16" />
    <path d="M11.6 3.5H5.5a2 2 0 0 0-2 2v6.1a2 2 0 0 0 .6 1.4l7.4 7.4a2 2 0 0 0 2.8 0l5.6-5.6a2 2 0 0 0 0-2.8L13 4.1a2 2 0 0 0-1.4-.6Z" />
    <circle cx="8" cy="8" r="1.2" fill="currentColor" stroke="none" />
  </Base>
);

export const Percent = (p: IconProps) => (
  <Base {...p}>
    <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" fill="currentColor" fillOpacity="0.14" stroke="none" />
    <path d="M17.5 6.5 6.5 17.5" />
    <circle cx="8" cy="8" r="2" fill="currentColor" fillOpacity="0.22" />
    <circle cx="16" cy="16" r="2" fill="currentColor" fillOpacity="0.22" />
  </Base>
);

export const MapPin = (p: IconProps) => (
  <Base {...p}>
    <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1 1 13 0c0 5.4-6.5 11-6.5 11Z" fill="currentColor" fillOpacity="0.16" />
    <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1 1 13 0c0 5.4-6.5 11-6.5 11Z" />
    <circle cx="12" cy="10" r="2.4" fill="currentColor" fillOpacity="0.22" />
  </Base>
);
