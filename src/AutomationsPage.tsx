import { useState, type DragEvent, type KeyboardEvent as ReactKeyboardEvent } from 'react';
import { CheckCircle2, Clock, MoreVertical, PauseCircle, Users, X, Zap } from './icons';
import { Field, LiveDot, Modal } from './ui';
import { IsoBell, IsoChatBubbles, IsoDeliveryBox, IsoLightning, IsoStarCluster } from './illustrations';
import { CountVal } from './Count';
import { SegBar } from './SegBar';
import { TableShell } from './Table';
import { PageHead, type Ctx } from './pages2';
import './AutomationsPage.css';

const RULE_ART: Record<string, (p: { size?: number }) => React.ReactNode> = {
  'COD confirmation': (p) => <IsoChatBubbles {...p} />,
  'Low-stock alert to owner': (p) => <IsoBell {...p} />,
  'Thank-you + review ask': (p) => <IsoStarCluster {...p} />,
  'Abandoned cart': (p) => <IsoDeliveryBox {...p} />,
};
const RuleArt = ({ name, size = 38 }: { name: string; size?: number }) => (
  <span className="rule-art" aria-hidden="true">{(RULE_ART[name] ?? ((p: { size?: number }) => <IsoLightning {...p} />))({ size })}</span>
);

interface Rule { name: string; trigger: string; action: string; runs: number; ok: boolean; on: boolean }

export function AutomationsPage({ ctx }: { ctx: Ctx }) {
  const [rules, setRules] = useState<Rule[]>([
    { name: 'COD confirmation', trigger: 'New COD order', action: 'Send WhatsApp “Confirm your order”', runs: 312, ok: true, on: true },
    { name: 'Low-stock alert to owner', trigger: 'Stock ≤ reorder point', action: 'Bell + WhatsApp to Aarav', runs: 48, ok: true, on: true },
    { name: 'Thank-you + review ask', trigger: 'Delivered + 3 days', action: 'WhatsApp with review link', runs: 1240, ok: true, on: false },
    { name: 'Abandoned cart', trigger: 'Cart idle 2 hours', action: 'WhatsApp with WELCOME10', runs: 240, ok: true, on: true },
  ]);
  const [testResult, setTestResult] = useState('');
  const [asec, setAsec] = useState('All');
  const [addOpen, setAddOpen] = useState(false);
  const [rForm, setRForm] = useState({ name: '', trigger: 'New order above ₹2,000', action: 'Send WhatsApp VIP greeting' });
  const [rErr, setRErr] = useState('');
  const [dragName, setDragName] = useState<string | null>(null);

  const moveRule = (fromName: string, toName: string) => {
    if (fromName === toName) return;
    setRules(rs => {
      const from = rs.findIndex(r => r.name === fromName);
      const to = rs.findIndex(r => r.name === toName);
      if (from < 0 || to < 0) return rs;
      const next = [...rs];
      const [item] = next.splice(from, 1);
      next.splice(to, 0, item);
      return next;
    });
  };
  const onDragOverRow = (e: DragEvent, targetName: string) => {
    e.preventDefault();
    if (dragName && dragName !== targetName) moveRule(dragName, targetName);
  };
  const onGripKey = (e: ReactKeyboardEvent, name: string) => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    e.preventDefault();
    const idx = rules.findIndex(r => r.name === name);
    const swapIdx = e.key === 'ArrowDown' ? idx + 1 : idx - 1;
    if (swapIdx < 0 || swapIdx >= rules.length) return;
    moveRule(name, rules[swapIdx].name);
  };

  const shown = rules.filter(r => asec === 'All' || (asec === 'Active' ? r.on : !r.on));

  return (
    <>
      <PageHead title="Automations" sub="Trigger → action rules, auto-run" art={<IsoLightning size={46} />}>
        <button className="btn btn-primary" onClick={() => { setAddOpen(true); setRErr(''); }}><Zap size={16} /> New automation</button>
      </PageHead>

      <SegBar
        noun="rules"
        total={rules.length}
        active={asec}
        onSelect={setAsec}
        segments={[
          { key: 'Active', label: 'Active', count: rules.filter(r => r.on).length, bg: 'var(--success-bg)', fg: 'var(--success)' },
          { key: 'Paused', label: 'Paused', count: rules.filter(r => !r.on).length, bg: 'var(--surface2)', fg: 'var(--ink2)' },
        ]}
        right={<>Runs (30d) <CountVal value={rules.reduce((s, r) => s + r.runs, 0)} /> · Success <CountVal value={100} suffix="%" /></>}
      />

      <TableShell style={{ marginBottom: 20 }}>
        {shown.map((r, i) => (
          <div
            key={r.name}
            className={`rule-row${dragName === r.name ? ' dragging' : ''}`}
            style={{ borderTop: i > 0 ? '1px solid var(--line)' : 'none' }}
            onDragOver={e => onDragOverRow(e, r.name)}
            onDrop={e => e.preventDefault()}
          >
            <div className="between" style={{ flexWrap: 'wrap', gap: 12 }}>
              <div className="row" style={{ gap: 12 }}>
                <button
                  type="button"
                  className="rule-grip"
                  draggable
                  aria-label={`Reorder ${r.name} — drag, or use arrow keys`}
                  onDragStart={e => { setDragName(r.name); e.dataTransfer.effectAllowed = 'move'; }}
                  onDragEnd={() => setDragName(null)}
                  onKeyDown={e => onGripKey(e, r.name)}
                >
                  <MoreVertical size={16} aria-hidden />
                </button>
                <RuleArt name={r.name} size={38} />
                <div>
                  <div className="row" style={{ gap: 8 }}>
                    {r.on && <LiveDot />}
                    <b>{r.name}</b>
                  </div>
                  <div className="caption num" style={{ marginTop: 3 }}>{r.trigger} → {r.action} · {r.runs} runs (30d) · {r.ok ? '100% success' : ''}</div>
                </div>
              </div>
              <div className="row">
                <button className="btn btn-secondary btn-sm" onClick={() => { setTestResult(`Test run: “${r.name}” fired cleanly (mock — no real message sent)`); ctx.toast({ title: 'Test passed', body: r.name }); }}><Zap size={14} /> Test</button>
                <button className={`switch ${r.on ? 'on' : ''}`} role="switch" aria-checked={r.on} aria-label={`Toggle ${r.name}`} onClick={() => { setRules(rs => rs.map(x => x.name === r.name ? { ...x, on: !x.on } : x)); ctx.toast({ title: `${r.name}: ${r.on ? 'Paused' : 'Activated'}` }); }} />
              </div>
            </div>
          </div>
        ))}
      </TableShell>

      {testResult && (
        <div className="banner success">
          <CheckCircle2 size={16} />
          <span style={{ flex: 1 }}>{testResult}</span>
          <button className="icon-btn quiet" style={{ width: 36, height: 36 }} onClick={() => setTestResult('')} aria-label="Dismiss test banner"><X size={16} /></button>
        </div>
      )}

      <TableShell>
        <div style={{ padding: '18px 20px 10px' }}><h2>Recent runs</h2><div className="caption">Latest automated executions across WhatsApp and alerts</div></div>
        <div className="tbl-wrap">
          <table className="tbl">
            <thead><tr><th><span className="th-lbl"><Clock size={14} /> Time</span></th><th><span className="th-lbl"><Zap size={14} /> Rule</span></th><th><span className="th-lbl"><Users size={14} /> For</span></th><th><span className="th-lbl"><CheckCircle2 size={14} /> Result</span></th><th><span className="th-lbl"><Clock size={14} /> Duration</span></th></tr></thead>
            <tbody>
              {([
                ['11:44 AM', 'COD confirmation', 'Order #10481 · Ankit', true, 'Sent · replied YES', '0.8s'],
                ['11:02 AM', 'Abandoned cart', 'Priya N. · cart ₹1,597', true, 'Sent · clicked', '1.1s'],
                ['9:15 AM', 'Low-stock alert', 'Lip Balm Cocoa (9 left)', true, 'Alerted owner', '0.4s'],
                ['Yesterday', 'Thank-you + review', 'Order #10462', false, 'Paused rule', '—'],
              ] as [string, string, string, boolean, string, string][]).map(([t, rule, target, ok, res, dur]) => (
                <tr key={rule + t}>
                  <td className="small num">{t}</td>
                  <td className="small bold"><span className="row" style={{ gap: 7 }}><RuleArt name={rule} size={22} />{rule}</span></td>
                  <td className="small">{target}</td>
                  <td className="small"><span className="row" style={{ gap: 5, color: ok ? 'var(--success)' : 'var(--ink3)' }}>{ok ? <CheckCircle2 size={14} /> : <PauseCircle size={14} />}{res}</span></td>
                  <td className="small num">{dur}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </TableShell>

      {addOpen && (
        <Modal title="New automation" onClose={() => setAddOpen(false)} footer={<><button className="btn btn-secondary" onClick={() => setAddOpen(false)}>Cancel</button><button className="btn btn-primary" onClick={() => { if (!rForm.name.trim()) { setRErr('Give this rule a clear name.'); return; } setRules(rs => [{ name: rForm.name.trim(), trigger: rForm.trigger, action: rForm.action, runs: 0, ok: true, on: true }, ...rs]); ctx.toast({ title: 'Automation created', body: rForm.name.trim() }); setAddOpen(false); setRForm({ name: '', trigger: 'New order above ₹2,000', action: 'Send WhatsApp VIP greeting' }); }}>Create rule</button></>}>
          <Field label="Rule name" error={rErr || undefined}><input className="input" value={rForm.name} onChange={e => { setRForm({ ...rForm, name: e.target.value }); setRErr(''); }} placeholder="e.g. High-value COD alert" autoFocus aria-invalid={!!rErr} /></Field>
          <Field label="When (trigger)"><select className="select" value={rForm.trigger} onChange={e => setRForm({ ...rForm, trigger: e.target.value })}><option>New order above ₹2,000</option><option>RTO marked by courier</option><option>Order delivered + 5 days</option></select></Field>
          <Field label="Then (action)"><select className="select" value={rForm.action} onChange={e => setRForm({ ...rForm, action: e.target.value })}><option>Send WhatsApp VIP greeting</option><option>Alert owner on WhatsApp</option><option>Request partial-COD advance</option></select></Field>
        </Modal>
      )}
    </>
  );
}
