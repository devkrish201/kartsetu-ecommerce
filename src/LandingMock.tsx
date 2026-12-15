import { BarChart3, Bell, Boxes, LayoutGrid, Lock, Megaphone, Package, Search, ShoppingBag, Star, Users, Wallet, Zap } from 'lucide-react';
import { RevenueChart, Sparkline } from './charts';
import { ordersPerDay, revenueValues } from './data';

const NAVM = [
  [LayoutGrid, 'Dashboard', true], [ShoppingBag, 'Orders', false], [Package, 'Products', false], [Boxes, 'Inventory', false],
  [Users, 'Customers', false], [Megaphone, 'Marketing', false], [Star, 'Reviews', false], [Zap, 'Automations', false],
  [Wallet, 'Finance', false], [BarChart3, 'Analytics', false],
];
const KPIS: [string, string, string, boolean][] = [
  ['Orders', '1,864', '▲ 8.1%', true],
  ['Conversion', '3.24%', '▼ 0.2pt', false],
  ['Avg order value', '₹988', '▲ 3.9%', true],
];

export function DashboardMock() {
  return (
    <div className="lp-mock" role="img" aria-label="Preview of the KartSetu dashboard: net revenue ₹18,42,350 up 12.4 percent, 1,864 orders, revenue chart peaking on 19 January during the Republic Day sale.">
      <div className="lp-urlbar">
        <span style={{ display: 'flex', gap: 6 }} aria-hidden>
          <span style={{ width: 10, height: 10, borderRadius: 99, background: '#F87171' }} />
          <span style={{ width: 10, height: 10, borderRadius: 99, background: '#FBBF24' }} />
          <span style={{ width: 10, height: 10, borderRadius: 99, background: '#34D399' }} />
        </span>
        <span className="lp-url num">app.kartsetu.example/overview</span>
        <span className="hide-m" style={{ width: 52 }} />
      </div>
      <div style={{ display: 'flex' }}>
        <div className="hide-m" style={{ width: 168, flex: 'none', background: '#101E33', color: '#C3CEDD', padding: '16px 12px', display: 'flex', flexDirection: 'column', gap: 2 }}>
          <div style={{ color: '#fff', fontWeight: 800, fontSize: 13.5, padding: '2px 8px 12px', display: 'flex', gap: 8, alignItems: 'center' }}>
            <span style={{ width: 22, height: 22, borderRadius: 6, background: '#0F1B2E', border: '1px solid #2A3D5C', display: 'grid', placeItems: 'center' }} aria-hidden>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round"><path d="M3 17c3-6 6-9 9-9s6 3 9 9" /><path d="M6 17c2-3.6 4-5.4 6-5.4s4 1.8 6 5.4" /><path d="M2 20.5h20" strokeDasharray="3 2" /></svg>
            </span>KartSetu
          </div>
          {NAVM.map(([Icon, l, on]: any) => (
            <span key={l} style={{ display: 'flex', alignItems: 'center', gap: 9, padding: '7px 10px', borderRadius: 8, fontSize: 12.5, fontWeight: on ? 700 : 500, background: on ? '#22385E' : 'transparent', color: on ? '#fff' : '#C3CEDD' }}>
              <Icon size={15} color={on ? '#F59E0B' : '#8FA0B8'} />{l}
              {l === 'Orders' && <span style={{ marginLeft: 'auto', background: '#F59E0B', color: '#141C29', fontSize: 10, fontWeight: 800, borderRadius: 99, padding: '1px 6px' }}>1</span>}
            </span>
          ))}
          <span style={{ marginTop: 'auto', display: 'flex', gap: 8, alignItems: 'center', padding: '8px', fontSize: 12 }}><Lock size={13} color="#8FA0B8" /> Secure · GSTIN ✓</span>
        </div>
        <div style={{ flex: 1, minWidth: 0, background: '#F5F6F8' }}>
          <div className="hide-m" style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 18px', background: '#fff', borderBottom: '1px solid #E2E6EC' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 7, background: '#EEF1F4', borderRadius: 8, padding: '6px 12px', fontSize: 12, color: '#5B657A', flex: 1, maxWidth: 330 }}><Search size={13} /> Search orders…<span style={{ marginLeft: 'auto', background: '#fff', border: '1px solid #E2E6EC', borderRadius: 4, padding: '0 5px', fontSize: 10, fontWeight: 700 }}>Ctrl K</span></span>
            <span style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ position: 'relative', color: '#47536B' }}><Bell size={16} /><span style={{ position: 'absolute', top: -2, right: -2, width: 8, height: 8, borderRadius: 99, background: '#B91C1C', border: '1.5px solid #fff' }} /></span>
              <span style={{ width: 28, height: 28, borderRadius: 99, background: '#0F766E', color: '#fff', display: 'grid', placeItems: 'center', fontSize: 10, fontWeight: 800 }}>AM</span>
            </span>
          </div>
          <div style={{ padding: '16px 20px 18px' }}>
            <div className="between" style={{ marginBottom: 12 }}>
              <div><div style={{ fontWeight: 800, fontSize: 17, color: '#131A26' }}>Good morning, Aarav</div><div style={{ fontSize: 12, color: '#5B657A' }}>Kesar &amp; Co. · vs previous 30 days</div></div>
              <span className="num hide-m" style={{ background: '#0F766E', color: '#fff', fontSize: 12, fontWeight: 700, borderRadius: 8, padding: '7px 12px', boxShadow: 'inset 0 1px 0 rgb(255 255 255/.25), 0 4px 10px rgb(15 118 110/.25)' }}>↓ Export report</span>
            </div>
            <div className="mock-kpis" style={{ marginBottom: 12 }}>
              <div style={{ background: '#101E33', borderRadius: 12, padding: '12px 14px', color: '#E8EDF5' }}>
                <div className="between"><span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '.04em', color: '#9FB0C9' }}>NET REVENUE</span><Sparkline data={[12, 15, 14, 18, 17, 21, 24]} color="#FBBF24" w={76} h={24} /></div>
                <div className="num" style={{ fontSize: 19, fontWeight: 800, color: '#fff', margin: '5px 0 4px', whiteSpace: 'nowrap' }}><span style={{ color: '#F59E0B', fontSize: '0.7em' }}>₹</span>18,42,350</div>
                <span className="num" style={{ fontSize: 11, fontWeight: 700, borderRadius: 99, padding: '2px 8px', background: '#F59E0B', color: '#141C29' }}>▲ 12.4%</span>
              </div>
              {KPIS.map(([l, v, d, good]) => (
                <div key={l} style={{ background: '#fff', border: '1px solid #E2E6EC', borderRadius: 12, padding: '12px 14px' }}>
                  <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '.04em', textTransform: 'uppercase', color: '#5B657A' }}>{l}</div>
                  <div className="num" style={{ fontSize: 19, fontWeight: 800, color: '#131A26', margin: '4px 0 3px', whiteSpace: 'nowrap' }}>{v}</div>
                  <span className="num" style={{ fontSize: 11, fontWeight: 700, borderRadius: 99, padding: '2px 8px', background: good ? '#DCFCE7' : '#FEE2E2', color: good ? '#15803D' : '#B91C1C' }}>{d}</span>
                </div>
              ))}
            </div>
            <div style={{ background: '#fff', border: '1px solid #E2E6EC', borderRadius: 12, padding: '14px 16px 6px' }}>
              <b style={{ fontSize: 14, color: '#131A26' }}>Daily revenue</b>
              <RevenueChart values={revenueValues} orders={ordersPerDay} interactive={false} highlight={18} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
