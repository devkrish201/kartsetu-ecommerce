import { useState } from 'react';
import { AlertTriangle, Check, CheckCircle2, Moon, Palette, Plus, ShieldCheck, Sun, Trash2 } from './icons';
import { COLOR_THEMES } from './data';
import { Avatar, Field, Modal, Pill } from './ui';
import { IsoGstSeal } from './illustrations';
import { CountVal } from './Count';
import { StatArt } from './StatArt';
import { PageHead, type Ctx } from './pages2';

/* ---------------- Settings ---------------- */
export function SettingsPage({ ctx }: { ctx: Ctx }) {
  const [storeName, setStoreName] = useState('Kesar & Co.');
  const [gstin, setGstin] = useState('27AAKCK1234F1Z5');
  const [gstState, setGstState] = useState<'idle' | 'checking' | 'ok'>('ok');
  const [prefs, setPrefs] = useState<Record<string, boolean>>({ 'New order': true, 'Low stock': true, 'Payout released': true, 'GST reminder': true, 'Review received': false });
  const [apiKey, setApiKey] = useState<string | null>(null);
  const [keyRevoked, setKeyRevoked] = useState(false);
  const [invite, setInvite] = useState(false);
  const [email, setEmail] = useState('');
  const [emailErr, setEmailErr] = useState('');
  const [team, setTeam] = useState([['Aarav Mehta', 'Owner'], ['Sana Khan', 'Manager'], ['Rohit Desai', 'Staff · Shipping']]);

  const toggle = (k: string) => setPrefs(p => ({ ...p, [k]: !p[k] }));
  const verifyGst = () => {
    setGstState('checking');
    setTimeout(() => {
      const valid = gstin.replace(/\s/g, '').length === 15;
      setGstState(valid ? 'ok' : 'idle');
      ctx.toast({ title: valid ? 'GSTIN verified · Active' : 'Check GSTIN format', body: valid ? 'Kesar & Co. · Pune · Active' : 'GSTIN must be 15 characters.', kind: valid ? 'success' : 'error' });
    }, 600);
  };

  return (
    <>
      <PageHead title="Settings" sub="Store, taxes, team, notifications & API" art={<IsoGstSeal size={46} />}>
        <button className="btn btn-primary" onClick={() => ctx.toast({ title: 'Settings saved', body: 'Changes apply to your storefront instantly (demo).' })}><Check size={16} /> Save changes</button>
      </PageHead>

      <div className="metric-band-4">
        <div className="metric-cell"><div className="k-head"><span className="row" style={{ gap: 7 }}><StatArt kind="store" size={28} />Storefront</span></div><div className="k-val num" style={{ fontSize: 20 }}>{storeName}</div><div className="caption">own storefront</div></div>
        <div className="metric-cell"><div className="k-head"><span className="row" style={{ gap: 7 }}><StatArt kind="gstin" size={28} />GSTIN</span></div><div className="k-val num" style={{ fontSize: 20, color: gstState === 'ok' ? 'var(--success)' : 'var(--warn)' }}>{gstState === 'ok' ? 'Verified' : 'Pending'}</div><div className="caption num">{gstin}</div></div>
        <div className="metric-cell"><div className="k-head"><span className="row" style={{ gap: 7 }}><StatArt kind="team" size={28} />Team seats</span></div><div className="k-val num" style={{ fontSize: 22 }}><CountVal value={team.length} suffix=" active" /></div><div className="caption">owner + staff</div></div>
        <div className="metric-cell"><div className="k-head"><span className="row" style={{ gap: 7 }}><StatArt kind="api" size={28} />API keys</span></div><div className="k-val num" style={{ fontSize: 22 }}><CountVal value={keyRevoked ? 0 : 1} suffix=" active" /></div><div className="caption">{keyRevoked ? 'revoked — rotate to restore' : 'last used 2h ago'}</div></div>
      </div>

      <div className="grid-equal">
        <section className="region" style={{ marginBottom: 0 }}>
          <div className="region-head"><div><h2>Store profile</h2><div className="caption">Legal details printed on customer GST invoices</div></div></div>
          <Field label="Store name"><input className="input" value={storeName} onChange={e => setStoreName(e.target.value)} /></Field>
          <Field label="Support phone"><input className="input num" defaultValue="+91 98220 44000" /></Field>
          <Field label="GSTIN" hint={gstState === 'ok' ? <><CheckCircle2 size={14} color="var(--success)" /> Verified · Active · Legal name auto-fetched</> : '15 characters: 2 state + 10 PAN + 1 entity + Z + check'}>
            <div className="row">
              <input className="input num" value={gstin} onChange={e => { setGstin(e.target.value.toUpperCase()); setGstState('idle'); }} style={{ flex: 1 }} />
              <button className="btn btn-secondary" onClick={verifyGst} disabled={gstState === 'checking'}><ShieldCheck size={14} /> {gstState === 'checking' ? 'Verifying…' : 'Verify'}</button>
            </div>
          </Field>
          <Field label="Payments">
            <div className="small muted row" style={{ flexWrap: 'wrap', gap: 6 }}>
              <span>Razorpay (UPI/cards)</span>
              <Pill bg="var(--success-bg)" fg="var(--success)"><Check size={14} /> Connected</Pill>
              <span>· COD enabled · Block COD above ₹4,999</span>
            </div>
          </Field>
        </section>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div className="region-tint">
            <div className="region-head"><div><h2>Notifications</h2><div className="caption">In-app + email · WhatsApp for order events</div></div></div>
            {Object.entries(prefs).map(([k, v]) => (
              <div className="alert-row" key={k}>
                <span style={{ flex: 1 }} className="small bold">{k}</span>
                <button className={`switch ${v ? 'on' : ''}`} role="switch" aria-checked={v} aria-label={`Toggle ${k}`} onClick={() => toggle(k)} />
              </div>
            ))}
          </div>
          <div className="region-tint">
            <div className="region-head"><div><h2>Team</h2></div><button className="btn btn-secondary btn-sm" onClick={() => { setInvite(true); setEmailErr(''); }}><Plus size={14} /> Invite</button></div>
            {team.map(([n, r]) => (
              <div className="alert-row" key={n}><Avatar name={n} size={28} className="sm" /><div style={{ flex: 1, minWidth: 0 }}><b className="small">{n}</b><div className="caption">{r}</div></div><Pill bg="var(--success-bg)" fg="var(--success)"><Check size={14} /> Active</Pill></div>
            ))}
            <p className="caption" style={{ marginTop: 10 }}>Staff see masked phone numbers. Only Owner/Admin can export finance or revoke API keys.</p>
          </div>
        </div>
      </div>

      <section className="region" style={{ marginBottom: 24 }}>
        <div className="region-head">
          <div>
            <div className="row" style={{ gap: 8 }}><Palette size={18} color="var(--brand)" /><h2>Appearance &amp; color theme</h2></div>
            <div className="caption">11 curated ecommerce themes — every palette adapts to both Light and Dark mode</div>
          </div>
          <button className="btn btn-secondary btn-sm" onClick={() => { ctx.setDark(d => !d); ctx.toast({ title: ctx.dark ? 'Light mode' : 'Dark mode', body: 'Appearance updated.' }); }}>
            {ctx.dark ? <Sun size={14} /> : <Moon size={14} />} {ctx.dark ? 'Light mode' : 'Dark mode'}
          </button>
        </div>
        <div className="theme-grid">
          {COLOR_THEMES.map(t => {
            const on = ctx.colorTheme === t.id;
            return (
              <button
                key={t.id}
                type="button"
                className={`theme-swatch ${on ? 'on' : ''}`}
                aria-pressed={on}
                onClick={() => { ctx.setColorTheme(t.id); ctx.toast({ title: `Theme: ${t.name}`, body: ctx.dark ? 'Dark mode active.' : 'Light mode active.' }); }}
              >
                <span className="theme-dot" style={{ background: `linear-gradient(135deg, ${ctx.dark ? t.darkSwatch : t.lightSwatch} 65%, ${t.accentSwatch} 65%)` }} />
                <span style={{ flex: 1, minWidth: 0, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{t.name}</span>
                {on && <Check size={14} color="var(--brand)" />}
              </button>
            );
          })}
        </div>
      </section>

      <section className="region">
        <div className="region-head">
          <div><h2>API keys</h2><div className="caption">Keys are shown once — store them safely</div></div>
          <button className="btn btn-secondary btn-sm" onClick={() => { setKeyRevoked(false); setApiKey('sk_live_KC_' + Math.random().toString(36).slice(2, 10) + 'a91f'); }}><Plus size={14} /> Create key</button>
        </div>
        <div className="between small" style={{ flexWrap: 'wrap' }}>
          <span className="row" style={{ gap: 8 }}><StatArt kind="api" size={26} /><span className="num muted" style={{ textDecoration: keyRevoked ? 'line-through' : undefined }}>sk_live_KC_••••••••a91f · {keyRevoked ? 'Revoked' : 'created 12 Jan · last used 2h ago'}</span></span>
          {keyRevoked
            ? <Pill bg="var(--danger-bg)" fg="var(--danger)">Revoked</Pill>
            : <button className="btn btn-ghost btn-sm danger" onClick={() => { setKeyRevoked(true); ctx.toast({ title: 'Key revoked (demo)', body: 'Integrations using this key will fail until updated.' }); }}><Trash2 size={14} /> Revoke</button>}
        </div>
      </section>

      {apiKey && (
        <Modal title="Your new API key" sub="Copy it now — shown only once" onClose={() => setApiKey(null)} footer={<button className="btn btn-primary" onClick={() => { navigator.clipboard?.writeText(apiKey); ctx.toast({ title: 'Copied to clipboard', body: 'Key saved. Keep it secret.' }); setApiKey(null); }}>Copy &amp; done</button>}>
          <div className="num small" style={{ padding: 14, background: 'var(--surface2)', borderRadius: 'var(--r-inner)', wordBreak: 'break-all' }}>{apiKey}</div>
          <p className="caption" style={{ marginTop: 10, display: 'flex', alignItems: 'center', gap: 6 }}><AlertTriangle size={14} color="var(--warn)" /> Anyone with this key can read orders &amp; products via the API (demo — no live calls).</p>
        </Modal>
      )}

      {invite && (
        <Modal title="Invite team member" onClose={() => setInvite(false)} footer={<><button className="btn btn-secondary" onClick={() => setInvite(false)}>Cancel</button><button className="btn btn-primary" onClick={() => { if (!email.includes('@')) { setEmailErr('Enter a valid work email address.'); return; } setTeam(ts => [...ts, [email.split('@')[0], 'Manager (invited)']]); ctx.toast({ title: 'Invite sent', body: `${email} invited as Manager (demo).` }); setInvite(false); setEmail(''); }}>Send invite</button></>}>
          <Field label="Email" error={emailErr || undefined}><input className="input" type="email" value={email} onChange={e => { setEmail(e.target.value); setEmailErr(''); }} placeholder="name@company.com" autoFocus aria-invalid={!!emailErr} /></Field>
          <Field label="Role" hint="Manager: orders, products, marketing. No finance export."><select className="select"><option>Manager</option><option>Staff</option><option>Viewer</option></select></Field>
        </Modal>
      )}
    </>
  );
}
