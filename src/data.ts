export type OrderStatus = 'New' | 'Confirmed' | 'Shipped' | 'Delivered' | 'Returned' | 'Cancelled' | 'Refunded';
export interface Order {
  id: string; date: string; customer: string; city: string; state: string; phone: string;
  items: { name: string; qty: number; price: number; sku: string }[]; total: number;
  payment: 'UPI' | 'Card' | 'COD'; channel: 'Own store' | 'Amazon' | 'Flipkart' | 'Meesho';
  status: OrderStatus; warehouse: string; awb?: string; carrier?: string; gst: number; address?: string;
  timeline: { label: string; time: string }[];
}
export interface Product { id: string; name: string; sku: string; mrp: number; price: number; cost: number; gst: number; stock: number; reserved: number; reorder: number; status: 'Active' | 'Draft' | 'Archived'; channels: string[]; units: number; revenue: number; art?: string; }
export interface Customer { id: string; name: string; city: string; phone: string; orders: number; ltv: number; lastOrder: string; segment: 'New' | 'Repeat' | 'VIP' | 'Churn risk'; whatsapp: boolean; tags: string[]; }
export interface Coupon { code: string; type: string; value: string; minOrder: number; used: number; limit: number; validity: string; status: 'Active' | 'Expired' | 'Scheduled'; }
export interface Notif { id: number; kind: string; title: string; body: string; time: string; action?: string; unread: boolean; page?: string; }

export const inr = (n: number) => '₹' + Math.round(n).toLocaleString('en-IN');
export const inrShort = (n: number) => n >= 100000 ? '₹' + (n / 100000).toFixed(1).replace(/\.0$/, '') + 'L' : inr(n);

export const statusMeta: Record<OrderStatus, { bg: string; fg: string }> = {
  New: { bg: 'var(--info-bg)', fg: 'var(--info)' },
  Confirmed: { bg: 'var(--brand-bg)', fg: 'var(--brand-d)' },
  Shipped: { bg: 'var(--sky-bg)', fg: 'var(--sky)' },
  Delivered: { bg: 'var(--success-bg)', fg: 'var(--success)' },
  Returned: { bg: 'var(--warn-bg)', fg: 'var(--warn)' },
  Cancelled: { bg: 'var(--danger-bg)', fg: 'var(--danger)' },
  Refunded: { bg: 'var(--surface2)', fg: 'var(--ink2)' },
};

const tl = (s: OrderStatus): Order['timeline'] => {
  const base = [{ label: 'Order placed', time: '11:42 AM' }];
  if (s === 'New') return base;
  if (s === 'Cancelled') return [...base, { label: 'Cancelled by seller — Out of stock', time: '12:05 PM' }];
  const t = [...base, { label: 'Payment confirmed', time: '11:44 AM' }, { label: 'Packed at Pune warehouse', time: '1:10 PM' }];
  if (s === 'Confirmed') return t;
  if (s === 'Shipped') return [...t, { label: 'Handed to Delhivery · AWB 771209384', time: '4:32 PM' }];
  if (s === 'Returned') return [...t, { label: 'Delivered · Quality issue reported', time: 'Tue' }, { label: 'Return picked up', time: 'Today 10:15 AM' }];
  if (s === 'Refunded') return [...t, { label: 'Delivered', time: 'Mon' }, { label: 'Refund approved ₹999 to UPI', time: 'Today 9:02 AM' }];
  return [...t, { label: 'Out for delivery', time: '9:20 AM' }, { label: 'Delivered · Signed by customer', time: '12:48 PM' }];
};

const seedRaw: Omit<Order, 'timeline'>[] = [
  { id: '#10482', date: '21 Jan, 11:42 AM', customer: 'Priya Nair', city: 'Kochi', state: 'KL', phone: '+91 98470 22145', items: [{ name: 'Kesar Hair Oil 200ml', qty: 2, price: 649, sku: 'KC-HO-001' }, { name: 'Neem Face Wash 100ml', qty: 1, price: 299, sku: 'KC-FW-014' }], total: 1597, payment: 'UPI', channel: 'Own store', status: 'New', warehouse: 'Pune WH', gst: 272 },
  { id: '#10481', date: '21 Jan, 11:08 AM', customer: 'Ankit Sharma', city: 'Jaipur', state: 'RJ', phone: '+91 98290 55412', items: [{ name: 'Vitamin C Serum 30ml', qty: 1, price: 899, sku: 'KC-SR-007' }], total: 899, payment: 'COD', channel: 'Amazon', status: 'Confirmed', warehouse: 'Pune WH', gst: 153 },
  { id: '#10480', date: '21 Jan, 10:31 AM', customer: 'Meera Iyer', city: 'Coimbatore', state: 'TN', phone: '+91 94432 11876', items: [{ name: 'Ayurvedic Hair Oil Duo', qty: 3, price: 999, sku: 'KC-HO-002' }], total: 2697, payment: 'Card', channel: 'Own store', status: 'Shipped', warehouse: 'Pune WH', awb: '771209384', carrier: 'Delhivery', gst: 459 },
  { id: '#10479', date: '21 Jan, 9:54 AM', customer: 'Rahul Verma', city: 'Indore', state: 'MP', phone: '+91 99931 44028', items: [{ name: 'Lip Balm Cocoa — Pack of 3', qty: 1, price: 399, sku: 'KC-LB-021' }], total: 399, payment: 'UPI', channel: 'Meesho', status: 'Delivered', warehouse: 'Pune WH', gst: 68 },
  { id: '#10478', date: '20 Jan, 6:12 PM', customer: 'Sneha Kulkarni', city: 'Pune', state: 'MH', phone: '+91 98220 77341', items: [{ name: 'Rose Water Toner 150ml', qty: 2, price: 499, sku: 'KC-TN-009' }], total: 998, payment: 'COD', channel: 'Own store', status: 'Delivered', warehouse: 'Pune WH', gst: 170 },
  { id: '#10477', date: '20 Jan, 4:44 PM', customer: 'Arjun Patel', city: 'Ahmedabad', state: 'GJ', phone: '+91 98980 31255', items: [{ name: 'Kesar Hair Oil 200ml', qty: 1, price: 649, sku: 'KC-HO-001' }], total: 649, payment: 'UPI', channel: 'Flipkart', status: 'Returned', warehouse: 'Pune WH', gst: 111 },
  { id: '#10476', date: '20 Jan, 2:20 PM', customer: 'Kavya Reddy', city: 'Hyderabad', state: 'TS', phone: '+91 90001 65520', items: [{ name: 'Vitamin C Serum 30ml', qty: 2, price: 899, sku: 'KC-SR-007' }, { name: 'Lip Balm Cocoa — Pack of 3', qty: 1, price: 399, sku: 'KC-LB-021' }], total: 2197, payment: 'Card', channel: 'Own store', status: 'Refunded', warehouse: 'Pune WH', gst: 374 },
  { id: '#10475', date: '20 Jan, 11:15 AM', customer: 'Devika Menon', city: 'Kochi', state: 'KL', phone: '+91 98470 90187', items: [{ name: 'Neem Face Wash 100ml', qty: 1, price: 299, sku: 'KC-FW-014' }], total: 299, payment: 'COD', channel: 'Amazon', status: 'Cancelled', warehouse: 'Pune WH', gst: 51 },
  { id: '#10474', date: '19 Jan, 7:03 PM', customer: 'Rohan Gupta', city: 'Delhi', state: 'DL', phone: '+91 98110 22398', items: [{ name: 'Ayurvedic Hair Oil Duo', qty: 1, price: 999, sku: 'KC-HO-002' }, { name: 'Rose Water Toner 150ml', qty: 1, price: 499, sku: 'KC-TN-009' }], total: 1498, payment: 'UPI', channel: 'Own store', status: 'Delivered', warehouse: 'Pune WH', gst: 255 },
  { id: '#10473', date: '19 Jan, 3:28 PM', customer: 'Ishita Bose', city: 'Kolkata', state: 'WB', phone: '+91 98301 44567', items: [{ name: 'Kesar Hair Oil 200ml', qty: 4, price: 649, sku: 'KC-HO-001' }], total: 2596, payment: 'COD', channel: 'Flipkart', status: 'Shipped', warehouse: 'Indore WH', awb: '882104517', carrier: 'BlueDart', gst: 442 },
];
const ADDRESSES = ['Flat 4B, Marine Drive', 'B-12, Malviya Nagar', '42, Race Course Road', '9, Vijay Nagar', 'TC 14/221, Kowdiar (Kochi hub)', 'Shivalaya, CG Road', 'Road No. 12, Banjara Hills', '14, Lake Town'];
export const seedOrders: Order[] = seedRaw.map((o, i) => ({ ...o, timeline: tl(o.status), address: o.address ?? ADDRESSES[i % ADDRESSES.length] }));

export const seedProducts: Product[] = [
  { id: 'p1', name: 'Kesar Hair Oil 200ml', sku: 'KC-HO-001', art: 'bottle', mrp: 799, price: 649, cost: 240, gst: 18, stock: 412, reserved: 38, reorder: 100, status: 'Active', channels: ['Own', 'Amazon', 'Flipkart'], units: 684, revenue: 443916 },
  { id: 'p2', name: 'Vitamin C Serum 30ml', sku: 'KC-SR-007', art: 'dropper', mrp: 1199, price: 899, cost: 310, gst: 18, stock: 96, reserved: 21, reorder: 120, status: 'Active', channels: ['Own', 'Amazon'], units: 512, revenue: 460288 },
  { id: 'p3', name: 'Ayurvedic Hair Oil Duo', sku: 'KC-HO-002', art: 'bottle', mrp: 1499, price: 999, cost: 420, gst: 18, stock: 228, reserved: 14, reorder: 60, status: 'Active', channels: ['Own', 'Meesho'], units: 301, revenue: 300699 },
  { id: 'p4', name: 'Neem Face Wash 100ml', sku: 'KC-FW-014', art: 'tube', mrp: 399, price: 299, cost: 95, gst: 18, stock: 18, reserved: 6, reorder: 80, status: 'Active', channels: ['Own', 'Flipkart'], units: 489, revenue: 146211 },
  { id: 'p5', name: 'Rose Water Toner 150ml', sku: 'KC-TN-009', art: 'spray', mrp: 649, price: 499, cost: 165, gst: 18, stock: 340, reserved: 9, reorder: 75, status: 'Active', channels: ['Own'], units: 276, revenue: 137724 },
  { id: 'p6', name: 'Lip Balm Cocoa — Pack of 3', sku: 'KC-LB-021', art: 'tin', mrp: 549, price: 399, cost: 120, gst: 18, stock: 9, reserved: 3, reorder: 150, status: 'Active', channels: ['Own', 'Meesho', 'Amazon'], units: 612, revenue: 244188 },
  { id: 'p7', name: 'Turmeric Glow Cream 50g', sku: 'KC-GC-031', art: 'jar', mrp: 899, price: 0, cost: 280, gst: 18, stock: 0, reserved: 0, reorder: 50, status: 'Draft', channels: [], units: 0, revenue: 0 },
  { id: 'p8', name: 'Old Comb Neem Wood', sku: 'KC-CB-099', art: 'comb', mrp: 249, price: 199, cost: 70, gst: 12, stock: 44, reserved: 0, reorder: 20, status: 'Archived', channels: [], units: 12, revenue: 2388 },
];

export const seedCustomers: Customer[] = [
  { id: 'c1', name: 'Priya Nair', city: 'Kochi, KL', phone: '+91 98470 22145', orders: 7, ltv: 7412, lastOrder: 'Today', segment: 'VIP', whatsapp: true, tags: ['repeat-buyer', 'hair-oil'] },
  { id: 'c2', name: 'Ankit Sharma', city: 'Jaipur, RJ', phone: '+91 98290 55412', orders: 1, ltv: 899, lastOrder: 'Today', segment: 'New', whatsapp: true, tags: ['cod-first'] },
  { id: 'c3', name: 'Meera Iyer', city: 'Coimbatore, TN', phone: '+91 94432 11876', orders: 4, ltv: 5210, lastOrder: 'Today', segment: 'Repeat', whatsapp: true, tags: [] },
  { id: 'c4', name: 'Rahul Verma', city: 'Indore, MP', phone: '+91 99931 44028', orders: 2, ltv: 798, lastOrder: 'Today', segment: 'Repeat', whatsapp: false, tags: ['meesho'] },
  { id: 'c5', name: 'Sneha Kulkarni', city: 'Pune, MH', phone: '+91 98220 77341', orders: 9, ltv: 9840, lastOrder: 'Yesterday', segment: 'VIP', whatsapp: true, tags: ['vip'] },
  { id: 'c6', name: 'Arjun Patel', city: 'Ahmedabad, GJ', phone: '+91 98980 31255', orders: 3, ltv: 1947, lastOrder: 'Yesterday', segment: 'Repeat', whatsapp: true, tags: ['return-risk'] },
  { id: 'c7', name: 'Kavya Reddy', city: 'Hyderabad, TS', phone: '+91 90001 65520', orders: 1, ltv: 2197, lastOrder: '2 days ago', segment: 'Churn risk', whatsapp: false, tags: [] },
  { id: 'c8', name: 'Ishita Bose', city: 'Kolkata, WB', phone: '+91 98301 44567', orders: 5, ltv: 6850, lastOrder: 'Yesterday', segment: 'Repeat', whatsapp: true, tags: ['bulk'] },
];

export const seedCoupons: Coupon[] = [
  { code: 'WELCOME10', type: '10% off', value: '10%', minOrder: 499, used: 842, limit: 2000, validity: '31 Dec 2026', status: 'Active' },
  { code: 'DIWALI25', type: '₹ off', value: '25%', minOrder: 1499, used: 316, limit: 500, validity: '28 Oct 2026', status: 'Scheduled' },
  { code: 'FIRSTSHIP', type: 'Free shipping', value: 'Free', minOrder: 0, used: 2104, limit: 3000, validity: 'Forever', status: 'Active' },
  { code: 'OLD20', type: '20% off', value: '20%', minOrder: 999, used: 500, limit: 500, validity: 'Ended 31 Dec 2025', status: 'Expired' },
];

export const seedNotifs: Notif[] = [
  { id: 1, kind: 'Orders', title: 'New order #10482 · ₹1,597', body: 'Priya Nair (Kochi) paid via UPI. 3 items.', time: '12m ago', unread: true, page: 'orders' },
  { id: 2, kind: 'Stock', title: 'Low stock: Lip Balm Cocoa', body: 'Only 9 left (reorder at 150). Pune warehouse.', time: '38m ago', unread: true, page: 'inventory' },
  { id: 3, kind: 'Payments', title: 'Payout released ₹4,82,110', body: 'To HDFC ••4821 · UTR HDFC2601…91F. TDS ₹9,640 applied.', time: '2h ago', unread: true, page: 'finance' },
  { id: 4, kind: 'Orders', title: 'RTO received #10477', body: 'Arjun Patel refused delivery. QC pending in Pune WH.', time: '3h ago', unread: false, page: 'shipping' },
  { id: 5, kind: 'System', title: 'GST filing due 11 Feb', body: 'GSTR-1 for January. 214 invoices ready to export.', time: 'Yesterday', unread: false, page: 'finance' },
  { id: 6, kind: 'Stock', title: 'Neem Face Wash below reorder', body: '18 units left vs reorder point 80.', time: 'Yesterday', unread: false, page: 'inventory' },
];

export const revenueSeries = [142, 158, 171, 149, 166, 188, 204, 197, 215, 238, 226, 214, 231, 248, 240, 256, 269, 0, 0]; // last spike appended below
export const revenueDays = ['1 Jan','2 Jan','3 Jan','4 Jan','5 Jan','6 Jan','7 Jan','8 Jan','9 Jan','10 Jan','11 Jan','12 Jan','13 Jan','14 Jan','15 Jan','16 Jan','17 Jan','18 Jan','19 Jan · Republic Day sale'];
export const revenueValues = [142000, 158500, 171200, 149800, 166400, 188900, 204300, 197600, 215000, 238400, 226100, 214800, 231500, 248900, 240200, 256700, 269300, 242000, 284600];
export const ordersPerDay = [128, 141, 152, 133, 148, 167, 181, 176, 192, 211, 201, 191, 206, 221, 214, 228, 239, 215, 253];

export const downloadText = (filename: string, content: string, type = 'text/plain') => {
  const url = URL.createObjectURL(new Blob([content], { type }));
  const a = document.createElement('a'); a.href = url; a.download = filename; a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
};
export const downloadCSV = (filename: string, rows: (string | number)[][]) => {
  const csv = rows.map(r => r.map(c => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\n');
  downloadText(filename, csv, 'text/csv');
};

export interface ColorTheme {
  id: string;
  name: string;
  lightSwatch: string;
  darkSwatch: string;
  accentSwatch: string;
}

export const COLOR_THEMES: ColorTheme[] = [
  { id: 'midnight', name: 'Midnight Commerce', lightSwatch: '#0E7C66', darkSwatch: '#2DD4BF', accentSwatch: '#F5A524' },
  { id: 'royal-indigo', name: 'Royal Indigo', lightSwatch: '#4338CA', darkSwatch: '#818CF8', accentSwatch: '#F59E0B' },
  { id: 'terracotta', name: 'Terracotta Bazaar', lightSwatch: '#C2410C', darkSwatch: '#FB923C', accentSwatch: '#F5A524' },
  { id: 'saffron-silk', name: 'Saffron & Silk', lightSwatch: '#BE123C', darkSwatch: '#FB7185', accentSwatch: '#F5A524' },
  { id: 'oceanic-teal', name: 'Oceanic D2C', lightSwatch: '#0369A1', darkSwatch: '#38BDF8', accentSwatch: '#F59E0B' },
  { id: 'forest-ayurveda', name: 'Forest Ayurveda', lightSwatch: '#15803D', darkSwatch: '#4ADE80', accentSwatch: '#EAB308' },
  { id: 'obsidian-gold', name: 'Obsidian Gold', lightSwatch: '#1F2937', darkSwatch: '#E5E7EB', accentSwatch: '#F5A524' },
  { id: 'cobalt-express', name: 'Cobalt Express', lightSwatch: '#1D4ED8', darkSwatch: '#60A5FA', accentSwatch: '#10B981' },
  { id: 'plum-atelier', name: 'Plum Atelier', lightSwatch: '#6D28D9', darkSwatch: '#A78BFA', accentSwatch: '#F59E0B' },
  { id: 'copper-ledger', name: 'Copper Ledger', lightSwatch: '#B45309', darkSwatch: '#FBBF24', accentSwatch: '#0E7C66' },
  { id: 'nordic-mint', name: 'Nordic Mint', lightSwatch: '#0F766E', darkSwatch: '#34D399', accentSwatch: '#F97316' },
];
