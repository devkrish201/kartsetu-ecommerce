import { useState } from 'react';
import { ArrowRight, BarChart3, Boxes, Check, ChevronDown, FileText, Instagram, LifeBuoy, Linkedin, MessageCircle, Play, Star, Truck, Twitter, Wallet, Youtube } from 'lucide-react';
import { Field, LogoMark, Modal } from './ui';
import { DashboardMock } from './LandingMock';
import { inr } from './data';

const AV = [['RA', '#0F766E'], ['MS', '#9A3412'], ['AP', '#0369A1'], ['SK', '#B45309']];
const tile = (bg: string) => ({ background: bg });

export default function Landing({ openDemo, toast }: { openDemo: () => void; toast: (t: any) => void }) {
  const [annual, setAnnual] = useState(false);
  const [faq, setFaq] = useState(0);
  const [demoModal, setDemoModal] = useState(false);
  const [booked, setBooked] = useState(false);
  const [form, setForm] = useState({ name: '', mobile: '', brand: '', orders: '100–500 / month' });
  const [footEmail, setFootEmail] = useState(''); const [subscribed, setSubscribed] = useState(false);
  const scrollToId = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  const plans = [
    { name: 'Starter', m: 999, blurb: 'For your first store', feats: ['500 orders / month', 'Own storefront', 'GST invoices', 'UPI + COD checkout'] },
    { name: 'Growth', m: 2499, hot: true, blurb: 'For scaling D2C brands', feats: ['2,000 orders / month', 'Amazon · Flipkart · Meesho sync', 'WhatsApp campaigns', 'Automations + RTO queue', 'Multi-warehouse stock'] },
    { name: 'Scale', m: 5999, blurb: 'For teams & warehouses', feats: ['Unlimited orders', '3 warehouses', 'API + webhooks', 'Priority support (10–7 IST)'] },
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
    if (!form.mobile.trim()) { toast({ title: 'Add your mobile number', kind: 'error' }); return; }
    setBooked(true); toast({ title: 'Demo booked', body: `We’ll WhatsApp ${form.mobile} a calendar link (demo).` });
  };

  return (
    <div className="land land2">
      <nav className="lp-nav">
        <span className="row" style={{ gap: 10 }}><LogoMark /><b style={{ fontFamily: '"Manrope"', fontWeight: 800, fontSize: 18, letterSpacing: '-.01em' }}>KartSetu</b><span className="caption hide-m" style={{ fontWeight: 700, color: 'var(--lp-brand)' }}>by SetuSuite</span></span>
        <span className="hide-m" style={{ display: 'flex', gap: 24 }}>
          <a href="#features">Features</a><a href="#how">How it works</a><a href="#pricing">Pricing</a><a href="#faq">FAQ</a>
          <a href="#" onClick={e => { e.preventDefault(); toast({ title: 'PropSetu (Project 2)', body: 'Real-estate CRM demo is the next build. This one is KartSetu.' }); }}>PropSetu ↗</a>
        </span>
        <span style={{ marginLeft: 'auto', display: 'flex', gap: 10 }}>
          <button className="btn btn-ghost hide-m" onClick={openDemo}>Log in</button>
          <button className="lp-btn lp-btn-p" style={{ height: 40 }} onClick={() => setDemoModal(true)}>Book a demo</button>
        </span>
      </nav>

      <header className="lp-hero">
        <h1 className="lp-h1">Sell on every channel.<br />Run it from <span className="grad">one place.</span></h1>
        <p className="lp-sub">Orders, GST invoices, UPI payouts, COD follow-ups and WhatsApp campaigns — one calm dashboard for your own store, Amazon, Flipkart and Meesho.</p>
        <div className="row" style={{ justifyContent: 'center', flexWrap: 'wrap' }}>
          <button className="lp-btn lp-btn-p" style={{ height: 50, padding: '0 26px', fontSize: 15.5 }} onClick={openDemo}><Play size={17} /> Open the live demo</button>
          <button className="lp-btn lp-btn-w" style={{ height: 50, padding: '0 26px', fontSize: 15.5 }} onClick={() => setDemoModal(true)}>Book a demo <ArrowRight size={16} /></button>
        </div>
        <div className="lp-trust">
          <span className="lp-avatars">{AV.map(([i, c]) => <span key={i} style={{ background: c }}>{i}</span>)}</span>
          <span style={{ color: '#F59E0B', display: 'flex' }}>{[0, 1, 2, 3, 4].map(i => <Star key={i} size={14} fill="currentColor" strokeWidth={0} />)}</span>
          <span><b style={{ color: 'var(--lp-ink)' }}>4.8/5</b> from 2,400+ brands · No card required · Sample data</span>
        </div>

        <div className="lp-mockwrap">
          <div className="lp-chip hide-m" style={{ right: -8, top: -20, display: 'flex', gap: 11, alignItems: 'center' }}><span className="lp-chip-ic" style={{ background: 'linear-gradient(145deg,#22C55E,#15803D)' }}><Check size={17} strokeWidth={2.5} /></span><span>Order #10482 · Paid via UPI<div className="caption" style={{ fontWeight: 600 }}>Priya · Kochi · {inr(1597)}</div></span></div>
          <div className="lp-chip hide-m" style={{ left: -8, bottom: -20, animationDelay: '.35s', display: 'flex', gap: 11, alignItems: 'center' }}><span className="lp-chip-ic" style={{ background: 'linear-gradient(145deg,#FBBF24,#D97706)' }}><FileText size={17} /></span><span>GST pack ready<div className="caption" style={{ fontWeight: 600 }}>214 invoices · January</div></span></div>
          <DashboardMock />
        </div>
        <div className="lp-logos" aria-label="Integrations">
          <span>Razorpay</span><span>Delhivery</span><span>Amazon</span><span>Flipkart</span><span>Meesho</span><span>WhatsApp Business</span><span>Tally</span>
        </div>
      </header>

      <section className="lp-sec reveal" id="features">
        <h2 className="lp-h2">Everything a seller does daily,<br />in one place</h2>
        <p className="lp-lead">Stop juggling Excel, courier portals and WhatsApp threads. Every card below is live in the demo — click through and poke everything.</p>
        <div className="lp-feats">
          <button className="lp-card wide" onClick={openDemo} style={{ font: 'inherit', cursor: 'pointer' }}>
            <span className="lp-tile" style={tile('linear-gradient(145deg,#14B8A6,#0B5E57)')}><Truck size={22} /></span>
            <h3>Orders &amp; COD, handled end-to-end</h3>
            <p>Confirm COD orders on WhatsApp before you pack, print AWB labels in bulk, and work the RTO queue with QC → restock — all from one list.</p>
            <span className="lp-mini" style={{ display: 'block' }}>
              {[['#10482 · Priya Nair, Kochi', 'UPI ✓ Paid', 'var(--success-bg)', 'var(--success)'], ['#10481 · Ankit Sharma, Jaipur', 'COD — awaiting confirm', 'var(--warn-bg)', 'var(--warn)'], ['#10477 · Arjun Patel', 'RTO · QC pending', 'var(--violet-bg)', 'var(--violet)']].map(([l, s, bg, fg]) => (
                <span key={l} className="between small" style={{ padding: '7px 0', borderBottom: '1px solid var(--lp-line)' }}><span className="bold">{l}</span><span className="pill" style={{ background: bg, color: fg }}>{s}</span></span>
              ))}
            </span>
          </button>
          <button className="lp-card" onClick={openDemo} style={{ font: 'inherit', cursor: 'pointer' }}>
            <span className="lp-tile" style={tile('linear-gradient(145deg,#F59E0B,#B45309)')}><FileText size={22} /></span>
            <h3>GST invoices in one click</h3><p>HSN-wise invoices, credit notes and a GSTR-1-ready export your CA will love.</p>
            <span className="lp-mini mono" style={{ display: 'block', fontSize: 12, color: 'var(--lp-mut)' }}>INV10482 · CGST 9% + SGST 9%<br /><b style={{ color: 'var(--lp-ink)' }}>214 invoices · Jan pack ready</b></span>
          </button>
          <button className="lp-card" onClick={openDemo} style={{ font: 'inherit', cursor: 'pointer' }}>
            <span className="lp-tile" style={tile('linear-gradient(145deg,#2BB3A3,#0F766E)')}><MessageCircle size={22} /></span>
            <h3>WhatsApp campaigns</h3><p>Abandoned-cart and festival sends to opted-in lists, with sent → read → ordered tracking.</p>
            <span className="lp-mini" style={{ display: 'block', fontSize: 12.5 }}>“Your cart is waiting — <b>WELCOME10</b>”<br /><span className="caption">240 sent · 61% read · 18 orders (demo)</span></span>
          </button>
          <button className="lp-card" onClick={openDemo} style={{ font: 'inherit', cursor: 'pointer' }}>
            <span className="lp-tile" style={tile('linear-gradient(145deg,#38BDF8,#0369A1)')}><Wallet size={22} /></span>
            <h3>Payouts that reconcile</h3><p>Gross → fees → TDS → net, with UTRs. Every rupee explained.</p>
            <span className="lp-mini mono" style={{ display: 'block', fontSize: 12, color: 'var(--lp-mut)' }}>Next payout <b style={{ color: 'var(--lp-ink)' }}>₹4,72,470</b><br />UTR HDFC2601…91F</span>
          </button>
          <button className="lp-card" onClick={openDemo} style={{ font: 'inherit', cursor: 'pointer' }}>
            <span className="lp-tile" style={tile('linear-gradient(145deg,#A78BFA,#7C3AED)')}><Boxes size={22} /></span>
            <h3>Multi-warehouse stock</h3><p>Reorder alerts before you stock out, purchases and transfers in two clicks.</p>
            <span className="lp-mini" style={{ display: 'flex', gap: 10, fontSize: 12.5 }}><span className="pill" style={{ background: 'var(--warn-bg)', color: 'var(--warn)' }}>Lip Balm · 9 left</span><span className="pill" style={{ background: 'var(--success-bg)', color: 'var(--success)' }}>Hair Oil · 412 in stock</span></span>
          </button>
          <button className="lp-card wide" onClick={openDemo} style={{ font: 'inherit', cursor: 'pointer' }}>
            <span className="lp-tile" style={tile('linear-gradient(145deg,#334155,#0E1B2E)')}><BarChart3 size={22} /></span>
            <h3>Analytics that explain dips</h3><p>Annotated charts that tell you why Tuesday dipped — stockout, festival, or ad fatigue. Every number carries its definition and comparison period.</p>
            <span className="lp-mini" style={{ display: 'flex', alignItems: 'flex-end', gap: 6, height: 56 }} aria-hidden>
              {[18, 26, 22, 13, 30, 38, 34, 44, 40, 48].map((h, i) => <span key={i} style={{ flex: 1, height: h, borderRadius: 4, background: i === 3 ? '#F59E0B' : 'linear-gradient(180deg,#2DD4BF,#0F766E)' }} />)}
            </span>
            <span className="caption">Amber dip = stockout day (demo data)</span>
          </button>
          <button className="lp-card" onClick={openDemo} style={{ font: 'inherit', cursor: 'pointer' }}>
            <span className="lp-tile" style={tile('linear-gradient(145deg,#FB7185,#BE123C)')}><LifeBuoy size={22} /></span>
            <h3>Support in Hindi + English</h3><p>Real humans, 10 AM–7 PM IST. Setup help, GST questions, courier issues — in the language your team thinks in.</p>
            <span className="lp-mini" style={{ display: 'flex', gap: 10, fontSize: 12.5 }}><span className="pill" style={{ background: 'var(--success-bg)', color: 'var(--success)' }}>WhatsApp support</span><span className="pill" style={{ background: 'var(--info-bg)', color: 'var(--info)' }}>14-min median reply</span></span>
          </button>
        </div>
      </section>

      <div className="lp-stats reveal" aria-label="Demo metrics">
        {[['₹18.4L', 'Net revenue · Jan (demo)'], ['214', 'GST invoices ready'], ['6.8%', 'RTO rate tracked daily'], ['4.2×', 'Blended ad ROAS']].map(([n, l]) => (
          <div key={l}><div className="n num">{n}</div><div className="l">{l}</div></div>
        ))}
      </div>

      <section className="lp-sec reveal" id="how">
        <h2 className="lp-h2">Live in an afternoon</h2>
        <p className="lp-lead">No developers, no migration weekend. Most brands take their first order the same day.</p>
        <div className="lp-steps">
          {[['Connect your store', 'Add your GSTIN, connect Razorpay for UPI, and link Amazon / Flipkart / Meesho — stock syncs both ways.'], ['Import your catalogue', 'CSV, Excel or marketplace sync. HSN and GST rates map automatically; conflicts show up as a fix-list.'], ['Ship your first order', 'Confirm COD on WhatsApp, print the label, hand over at the 4 PM pickup. GST invoice included.']].map(([t, d], i) => (
            <div className="lp-step" key={t}><span className="no">{i + 1}</span><h3>{t}</h3><p>{d}</p></div>
          ))}
        </div>
      </section>

      <section className="lp-sec reveal">
        <h2 className="lp-h2">Sellers who quit Excel</h2>
        <p className="lp-lead">Demo stories with realistic numbers — your brand’s numbers could look like these.</p>
        <div className="lp-testis">
          {[
            ['RA', '#0F766E', '“Three Excels, two WhatsApp numbers, one courier portal — that was my Monday. Now I open KartSetu and the 4 PM pickup just happens.”', 'Rohit Agrawal', 'Indore · Personal-care D2C', '1,840 orders/mo · RTO 18% → 11%'],
            ['MS', '#9A3412', '“Month-end GST pack is one click. My CA asked which tool made the sheet — that has never happened before.”', 'Meera Shah', 'Surat · Textiles', '720 orders/mo · CA-ready exports'],
            ['AP', '#0369A1', '“COD confirmation on WhatsApp removed most fake orders. Returns stopped eating the Diwali margin.”', 'Arjun Patel', 'Ahmedabad · Fashion accessories', '310 orders/mo · ₹42k RTO saved (Diwali)'],
          ].map(([ini, c, q, n, w, m]) => (
            <div className="lp-testi" key={n}>
              <span style={{ color: '#F59E0B', display: 'flex' }}>{[0, 1, 2, 3, 4].map(i => <Star key={i} size={15} fill="currentColor" strokeWidth={0} />)}</span>
              <p>{q}</p>
              <div className="lp-who"><span className="ini" style={{ background: `linear-gradient(145deg, ${c}, ${c}CC)`, color: '#fff' }}>{ini}</span><span><b className="small">{n}</b><div className="caption">{w}</div></span></div>
              <div className="caption num" style={{ marginTop: 12, fontWeight: 700, color: 'var(--lp-brand)' }}>{m}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="lp-sec reveal" id="pricing" style={{ textAlign: 'center' }}>
        <h2 className="lp-h2">Simple ₹ pricing</h2>
        <p className="lp-lead">14-day free trial · No card required · GST invoice on every plan (+18% GST).</p>
        <div className="lp-toggle" role="group" aria-label="Billing period">
          <button className={!annual ? 'on' : ''} onClick={() => setAnnual(false)}>Monthly</button>
          <button className={annual ? 'on' : ''} onClick={() => setAnnual(true)}>Annual <span style={{ color: '#F59E0B' }}>−20%</span></button>
        </div>
        <div className="lp-prices">
          {plans.map(p => (
            <div className={`lp-price ${p.hot ? 'hot' : ''}`} key={p.name}>
              {p.hot && <span className="lp-badge">Most popular</span>}
              <div className="bold" style={{ fontSize: 17 }}>{p.name}</div>
              <div className="caption" style={{ marginTop: 3 }}>{p.blurb}</div>
              <div className="amt num">₹{Math.round(p.m * (annual ? 0.8 : 1)).toLocaleString('en-IN')}<span className="caption" style={{ fontSize: 14, fontWeight: 600 }}>/mo{annual ? ' · billed annually' : ''}</span></div>
              <ul>{p.feats.map(f => <li key={f}><Check size={16} color="var(--lp-brand)" style={{ flex: 'none', marginTop: 2 }} />{f}</li>)}</ul>
              <button className={`lp-btn ${p.hot ? 'lp-btn-p' : 'lp-btn-w'}`} style={{ width: '100%', justifyContent: 'center' }} onClick={openDemo}>Start free demo</button>
            </div>
          ))}
        </div>
        <p className="caption" style={{ marginTop: 16 }}>UPI · Cards · Netbanking accepted · Cancel anytime and export everything</p>
      </section>

      <section className="lp-sec reveal" id="faq">
        <div className="lp-faq">
          <div>
            <h2 className="lp-h2" style={{ textAlign: 'left' }}>Questions,<br />answered straight.</h2>
            <p className="lp-lead" style={{ textAlign: 'left', margin: '0 0 20px' }}>Support 10 AM–7 PM IST, in English and हिंदी. Median first reply in this demo: 14 minutes.</p>
            <button className="lp-btn lp-btn-w" onClick={() => setDemoModal(true)}><MessageCircle size={16} /> Talk to us</button>
          </div>
          <div>
            {faqs.map(([q, a], i) => (
              <div className="lp-faqitem" key={q}>
                <button aria-expanded={faq === i} onClick={() => setFaq(faq === i ? -1 : i)}>{q}<ChevronDown size={18} className={faq === i ? 'open' : ''} /></button>
                {faq === i && <p style={{ margin: 0, padding: '0 20px 18px', color: 'var(--lp-mut)' }}>{a}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="lp-cta-band reveal">
        <div className="lp-cta">
          <h2 style={{ fontFamily: '"Manrope"', fontSize: 'clamp(26px,3.6vw,40px)', fontWeight: 800, letterSpacing: '-.02em', margin: '0 auto 12px', maxWidth: 620, position: 'relative', zIndex: 1 }}>Run your store like the big brands do.</h2>
          <p style={{ color: '#B9C9DE', maxWidth: 520, margin: '0 auto 26px', position: 'relative', zIndex: 1 }}>Open the demo and poke every button — ship an order, download a GST sheet, send a WhatsApp campaign. Sample data, everything clicks.</p>
          <div className="row" style={{ justifyContent: 'center', position: 'relative', zIndex: 1, flexWrap: 'wrap' }}>
            <button className="lp-btn lp-btn-p" style={{ height: 50, padding: '0 26px', background: '#F59E0B', color: '#141C29', boxShadow: '0 10px 24px rgb(245 158 11/.35)' }} onClick={openDemo}><Play size={17} /> Open the live demo</button>
            <button className="lp-btn" style={{ height: 50, padding: '0 26px', border: '1.5px solid rgb(255 255 255/.5)', color: '#fff', background: 'transparent' }} onClick={() => setDemoModal(true)}>Book a demo</button>
          </div>
          <div className="caption" style={{ color: '#8AA396', marginTop: 16, position: 'relative', zIndex: 1 }}>No card required · Demo data only · Cancel anytime</div>
        </div>
      </div>

      <footer className="lp-footer">
        <div className="inner lp-foot-grid">
          <div>
            <span className="row" style={{ gap: 9 }}><LogoMark size={30} /><b style={{ fontFamily: '"Manrope"', fontSize: 17 }}>KartSetu</b></span>
            <p className="caption" style={{ marginTop: 12, lineHeight: 1.65, maxWidth: 270 }}>Seller OS by SetuSuite. Built for Indian D2C brands — in ₹, with GST, UPI, COD and WhatsApp built in.</p>
            <div className="row" style={{ marginTop: 16, gap: 8 }}>
              {[[Twitter, 'KartSetu on X'], [Instagram, 'KartSetu on Instagram'], [Linkedin, 'KartSetu on LinkedIn'], [Youtube, 'KartSetu on YouTube']].map(([Icon, lab]: any) => (
                <button key={lab} className="lp-soc" aria-label={lab} onClick={() => toast({ title: lab, body: 'Demo link — opens in the real build.' })}><Icon size={16} /></button>
              ))}
            </div>
          </div>
          <div><div className="lp-foot-h">Product</div>
            <div><button className="btn btn-ghost btn-sm" style={{ paddingLeft: 0 }} onClick={openDemo}>Seller OS (this demo)</button></div>
            <div><button className="btn btn-ghost btn-sm" style={{ paddingLeft: 0 }} onClick={() => toast({ title: 'PropSetu CRM', body: 'Project 2 — real-estate CRM, built after this demo.' })}>PropSetu CRM <span className="pill" style={{ background: 'var(--warn-bg)', color: 'var(--warn)', height: 18, marginLeft: 4 }}>next</span></button></div>
            <div><button className="btn btn-ghost btn-sm" style={{ paddingLeft: 0 }} onClick={() => scrollToId('pricing')}>Pricing</button></div>
            <div><button className="btn btn-ghost btn-sm" style={{ paddingLeft: 0 }} onClick={() => scrollToId('features')}>Features</button></div>
          </div>
          <div><div className="lp-foot-h">Resources</div>
            {['GST guide', 'COD playbook', 'WhatsApp templates', 'API docs'].map(l => <div key={l}><button className="btn btn-ghost btn-sm" style={{ paddingLeft: 0 }} onClick={() => toast({ title: l, body: 'Guide opens in the real build — demo links into the dashboard below.' })}>{l}</button></div>)}
          </div>
          <div><div className="lp-foot-h">Company</div>
            <div><button className="btn btn-ghost btn-sm" style={{ paddingLeft: 0 }} onClick={() => scrollToId('faq')}>FAQ &amp; support</button></div>
            <div><button className="btn btn-ghost btn-sm" style={{ paddingLeft: 0 }} onClick={() => setDemoModal(true)}>Book a demo</button></div>
            <div><button className="btn btn-ghost btn-sm" style={{ paddingLeft: 0 }} onClick={() => toast({ title: 'Privacy', body: 'Demo build — no real data is collected or sent anywhere.' })}>Privacy</button></div>
            <div><button className="btn btn-ghost btn-sm" style={{ paddingLeft: 0 }} onClick={() => toast({ title: 'Terms', body: 'Demo build — sample data only, no real orders or payments.' })}>Terms</button></div>
          </div>
          <div>
            <div className="lp-foot-h">Seller tips, monthly</div>
            <p className="caption" style={{ lineHeight: 1.6, marginBottom: 12 }}>One practical email a month: GST changes, festival-sale checklists, RTO fixes. No spam.</p>
            {subscribed ? (
              <div className="row small" style={{ color: 'var(--lp-brand-d)', fontWeight: 700 }}><Check size={16} /> You’re in — first issue lands soon (demo).</div>
            ) : (
              <form className="row" onSubmit={e => { e.preventDefault(); if (!footEmail.includes('@')) { toast({ title: 'Enter a valid email', kind: 'error' }); return; } setSubscribed(true); toast({ title: 'Subscribed', body: `Seller tips will go to ${footEmail} (demo).` }); }}>
                <input className="input" style={{ flex: 1, minWidth: 0 }} type="email" value={footEmail} onChange={e => setFootEmail(e.target.value)} placeholder="you@yourbrand.in" aria-label="Email for newsletter" />
                <button className="lp-btn lp-btn-p" style={{ height: 40, padding: '0 16px' }} type="submit">Subscribe</button>
              </form>
            )}
          </div>
        </div>
        <div className="lp-foot-bar">
          <div className="inner">
            <span className="caption">© 2026 SetuSuite · Demo build — sample data, no real orders or payments</span>
            <span className="row small muted" style={{ gap: 18 }}>
              <span className="row" style={{ gap: 6 }}><span style={{ width: 8, height: 8, borderRadius: 99, background: '#22C55E', display: 'inline-block' }} />All systems normal</span>
              <span>Made in India</span>
            </span>
          </div>
        </div>
      </footer>

      <div className="lp-sticky">
        <span>₹999/mo se shuru · Demo free</span>
        <button className="lp-btn lp-btn-p" style={{ height: 38, padding: '0 16px', background: '#F59E0B', color: '#141C29' }} onClick={openDemo}>Open demo</button>
      </div>

      {demoModal && (
        <Modal title="Book a demo" sub="We’ll WhatsApp you a calendar link (mock)" onClose={() => setDemoModal(false)} footer={booked ? <button className="btn btn-primary" onClick={() => { setDemoModal(false); setBooked(false); }}>Done</button> : <><button className="btn btn-secondary" onClick={() => setDemoModal(false)}>Cancel</button><button className="btn btn-primary" onClick={book}>Confirm booking</button></>}>
          {booked ? (
            <div style={{ textAlign: 'center', padding: '14px 0' }}>
              <Check size={48} strokeWidth={1.5} color="var(--brand)" style={{ margin: '0 auto' }} />
              <div className="bold" style={{ fontSize: 17, marginTop: 8 }}>Booked, {form.name || 'friend'}!</div>
              <p className="sub">KartSetu walkthrough for {form.brand || 'your brand'} · {form.orders}<br />Check WhatsApp for the calendar link (demo).</p>
            </div>
          ) : (
            <>
              <Field label="Your name"><input className="input" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Aarav Mehta" autoFocus /></Field>
              <Field label="WhatsApp mobile"><input className="input num" value={form.mobile} onChange={e => setForm({ ...form, mobile: e.target.value })} placeholder="+91 98220 00000" /></Field>
              <Field label="Brand name"><input className="input" value={form.brand} onChange={e => setForm({ ...form, brand: e.target.value })} placeholder="Kesar & Co." /></Field>
              <Field label="Monthly orders"><select className="select" value={form.orders} onChange={e => setForm({ ...form, orders: e.target.value })}>{['<100 / month', '100–500 / month', '500–2,000 / month', '2,000+ / month'].map(o => <option key={o}>{o}</option>)}</select></Field>
            </>
          )}
        </Modal>
      )}
    </div>
  );
}
