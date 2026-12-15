import type { Dispatch, ReactNode, SetStateAction } from 'react';
import { Download } from './icons';
import { downloadCSV, type Order, type Product } from './data';
import { useToast, type ToastInput } from './ui';

/** Shared page infrastructure — every dashboard page now lives in its own file
 *  (DashboardPage, ProductsPage, CustomersPage, MarketingPage, ReviewsPage,
 *  ChannelsPage, ShippingPage, HelpPage, SettingsPage, AutomationsPage,
 *  InventoryPage, AnalyticsPage, FinancePage, OrdersPage in App.tsx). */

export interface Ctx {
  toast: (t: ToastInput) => void;
  navigate: (p: string) => void;
  openOrder: (id: string) => void;
  orders: Order[]; setOrders: Dispatch<SetStateAction<Order[]>>;
  products: Product[]; setProducts: Dispatch<SetStateAction<Product[]>>;
  dark: boolean; setDark: Dispatch<SetStateAction<boolean>>;
  colorTheme: string; setColorTheme: Dispatch<SetStateAction<string>>;
}

export const PageHead = ({ title, sub, art, children }: { title: string; sub: ReactNode; art?: ReactNode; children?: ReactNode }) => (
  <div className="page-head">
    <div className="row" style={{ gap: 14 }}>
      {art}
      <div><h1 className="h1">{title}</h1><div className="sub">{sub}</div></div>
    </div>
    <div className="row" style={{ flexWrap: 'wrap' }}>{children}</div>
  </div>
);

export function ExportBtn({ name, rows }: { name: string; rows: (string | number)[][] }) {
  const toast = useToast();
  return (
    <button className="btn btn-secondary" onClick={() => { downloadCSV(name, rows); toast({ title: 'Report downloaded', body: `${name} saved to your device.` }); }}>
      <Download size={16} /> Export
    </button>
  );
}
