import { useState, type ComponentType } from 'react';
import {
  ArrowRight, Check, ChevronDown, FileText, Instagram,
  Linkedin, MessageCircle, Moon, Play, Search, Star, Sun, Truck, Twitter, Wallet, Youtube,
  type IconProps,
} from './icons';
import { Field, LiveDot, LogoMark, Modal, type ToastInput } from './ui';
import { ProductArt } from './ProductArt';
import {
  IsoAnalyticsBlocks, IsoChatBubbles, IsoDeliveryBox, IsoGstSeal,
  IsoChannels, IsoProductBox, IsoShelf, IsoStarCluster, IsoWallet,
} from './illustrations';

export default function Landing({ openDemo, toast, onLogin, dark, onToggleTheme }: { openDemo: () => void; toast: (t: ToastInput) => void; onLogin?: () => void; dark?: boolean; onToggleTheme?: () => void }) {
  const [annual, setAnnual] = useState(false);
  const [faq, setFaq] = useState(0);
  const [demoModal, setDemoModal] = useState(false);
  const [booked, setBooked] = useState(false);
  const [form, setForm] = useState({ name: '', mobile: '', brand: '', orders: '100–500 / month' });
  const [formErr, setFormErr] = useState('');
  const [heroQ, setHeroQ] = useState('');
  const [footEmail, setFootEmail] = useState('');
  const [footErr, setFootErr] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const scrollToId = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  const plans = [
    { name: 'Starter', m: 999, art: IsoProductBox, blurb: 'For your first store', feats: ['500 orders / month', 'Own storefront', 'GST invoices', 'UPI + COD checkout'] },
    { name: 'Growth', m: 2499, hot: true, art: IsoDeliveryBox, blurb: 'For scaling D2C brands', feats: ['2,000 orders / month', 'Amazon · Flipkart · Meesho sync', 'WhatsApp campaigns', 'Automations + RTO queue', 'Multi-warehouse stock'] },
    { name: 'Scale', m: 5999, art: IsoShelf, blurb: 'For teams & warehouses', feats: ['Unlimited orders', '3 warehouses', 'API + webhooks', 'Priority support (10–7 IST)'] },
  ];
  const faqs = [
    ['Does it generate GST invoices automatically?', 'Yes — every order carries HSN, GST split and invoice number. At month-end, download a GSTR-1-ready pack (Excel/CSV) in one click, credit notes included.'],
    ['How do COD orders and RTO returns work?', 'COD orders get a WhatsApp confirmation flow, partial-COD setting and an RTO queue with QC → restock in two clicks. Carrier remittance cycles show in Finance.'],
    ['Can I sync Amazon, Flipkart and Meesho?', 'Connect any marketplace, map SKUs once, and price + stock sync both ways. Conflicts surface as a fix-list — never silent overwrites.'],
    ['Is my data exportable if I leave?', 'Always. Products, orders, customers and invoices export to CSV/XLSX anytime. Your business, your data.'],
    ['Do you support Hindi?', 'Interface labels and support in English and हिंदी. WhatsApp templates ship in English and Hinglish.'],
    ['What payments do you accept?', 'UPI, cards and netbanking. Plans are billed in ₹ with a GST invoice (+18% GST).'],
  ];
  const book = () => {
    if (form.mobile.replace(/\D/g, '').length < 10) {
      setFormErr('Enter a valid 10-digit WhatsApp mobile number.');
      return;
    }
    setFormErr('');
    setBooked(true);
    toast({ title: 'Demo booked', body: `We’ll WhatsApp ${form.mobile} a calendar link (demo).` });
  };

  return (
    <div className="land land2">
      <nav className="lp-nav" aria-label="Primary">
        <span className="row" style={{ gap: 10 }}>
          <LogoMark />
          <b style={{ fontWeight: 800, fontSize: 18, letterSpacing: '-.01em' }}>KartSetu</b>
          <span className="caption hide-m" style={{ fontWeight: 700, color: 'var(--lp-brand)' }}>by SetuSuite</span>
        </span>
        <span className="hide-m" style={{ display: 'flex', gap: 24 }}>
          <a href="#features">Features</a>
          <a href="#how">How it works</a>
          <a href="#pricing">Pricing</a>
          <a href="#faq">FAQ</a>
          <button type="button" className="lp-navbtn" onClick={() => toast({ title: 'PropSetu (Project 2)', body: 'Real-estate CRM demo is our companion build in SetuSuite.' })}>PropSetu</button>
        </span>
        <span style={{ marginLeft: 'auto', display: 'flex', gap: 8, alignItems: 'center' }}>
          {onToggleTheme && (
            <button type="button" className="lp-themebtn" aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'} title={dark ? 'Light theme' : 'Dark theme'} onClick={onToggleTheme}>
              {dark ? <Sun size={17} /> : <Moon size={17} />}
            </button>
          )}
          <button className="btn btn-ghost" onClick={() => (onLogin ? onLogin() : openDemo())}>Log in</button>
          <button className="lp-btn lp-btn-p" style={{ height: 40, padding: '0 16px' }} onClick={() => { setDemoModal(true); setFormErr(''); }}>Book a demo</button>
        </span>
      </nav>

      <main>
      <header className="lp-hero3">
        <div className="lp-hero3-copy">
          <span className="lp-hero3-badge"><LiveDot /> Seller OS · Live demo</span>
          <h1 className="lp-h1">Sell everywhere.<br />Manage it in <span className="em">one place.</span></h1>
          <p className="lp-sub">Orders, GST, payouts and WhatsApp for your own store, Amazon, Flipkart and Meesho — one dashboard, no midnight Excel.</p>
          <div className="row" style={{ flexWrap: 'wrap', alignItems: 'center', marginTop: 24 }}>
            <button className="lp-btn lp-btn-p" style={{ height: 50, padding: '0 26px', fontSize: 15.5 }} onClick={openDemo}><Play size={16} /> Open the live demo</button>
            <button className="lp-navbtn" style={{ height: 50, fontSize: 15.5, display: 'inline-flex', alignItems: 'center', gap: 6 }} onClick={() => { setDemoModal(true); setFormErr(''); }}>Book a demo <ArrowRight size={16} className="arrow-shift" /></button>
          </div>
          <form className="lp-cmdbar" onSubmit={e => { e.preventDefault(); if (heroQ.trim()) toast({ title: 'Opening your demo', body: `Searching “${heroQ.trim()}” in sample data…` }); openDemo(); }}>
            <Search size={18} aria-hidden="true" />
            <input aria-label="Search the demo" placeholder="Search orders, GST pack, WhatsApp…" value={heroQ} onChange={e => setHeroQ(e.target.value)} />
            <button type="submit" className="lp-cmdbar-go" aria-label="Open the live demo"><ArrowRight size={17} /></button>
          </form>
          <div className="lp-cmd-chips">
            {([[Truck, 'Ship an order'], [FileText, 'GST pack download'], [MessageCircle, 'WhatsApp campaign']] as [ComponentType<IconProps>, string][]).map(([Icon, lab]) => (
              <button key={lab} type="button" className="lp-cmd-chip" onClick={openDemo}><Icon size={14} /> {lab}</button>
            ))}
          </div>
          <p className="lp-hero3-trust"><span className="lp-hero3-dot" aria-hidden="true" /> <span style={{ flex: 1 }}><b style={{ color: '#fff' }}>4.8/5</b> from 2,400+ brands · No card required · Sample data</span></p>
          <div className="lp-hero3-quote">
            <span style={{ color: 'var(--amber)', display: 'flex' }} role="img" aria-label="5 out of 5 stars">{[0, 1, 2, 3, 4].map(i => <Star key={i} size={13} fill="currentColor" strokeWidth={0} />)}</span>
            <p>“Three Excels, two WhatsApp numbers, one courier portal — that was my Monday. Now the 4 PM pickup just happens.”</p>
            <div className="lp-hero3-quote-who">
              <span className="lp-hero3-quote-ava" aria-hidden="true">RA</span>
              <span><b style={{ color: '#fff' }}>Rohit Agrawal</b><span className="caption" style={{ display: 'block', color: 'var(--lp-navy-mut)' }}>Indore · Personal-care D2C · 1,840 orders/mo</span></span>
              <span className="pill lp-work-pill num" style={{ marginLeft: 'auto' }}>RTO 18% → 11%</span>
            </div>
          </div>
        </div>
        <div className="lp-hero3-stack">
          <div className="lp-order-card">
            <div className="lp-order-head">
              <span className="lp-order-tile" aria-hidden="true">PN</span>
              <span style={{ flex: 1, minWidth: 0 }}>
                <b style={{ display: 'block' }}>Order #10482</b>
                <span className="caption" style={{ display: 'block' }}>Priya Nair · Kochi, KL · 21 Jan, 11:42 AM</span>
              </span>
              <span className="pill" style={{ background: 'var(--success-bg)', color: 'var(--success)' }}><Check size={13} strokeWidth={2.5} /> UPI Paid</span>
            </div>
            <div className="lp-order-items">
              {([['KC-HO-001', 'Kesar Hair Oil 200ml', '×1', '₹649'], ['KC-SR-007', 'Vitamin C Serum 30ml', '×1', '₹899']] as [string, string, string, string][]).map(([sku, nm, q, pr]) => (
                <span key={sku} className="lp-order-item"><ProductArt sku={sku} name={nm} size={36} /><span style={{ flex: 1, minWidth: 0 }}><b>{nm}</b><span className="caption" style={{ display: 'block' }}>{sku} · {q}</span></span><b className="num">{pr}</b></span>
              ))}
              <span className="lp-order-item"><span style={{ flex: 1 }}>Shipping</span><b className="num">₹49</b></span>
              <span className="lp-order-item lp-order-total"><span style={{ flex: 1 }}><b>Total paid</b></span><b className="num" style={{ fontSize: 15 }}>₹1,597</b></span>
            </div>
            <div className="lp-order-foot">
              <button type="button" className="btn btn-primary btn-sm" onClick={openDemo}><Truck size={14} /> Ship order</button>
              <button type="button" className="btn btn-secondary btn-sm" onClick={openDemo}><FileText size={14} /> Invoice</button>
              <span className="caption">4 PM pickup · Pune WH</span>
            </div>
          </div>
          <div className="lp-hero3-stack-grid">
            <button type="button" className="lp-work-card" onClick={openDemo}>
              <span className="lp-work-head"><span className="lp-work-ic" aria-hidden="true" style={{ background: 'var(--success)', color: '#fff' }}><FileText size={15} /></span><b>GST pack · Jan</b><span className="pill lp-work-pill num">214 invoices</span></span>
              <span className="lp-work-rows num">
                <span><span>Taxable</span><b>₹12,84,500</b></span>
                <span><span>CGST + SGST 18%</span><b>₹2,31,210</b></span>
                <span className="lp-work-total"><span>Pack total</span><b>₹15,17,710</b></span>
              </span>
            </button>
            <button type="button" className="lp-work-card" onClick={openDemo}>
              <span className="lp-work-head"><span className="lp-work-ic" aria-hidden="true" style={{ background: 'var(--amber)', color: 'var(--ink-on-amber)' }}><Wallet size={15} /></span><b>Payout · Fri</b><span className="pill lp-work-pill num">UTR HDFC…91F</span></span>
              <span className="lp-work-amt num">₹4,72,470</span>
              <span className="lp-work-bar" aria-hidden="true"><span style={{ flexGrow: 91.1, background: 'var(--lp-brand)' }} /><span style={{ flexGrow: 2.4, background: 'var(--amber)' }} /><span style={{ flexGrow: 3.9, background: 'var(--terra)' }} /><span style={{ flexGrow: 2.6, background: 'var(--violet)' }} /></span>
              <span className="caption" style={{ display: 'block', color: 'var(--lp-navy-mut)' }}>Gross ₹5,18,420 · deductions −₹45,950</span>
            </button>
          </div>
          <button type="button" className="lp-work-card" onClick={openDemo}>
            <span className="lp-work-head"><span className="lp-work-ic" aria-hidden="true" style={{ background: 'var(--terra)', color: '#fff' }}><MessageCircle size={15} /></span><b>COD confirm · Jaipur order #10481</b><span className="pill lp-work-pill">WhatsApp</span></span>
            <span className="lp-work-bubble">COD confirm kar dein? — Jaipur · ₹899<span className="caption" style={{ display: 'block', marginTop: 3, color: '#4C5E78' }}>Read <Check size={11} strokeWidth={2.5} style={{ verticalAlign: -1 }} /> · 61% read · 18 orders</span></span>
          </button>
        </div>
        <div className="lp-hero3-logos" role="group" aria-label="Integrations">
          <span>Razorpay</span><span>Delhivery</span><span>Amazon</span><span>Flipkart</span><span>Meesho</span><span>WhatsApp Business</span><span>Tally</span>
        </div>
        <div className="lp-hero3-metrics" role="group" aria-label="Demo metrics">
          {[['₹18.4L', 'Net revenue · Jan (demo)'], ['214', 'GST invoices ready'], ['6.8%', 'RTO rate tracked daily'], ['4.2×', 'Blended ad ROAS']].map(([n, l]) => (
            <div className="lp-metric" key={l}><div className="lp-metric-n num">{n}</div><div className="lp-metric-l">{l}</div></div>
          ))}
        </div>
      </header>

      <section className="lp-sec reveal" id="how">
        <h2 className="lp-h2">Live in an afternoon</h2>
        <p className="lp-lead">No developers, no migration weekend. Most brands take their first order the same day.</p>
        <div className="lp-steps">
          {([
            ['Connect your store', 'Add your GSTIN, connect Razorpay for UPI, and link Amazon / Flipkart / Meesho — stock syncs both ways.', IsoChannels],
            ['Import your catalogue', 'CSV, Excel or marketplace sync. HSN and GST rates map automatically; conflicts show up as a fix-list.', IsoProductBox],
            ['Ship your first order', 'Confirm COD on WhatsApp, print the label, hand over at the 4 PM pickup. GST invoice included.', IsoDeliveryBox],
          ] as [string, string, ComponentType<{ size?: number }>][]).map(([t, d, Art], i) => (
            <div className="lp-step" key={t}>
              <span className="lp-step-art" aria-hidden="true"><Art size={46} /></span>
              <span className="no">{i + 1}</span>
              <h3>{t}</h3>
              <p>{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="lp-sec reveal" id="features">
        <h2 className="lp-h2">Everything a seller does daily,<br />in one place</h2>
        <p className="lp-lead">Stop juggling Excel, courier portals and WhatsApp threads. Every card below is live in the demo — click through and test every flow.</p>
        <div className="lp-feats">
          <button className="lp-card wide navy" onClick={openDemo}>
            <div className="between" style={{ alignItems: 'flex-start', marginBottom: 12 }}>
              <IsoDeliveryBox size={52} />
              <span className="pill" style={{ background: 'rgb(255 255 255/.12)', color: 'var(--amber-bright)' }}>4 PM pickup ready</span>
            </div>
            <h3>Orders &amp; COD, handled end-to-end</h3>
            <p>Confirm COD orders on WhatsApp before you pack, print AWB labels in bulk, and work the RTO queue with QC → restock — all from one list.</p>
            <span className="lp-mini" style={{ display: 'block' }}>
              <span style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                {[
                  ['#10482 · Priya, Kochi', '₹1,597', 'UPI Paid', 'var(--success-bg)', 'var(--success)'],
                  ['#10481 · Ankit, Jaipur', '₹2,340', 'COD — confirm', 'var(--warn-bg)', 'var(--warn)'],
                  ['#10477 · Arjun, Ahmedabad', '₹986', 'RTO · QC pending', 'var(--violet-bg)', 'var(--violet)'],
                ].map(([id, amt, s, bg, fg]) => (
                  <span key={id} style={{ flex: '1 1 150px', background: 'rgb(255 255 255/.07)', border: '1px solid rgb(255 255 255/.14)', borderRadius: 12, padding: '8px 12px' }}>
                    <span className="caption" style={{ display: 'block', color: 'var(--lp-navy-mut)' }}>{id}</span>
                    <b className="num" style={{ display: 'block', fontSize: 16, color: '#fff', margin: '2px 0 5px' }}>{amt}</b>
                    <span className="pill" style={{ background: bg, color: fg }}>{s}</span>
                  </span>
                ))}
              </span>
            </span>
          </button>
          <button className="lp-card tint-amber" onClick={openDemo}>
            <div style={{ marginBottom: 12 }}><IsoGstSeal size={50} /></div>
            <h3>GST invoices in one click</h3>
            <p>HSN-wise invoices, credit notes and a GSTR-1-ready export your CA will love.</p>
            <span className="lp-mini num" style={{ display: 'block', fontSize: 12.5 }}>
              <span className="between" style={{ paddingBottom: 5 }}>
                <b style={{ color: 'var(--lp-ink)' }}>INV-10482 · Jan pack</b>
                <span className="pill" style={{ background: 'var(--success-bg)', color: 'var(--success)' }}>GSTR-1 ready</span>
              </span>
              <span className="between" style={{ padding: '2px 0', color: 'var(--lp-mut)' }}><span>Taxable value</span><span>₹12,84,500</span></span>
              <span className="between" style={{ padding: '2px 0', color: 'var(--lp-mut)' }}><span>CGST 9% + SGST 9%</span><span>₹2,31,210</span></span>
              <span className="between" style={{ borderTop: '1px dashed var(--lp-line-2)', marginTop: 4, paddingTop: 6, color: 'var(--lp-ink)' }}><b>Pack total · 214 invoices</b><b>₹15,17,710</b></span>
            </span>
          </button>
          <button className="lp-card tint-mint" onClick={openDemo}>
            <div style={{ marginBottom: 12 }}><IsoChatBubbles size={50} /></div>
            <h3>WhatsApp campaigns</h3>
            <p>Abandoned-cart and festival sends to opted-in lists, with sent → read → ordered tracking.</p>
            <span className="lp-mini" style={{ display: 'block' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span style={{ flex: 1, minWidth: 0, background: '#fff', border: '1px solid var(--lp-line)', borderRadius: '12px 12px 12px 4px', padding: '9px 12px', fontSize: 12.5, lineHeight: 1.45, color: 'var(--lp-ink-3)' }}>
                  “Your cart is waiting — <b style={{ color: 'var(--lp-brand-d)' }}>WELCOME10</b>”
                  <span className="caption" style={{ display: 'block', marginTop: 2 }}>11:02 AM · Read <Check size={11} strokeWidth={2.5} style={{ verticalAlign: -1 }} /></span>
                </span>
                <span style={{ textAlign: 'right', flex: 'none', fontSize: 12, lineHeight: 1.65, color: 'var(--lp-mut)' }}>
                  <span><b className="num" style={{ color: 'var(--lp-ink)' }}>240</b> sent · <b className="num" style={{ color: 'var(--lp-ink)' }}>61%</b> read</span><br />
                  <span><b className="num" style={{ color: 'var(--lp-ink)' }}>18</b> orders</span>
                </span>
              </span>
            </span>
          </button>
          <button className="lp-card tint-sky" onClick={openDemo}>
            <div style={{ marginBottom: 12 }}><IsoWallet size={50} /></div>
            <h3>Payouts that reconcile</h3>
            <p>Gross → fees → TDS → net, with copyable UTRs. Every rupee explained.</p>
            <span className="lp-mini" style={{ display: 'block' }}>
              <span aria-hidden="true" style={{ display: 'flex', height: 12, borderRadius: 6, overflow: 'hidden' }}>
                <span style={{ flexGrow: 91.1, background: 'var(--lp-brand)' }} />
                <span style={{ flexGrow: 2.4, background: 'var(--amber)' }} />
                <span style={{ flexGrow: 3.9, background: 'var(--terra)' }} />
                <span style={{ flexGrow: 2.6, background: 'var(--violet)' }} />
              </span>
              <span className="between" style={{ marginTop: 9 }}>
                <span><b className="num" style={{ color: 'var(--lp-ink)', fontSize: 15 }}>₹4,72,470</b> <span style={{ color: 'var(--lp-mut)' }}>next payout · Fri</span></span>
                <span className="caption num">UTR HDFC…91F</span>
              </span>
              <span className="caption" style={{ display: 'block', marginTop: 3 }}>Gross ₹5,18,420 · deductions −₹45,950</span>
            </span>
          </button>
          <button className="lp-card tint-violet" onClick={openDemo}>
            <div style={{ marginBottom: 12 }}><IsoShelf size={50} /></div>
            <h3>Multi-warehouse stock</h3>
            <p>Reorder alerts before you stock out, purchases and transfers in two clicks.</p>
            <span className="lp-mini" style={{ display: 'block' }}>
              <span style={{ display: 'flex', gap: 8 }}>
                <span style={{ flex: '1 1 0', minWidth: 0, background: '#fff', border: '1px solid var(--lp-line)', borderRadius: 10, padding: '8px 10px' }}>
                  <b style={{ display: 'block', fontSize: 13, color: 'var(--lp-ink)' }}>Indore HQ</b>
                  <span className="caption num">2,840 units</span>
                </span>
                <span style={{ flex: '1 1 0', minWidth: 0, background: '#fff', border: '1px solid var(--lp-line)', borderRadius: 10, padding: '8px 10px' }}>
                  <b style={{ display: 'block', fontSize: 13, color: 'var(--lp-ink)' }}>Surat WH</b>
                  <span className="caption num">1,120 units</span>
                </span>
                <span style={{ flex: '1 1 0', minWidth: 0, background: 'var(--warn-bg)', borderRadius: 10, padding: '8px 10px' }}>
                  <b style={{ display: 'block', fontSize: 13, color: 'var(--warn)' }}>Lip Balm</b>
                  <span className="caption num" style={{ color: 'var(--warn)' }}>9 left · reorder</span>
                </span>
              </span>
            </span>
          </button>
          <button className="lp-card wide navy" onClick={openDemo}>
            <div className="between" style={{ alignItems: 'flex-start', marginBottom: 12 }}>
              <IsoAnalyticsBlocks size={52} />
              <span className="pill" style={{ background: 'rgb(255 255 255/.12)', color: 'var(--chart-bar-a)' }}>Annotated dips</span>
            </div>
            <h3>Analytics that explain dips</h3>
            <p>Annotated charts that tell you why Tuesday dipped — stockout, festival, or ad fatigue. Every number carries its definition and comparison period.</p>
            <span className="lp-mini" style={{ display: 'block' }}>
              {[
                ['−38%', 'Tue 9', 'Stockout — 2 SKUs hit zero', 'vs previous Tuesday', 'Stockout', 'var(--warn-bg)', 'var(--warn)'],
                ['+64%', 'Diwali week', 'Festival demand', 'vs previous week', 'Festival', 'var(--success-bg)', 'var(--success)'],
                ['4.2×→2.8×', 'Wed', 'Ad fatigue — creative since Nov', 'ROAS vs last Wed', 'Ad fatigue', 'var(--violet-bg)', 'var(--violet)'],
              ].map(([delta, when, why, vs, s, bg, fg]) => (
                <span key={s} className="between small" style={{ padding: '7px 0', borderBottom: '1px solid rgb(255 255 255/.14)' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 0 }}>
                    <span className="num" style={{ fontSize: 17, fontWeight: 800, letterSpacing: '-.02em', color: '#fff', minWidth: 86 }}>{delta}</span>
                    <span>
                      <b style={{ color: '#fff' }}>{when}</b> <span style={{ color: 'var(--lp-navy-mut)' }}>· {why} · {vs}</span>
                    </span>
                  </span>
                  <span className="pill" style={{ background: bg, color: fg, flex: 'none' }}>{s}</span>
                </span>
              ))}
            </span>
          </button>
          <button className="lp-card tint-rose" onClick={openDemo}>
            <div style={{ marginBottom: 12 }}><IsoStarCluster size={50} /></div>
            <h3>Support in Hindi + English</h3>
            <p>Real humans, 10 AM–7 PM IST. Setup help, GST questions, courier issues — in the language your team thinks in.</p>
            <span className="lp-mini" style={{ display: 'block' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span aria-hidden="true" style={{ width: 38, height: 38, borderRadius: '50%', background: 'var(--success)', color: '#fff', display: 'grid', placeItems: 'center', fontWeight: 800, fontSize: 13, flex: 'none' }}>SK</span>
                <span style={{ flex: 1, minWidth: 0 }}>
                  <b style={{ color: 'var(--lp-ink)' }}>Priya · Support</b>
                  <span className="caption" style={{ display: 'block' }}>English · हिंदी · Hinglish</span>
                </span>
                <span style={{ textAlign: 'right', flex: 'none' }}>
                  <span className="pill" style={{ background: 'var(--success-bg)', color: 'var(--success)' }}>Online · 10–7</span>
                  <span className="caption" style={{ display: 'block', marginTop: 4 }}>14-min median reply</span>
                </span>
              </span>
            </span>
          </button>
        </div>
      </section>


      <section className="lp-sec reveal">
        <h2 className="lp-h2">Sellers who quit Excel</h2>
        <p className="lp-lead">Demo stories with realistic numbers — your brand’s numbers could look like these.</p>
        <div className="lp-testis2">
          <figure className="lp-testi-feature">
            <span style={{ color: 'var(--amber)', display: 'flex' }} role="img" aria-label="5 out of 5 stars">{[0, 1, 2, 3, 4].map(i => <Star key={i} size={16} fill="currentColor" strokeWidth={0} />)}</span>
            <blockquote>“Three Excels, two WhatsApp numbers, one courier portal — that was my Monday. Now I open KartSetu and the 4 PM pickup just happens.”</blockquote>
            <div className="lp-testi-metric"><b className="num">18% → 11%</b><span>RTO rate · 1,840 orders/mo</span></div>
            <figcaption className="lp-who"><span className="ini" style={{ background: 'var(--ch-own)' }}>RA</span><span><b className="small">Rohit Agrawal</b><div className="caption">Indore · Personal-care D2C</div></span></figcaption>
          </figure>
          <div className="lp-testi-stack">
            <div className="lp-testi-mini">
              <span style={{ color: 'var(--lp-amber)', display: 'flex' }} role="img" aria-label="5 out of 5 stars">{[0, 1, 2, 3, 4].map(i => <Star key={i} size={13} fill="currentColor" strokeWidth={0} />)}</span>
              <p>“Month-end GST pack is one click. My CA asked which tool made the sheet — that has never happened before.”</p>
              <div className="lp-who"><span className="ini" style={{ background: 'var(--terra)' }}>MS</span><span><b className="small">Meera Shah</b><div className="caption">Surat · Textiles</div></span><span className="caption num" style={{ marginLeft: 'auto', fontWeight: 700, color: 'var(--lp-brand-d)' }}>720 orders/mo</span></div>
            </div>
            <div className="lp-testi-mini">
              <span style={{ color: 'var(--lp-amber)', display: 'flex' }} role="img" aria-label="5 out of 5 stars">{[0, 1, 2, 3, 4].map(i => <Star key={i} size={13} fill="currentColor" strokeWidth={0} />)}</span>
              <p>“COD confirmation on WhatsApp removed most fake orders. Returns stopped eating the Diwali margin.”</p>
              <div className="lp-who"><span className="ini" style={{ background: 'var(--ch-flp)' }}>AP</span><span><b className="small">Arjun Patel</b><div className="caption">Ahmedabad · Fashion accessories</div></span><span className="caption num" style={{ marginLeft: 'auto', fontWeight: 700, color: 'var(--lp-brand-d)' }}>₹42k RTO saved</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="lp-sec reveal" id="pricing" style={{ textAlign: 'center' }}>
        <h2 className="lp-h2">Simple ₹ pricing</h2>
        <p className="lp-lead">14-day free trial · No card required · GST invoice on every plan (+18% GST).</p>
        <div className="lp-toggle" role="group" aria-label="Billing period">
          <button className={!annual ? 'on' : ''} onClick={() => setAnnual(false)} aria-pressed={!annual}>Monthly</button>
          <button className={annual ? 'on' : ''} onClick={() => setAnnual(true)} aria-pressed={annual}>Annual <span className="lp-save-tag">−20%</span></button>
        </div>
        <div className="lp-prices">
          {plans.map(p => {
            const Art = p.art;
            return (
              <div className={`lp-price ${p.hot ? 'hot' : ''}`} key={p.name}>
                {p.hot && <span className="lp-badge">Most popular</span>}
                <span className="lp-price-art" aria-hidden="true"><Art size={38} /></span>
                <div className="bold" style={{ fontSize: 17 }}>{p.name}</div>
                <div className="caption" style={{ marginTop: 3 }}>{p.blurb}</div>
                <div className="amt num">₹{Math.round(p.m * (annual ? 0.8 : 1)).toLocaleString('en-IN')}<span className="caption" style={{ fontSize: 14, fontWeight: 600 }}>/mo{annual ? ' · billed annually' : ''}</span></div>
                <ul>{p.feats.map(f => <li key={f}><Check size={16} color="var(--lp-brand)" style={{ flex: 'none', marginTop: 2 }} />{f}</li>)}</ul>
                <button className={`lp-btn ${p.hot ? 'lp-btn-p' : 'lp-btn-w'}`} style={{ width: '100%' }} onClick={openDemo}>Start free demo</button>
              </div>
            );
          })}
        </div>
        <p className="caption" style={{ marginTop: 16 }}>UPI · Cards · Netbanking accepted · Cancel anytime and export everything</p>
      </section>

      <section className="lp-sec reveal" id="faq">
        <div className="lp-faq">
          <div>
            <span aria-hidden="true" style={{ display: 'block', marginBottom: 16 }}><IsoChatBubbles size={52} /></span>
            <h2 className="lp-h2" style={{ textAlign: 'left' }}>Questions,<br />answered straight.</h2>
            <p className="lp-lead" style={{ textAlign: 'left', margin: '0 0 20px' }}>Support 10 AM–7 PM IST, in English and हिंदी. Median first reply in this demo: 14 minutes.</p>
            <button className="lp-btn lp-btn-w" onClick={() => { setDemoModal(true); setFormErr(''); }}><MessageCircle size={16} /> Talk to us</button>
          </div>
          <div>
            {faqs.map(([q, a], i) => (
              <div className={`lp-faqitem${faq === i ? ' open' : ''}`} key={q}>
                <button aria-expanded={faq === i} onClick={() => setFaq(faq === i ? -1 : i)}>{q}<ChevronDown size={18} className={faq === i ? 'open' : ''} /></button>
                <div className={`lp-faq-a${faq === i ? ' open' : ''}`}><div className="lp-faq-a-in"><p style={{ margin: 0, padding: '0 20px 18px', color: 'var(--lp-mut)' }}>{a}</p></div></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="lp-cta-band reveal">
        <div className="lp-cta">
          <div className="lp-cta-grid">
            <div className="lp-cta-copy">
              <h2>Run your store like the <span style={{ color: 'var(--amber-bright)' }}>big brands</span> do.</h2>
              <p>Open the demo and test every flow — ship an order, download a GST sheet, send a WhatsApp campaign. Sample data, everything clicks.</p>
              <div className="row" style={{ flexWrap: 'wrap' }}>
                <button className="lp-btn lp-btn-amber" style={{ height: 50, padding: '0 26px' }} onClick={openDemo}><Play size={16} /> Open the live demo</button>
                <button className="lp-btn lp-btn-outline-dark" style={{ height: 50, padding: '0 26px' }} onClick={() => { setDemoModal(true); setFormErr(''); }}>Book a demo</button>
              </div>
              <ul className="lp-cta-checks">
                <li><Check size={14} strokeWidth={2.5} /> No card required</li>
                <li><Check size={14} strokeWidth={2.5} /> Demo data only</li>
                <li><Check size={14} strokeWidth={2.5} /> Cancel anytime</li>
              </ul>
            </div>
            <div className="lp-flow-list" aria-label="Flows you can test in the demo">
              <button type="button" className="lp-flow" onClick={openDemo}>
                <span className="lp-flow-ic" style={{ background: 'var(--amber)', color: 'var(--ink-on-amber)' }}><Truck size={18} /></span>
                <span className="lp-flow-tx"><b>Ship an order</b><span>Label, 4 PM pickup, GST invoice included</span></span>
                <ArrowRight size={16} className="arrow-shift" />
              </button>
              <button type="button" className="lp-flow" onClick={openDemo}>
                <span className="lp-flow-ic" style={{ background: 'var(--success)' }}><FileText size={18} /></span>
                <span className="lp-flow-tx"><b>Download a GST sheet</b><span>GSTR-1-ready pack in one click</span></span>
                <ArrowRight size={16} className="arrow-shift" />
              </button>
              <button type="button" className="lp-flow" onClick={openDemo}>
                <span className="lp-flow-ic" style={{ background: 'var(--terra)' }}><MessageCircle size={18} /></span>
                <span className="lp-flow-tx"><b>Send a WhatsApp campaign</b><span>Approved templates, COD confirmation built in</span></span>
                <ArrowRight size={16} className="arrow-shift" />
              </button>
            </div>
          </div>
        </div>
      </div>

      </main>
      <footer className="lp-footer">
        <div className="inner lp-foot-grid">
          <div>
            <span className="row" style={{ gap: 9 }}><LogoMark size={30} /><b style={{ fontSize: 17 }}>KartSetu</b></span>
            <p className="caption" style={{ marginTop: 12, lineHeight: 1.65, maxWidth: 270 }}>Seller OS by SetuSuite. Built for Indian D2C brands — in ₹, with GST, UPI, COD and WhatsApp built in.</p>
            <div className="row" style={{ marginTop: 16, gap: 8 }}>
              {([[Twitter, 'KartSetu on X'], [Instagram, 'KartSetu on Instagram'], [Linkedin, 'KartSetu on LinkedIn'], [Youtube, 'KartSetu on YouTube']] as [ComponentType<IconProps>, string][]).map(([Icon, lab]) => (
                <button key={lab} className="lp-soc" aria-label={lab} onClick={() => toast({ title: lab, body: 'Demo link — opens in the real build.' })}><Icon size={16} /></button>
              ))}
            </div>
          </div>
          <div><div className="lp-foot-h">Product</div>
            <div><button className="btn btn-ghost btn-sm" style={{ paddingLeft: 0 }} onClick={openDemo}>Seller OS (this demo)</button></div>
            <div><button className="btn btn-ghost btn-sm" style={{ paddingLeft: 0 }} onClick={() => toast({ title: 'PropSetu CRM', body: 'Companion real-estate CRM demo in SetuSuite.' })}>PropSetu CRM <span className="pill" style={{ background: 'var(--warn-bg)', color: 'var(--warn)', height: 20, marginLeft: 4 }}>next</span></button></div>
            <div><button className="btn btn-ghost btn-sm" style={{ paddingLeft: 0 }} onClick={() => scrollToId('pricing')}>Pricing</button></div>
            <div><button className="btn btn-ghost btn-sm" style={{ paddingLeft: 0 }} onClick={() => scrollToId('features')}>Features</button></div>
          </div>
          <div><div className="lp-foot-h">Resources</div>
            {['GST guide', 'COD playbook', 'WhatsApp templates', 'API docs'].map(l => <div key={l}><button className="btn btn-ghost btn-sm" style={{ paddingLeft: 0 }} onClick={() => toast({ title: l, body: 'Guide opens in the real build — demo links into the dashboard.' })}>{l}</button></div>)}
          </div>
          <div><div className="lp-foot-h">Company</div>
            <div><button className="btn btn-ghost btn-sm" style={{ paddingLeft: 0 }} onClick={() => scrollToId('faq')}>FAQ &amp; support</button></div>
            <div><button className="btn btn-ghost btn-sm" style={{ paddingLeft: 0 }} onClick={() => { setDemoModal(true); setFormErr(''); }}>Book a demo</button></div>
            <div><button className="btn btn-ghost btn-sm" style={{ paddingLeft: 0 }} onClick={() => toast({ title: 'Privacy', body: 'Demo build — no real data is collected or sent anywhere.' })}>Privacy</button></div>
            <div><button className="btn btn-ghost btn-sm" style={{ paddingLeft: 0 }} onClick={() => toast({ title: 'Terms', body: 'Demo build — sample data only, no real orders or payments.' })}>Terms</button></div>
          </div>
          <div>
            <div className="lp-foot-h">Seller tips, monthly</div>
            <p className="caption" style={{ lineHeight: 1.6, marginBottom: 12 }}>One practical email a month: GST changes, festival-sale checklists, RTO fixes. No spam.</p>
            {subscribed ? (
              <div className="row small" style={{ color: 'var(--lp-brand-d)', fontWeight: 700 }}><Check size={16} /> You’re in — first issue lands soon (demo).</div>
            ) : (
              <>
                <form className="row" onSubmit={e => { e.preventDefault(); if (!footEmail.includes('@')) { setFootErr('Enter a valid email address.'); return; } setFootErr(''); setSubscribed(true); toast({ title: 'Subscribed', body: `Seller tips will go to ${footEmail} (demo).` }); }}>
                  <input className="input" style={{ flex: 1, minWidth: 0 }} type="email" value={footEmail} onChange={e => { setFootEmail(e.target.value); if (footErr) setFootErr(''); }} placeholder="you@yourbrand.in" aria-label="Email for newsletter" aria-invalid={!!footErr} />
                  <button className="lp-btn lp-btn-p" style={{ height: 40, padding: '0 16px' }} type="submit">Subscribe</button>
                </form>
                {footErr && <div className="caption" role="alert" style={{ color: 'var(--danger)', fontWeight: 600, marginTop: 6 }}>{footErr}</div>}
              </>
            )}
          </div>
        </div>
        <div className="lp-foot-bar">
          <div className="inner">
            <span className="caption">© 2026 SetuSuite · Demo build — sample data, no real orders or payments</span>
            <span className="row small muted" style={{ gap: 18 }}>
              <span className="row" style={{ gap: 7 }}><LiveDot /> All systems normal</span>
              <span>Made in India</span>
            </span>
          </div>
        </div>
      </footer>

      <div className="lp-sticky">
        <span>From ₹999/mo · Free live demo</span>
        <button className="lp-btn lp-btn-amber" style={{ height: 40, padding: '0 16px' }} onClick={openDemo}>Open demo</button>
      </div>

      {demoModal && (
        <Modal title="Book a demo" sub="We’ll WhatsApp you a calendar link (mock)" onClose={() => setDemoModal(false)} footer={booked ? <button className="btn btn-primary" onClick={() => { setDemoModal(false); setBooked(false); }}>Done</button> : <><button className="btn btn-secondary" onClick={() => setDemoModal(false)}>Cancel</button><button className="btn btn-primary" onClick={book}>Confirm booking</button></>}>
          {booked ? (
            <div style={{ textAlign: 'center', padding: '14px 0' }}>
              <span className="login-check"><Check size={20} strokeWidth={2.5} /></span>
              <div className="bold" style={{ fontSize: 17, marginTop: 8 }}>Booked, {form.name || 'friend'}!</div>
              <p className="sub">KartSetu walkthrough for {form.brand || 'your brand'} · {form.orders}<br />Check WhatsApp for the calendar link (demo).</p>
            </div>
          ) : (
            <>
              <Field label="Your name"><input className="input" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Aarav Mehta" autoFocus /></Field>
              <Field label="WhatsApp mobile" error={formErr || undefined}><input className="input num" value={form.mobile} onChange={e => { setForm({ ...form, mobile: e.target.value }); if (formErr) setFormErr(''); }} placeholder="+91 98220 00000" aria-invalid={!!formErr} /></Field>
              <Field label="Brand name"><input className="input" value={form.brand} onChange={e => setForm({ ...form, brand: e.target.value })} placeholder="Kesar & Co." /></Field>
              <Field label="Monthly orders"><select className="select" value={form.orders} onChange={e => setForm({ ...form, orders: e.target.value })}>{['<100 / month', '100–500 / month', '500–2,000 / month', '2,000+ / month'].map(o => <option key={o}>{o}</option>)}</select></Field>
            </>
          )}
        </Modal>
      )}
    </div>
  );
}
