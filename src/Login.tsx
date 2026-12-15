import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowUpRight, Check, CheckCircle2, ShieldCheck, Smartphone } from './icons';
import { LogoMark } from './ui';
import { IsoDashboardPlanes } from './illustrations';

const DEMO_PHONE = '9822044000';
const DEMO_OTP = '123456';

export default function Login({ onSuccess, onBack }: { onSuccess: () => void; onBack: () => void }) {
  const [step, setStep] = useState<'phone' | 'otp' | 'done'>('phone');
  const [phone, setPhone] = useState('');
  const [err, setErr] = useState('');
  const [shake, setShake] = useState(0);
  const [otp, setOtp] = useState<string[]>(Array(6).fill(''));
  const [resend, setResend] = useState(0);
  const refs = useRef<(HTMLInputElement | null)[]>([]);
  const firstRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (step === 'phone') firstRef.current?.focus();
    if (step === 'otp') refs.current[0]?.focus();
  }, [step]);

  useEffect(() => {
    if (resend <= 0) return;
    const id = setInterval(() => setResend(s => Math.max(0, s - 1)), 1000);
    return () => clearInterval(id);
  }, [resend]);

  const sendOtp = () => {
    if (!/^[6-9]\d{9}$/.test(phone)) {
      setErr('Enter a valid 10-digit Indian mobile number.');
      setShake(s => s + 1);
      return;
    }
    setErr('');
    setStep('otp');
    setResend(30);
  };

  const applyPaste = (raw: string) => {
    const d = raw.replace(/\D/g, '').slice(0, 6);
    if (!d) return;
    const six = d.split('');
    setOtp([...six, ...Array(6 - six.length).fill('')]);
    if (err) setErr('');
    refs.current[Math.min(5, d.length - 1)]?.focus();
  };

  const setDigit = (i: number, v: string) => {
    const d = v.replace(/\D/g, '');
    if (!d) { const n = [...otp]; n[i] = ''; setOtp(n); return; }
    if (d.length > 1) { applyPaste(d); return; }
    const n = [...otp];
    n[i] = d.slice(-1);
    setOtp(n);
    if (err) setErr('');
    if (i < 5) refs.current[i + 1]?.focus();
  };

  const verify = (code?: string) => {
    const val = code ?? otp.join('');
    if (val === DEMO_OTP) {
      setErr('');
      setStep('done');
      setTimeout(onSuccess, 900);
    } else {
      setErr('Incorrect OTP. Demo code is 123456 — check the hint below.');
      setShake(s => s + 1);
    }
  };

  const onKey = (i: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[i] && i > 0) refs.current[i - 1]?.focus();
    if (e.key === 'ArrowLeft' && i > 0) refs.current[i - 1]?.focus();
    if (e.key === 'ArrowRight' && i < 5) refs.current[i + 1]?.focus();
    if (e.key === 'Enter' && otp.join('').length === 6) verify();
  };

  return (
    <div className="login-shell">
      <aside className="login-panel">
        <div className="login-brand"><LogoMark size={34} /><span>KartSetu</span></div>
        <h1 className="login-h">Your store,<br />on one calm screen.</h1>
        <p className="login-sub">Orders, GST invoices, UPI payouts and WhatsApp — built for Indian sellers, in ₹.</p>
        <div className="login-chips">
          <span className="login-chip"><b className="num">₹18.4L</b><span>Jan sales · <ArrowUpRight size={14} color="var(--amber)" /> 12.4%</span></span>
          <span className="login-chip"><b className="num">214</b><span>GST invoices ready</span></span>
          <span className="login-chip"><b className="num">4.2×</b><span>Ad ROAS</span></span>
        </div>
        <div style={{ margin: '26px 0 18px', position: 'relative', zIndex: 1 }}>
          <IsoDashboardPlanes />
        </div>
        <div className="login-quote">
          <p>“Ab subah KartSetu kholta hoon — 4 baje gaadi nikal jaati hai.”</p>
          <div className="row" style={{ gap: 10, marginTop: 12 }}>
            <span className="avatar sm" style={{ background: 'var(--brand)', color: '#fff' }}>RA</span>
            <span style={{ fontSize: 12.5, color: 'var(--sidebar-hero-mut)' }}><b style={{ color: '#fff' }}>Rohit Agrawal</b><br />Indore · 1,840 orders/mo (demo story)</span>
          </div>
        </div>
      </aside>

      <main className="login-main">
        <button className="btn btn-ghost btn-sm login-back" onClick={onBack}><ArrowLeft size={16} /> Back to website</button>
        <div className="login-card">
          <div className="login-steps" aria-label="Login steps">
            <span className={step === 'phone' ? 'on' : 'done'}><i>1</i> Mobile</span>
            <span className="login-dash" />
            <span className={step === 'otp' ? 'on' : step === 'done' ? 'done' : ''}><i>2</i> OTP</span>
          </div>

          {step === 'phone' && (
            <>
              <h2 className="login-title">Welcome back</h2>
              <p className="login-text">Enter your mobile number — we’ll send a one-time passcode. Demo only, no real SMS.</p>
              <div className="field" key={shake}>
                <label htmlFor="login-phone">Mobile number</label>
                <div className={`login-phone ${shake ? 'shake' : ''}`}>
                  <span className="login-cc">+91</span>
                  <input id="login-phone" ref={firstRef} className="input num" style={{ border: 0, boxShadow: 'none' }} type="tel" inputMode="numeric" autoComplete="tel-national" placeholder="98220 44000" maxLength={10} value={phone}
                    onChange={e => { setPhone(e.target.value.replace(/\D/g, '').slice(0, 10)); if (err) setErr(''); }}
                    onKeyDown={e => { if (e.key === 'Enter') sendOtp(); }} aria-invalid={!!err} aria-describedby={err ? 'login-err' : undefined} />
                </div>
                {err && <div className="err" id="login-err" role="alert">{err}</div>}
              </div>
              <button className="btn btn-primary login-cta" onClick={sendOtp}><Smartphone size={16} /> Send OTP</button>
              <button className="btn btn-ghost login-demo" onClick={() => { setPhone(DEMO_PHONE); setErr(''); firstRef.current?.focus(); }}>Use demo number · 98220 44000</button>
              <p className="caption login-fine">Demo login — any valid 10-digit Indian number works. By continuing you agree to the demo terms.</p>
            </>
          )}

          {step === 'otp' && (
            <>
              <h2 className="login-title">Enter OTP</h2>
              <p className="login-text">Sent to <b className="num">+91 {phone.slice(0, 2)}•••••{phone.slice(-4)}</b>. Demo code is shown below — no phone needed.</p>
              <div className={`login-otp ${shake ? 'shake' : ''}`} key={shake} role="group" aria-label="One-time passcode">
                {otp.map((d, i) => (
                  <input key={i} ref={el => { refs.current[i] = el; }} className="input num login-box" value={d} inputMode="numeric" autoComplete={i === 0 ? 'one-time-code' : 'off'} maxLength={1}
                    onChange={e => setDigit(i, e.target.value)}
                    onPaste={e => { e.preventDefault(); applyPaste(e.clipboardData.getData('text')); }}
                    onKeyDown={e => onKey(i, e)}
                    onFocus={e => e.target.select()}
                    aria-label={`OTP digit ${i + 1}`}
                    aria-invalid={!!err} />
                ))}
              </div>
              {err && <div className="err" role="alert" style={{ marginTop: 10 }}>{err}</div>}
              <div className="login-demo-strip"><ShieldCheck size={16} /> Demo OTP: <b className="num">123456</b> · type or paste all 6 digits</div>
              <button className="btn btn-primary login-cta" disabled={otp.join('').length < 6} onClick={() => verify()} style={{ marginTop: 16 }}>Verify &amp; sign in</button>
              <div className="between" style={{ marginTop: 14 }}>
                <button className="btn btn-ghost btn-sm" onClick={() => { setStep('phone'); setErr(''); }}><ArrowLeft size={14} /> Change number</button>
                {resend > 0
                  ? <span className="caption num">Resend in {resend}s</span>
                  : <button className="btn btn-ghost btn-sm" style={{ color: 'var(--brand)', fontWeight: 700 }} onClick={() => { setResend(30); setOtp(Array(6).fill('')); refs.current[0]?.focus(); }}>Resend OTP</button>}
              </div>
            </>
          )}

          {step === 'done' && (
            <div style={{ textAlign: 'center', padding: '18px 0 8px' }}>
              <span className="login-check"><Check size={20} strokeWidth={2.6} /></span>
              <h2 className="login-title">Welcome back, Aarav</h2>
              <p className="login-text" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, justifyContent: 'center' }}><CheckCircle2 size={16} color="var(--success)" /> Verified · Opening Kesar &amp; Co. store…</p>
            </div>
          )}
        </div>
        <p className="caption login-secure"><ShieldCheck size={14} /> Secured demo · No real data leaves this browser</p>
      </main>
    </div>
  );
}
