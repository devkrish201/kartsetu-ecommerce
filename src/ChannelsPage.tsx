import { useEffect, useState } from 'react';
import { CheckCircle2, CircleDot, Eye, Globe, Plus, RefreshCw } from './icons';
import { LiveDot, Pill } from './ui';
import { ChannelArt, type ChannelId } from './ChannelArt';
import { IsoChannels } from './illustrations';
import { PageHead, type Ctx } from './pages2';

/* ---------------- Channels ---------------- */
export function ChannelsPage({ ctx }: { ctx: Ctx }) {
  const [syncing, setSyncing] = useState('');
  const [goalOn, setGoalOn] = useState(false);
  useEffect(() => { const r = requestAnimationFrame(() => setGoalOn(true)); return () => cancelAnimationFrame(r); }, []);
  const [connected, setConnected] = useState<Record<string, boolean>>({ Amazon: true, Flipkart: true, Meesho: false, WooCommerce: false });
  const chans: { id: ChannelId; name: string; liveDetail: string; offDetail: string }[] = [
    { id: 'amazon', name: 'Amazon', liveDetail: '512 SKUs matched · 2 price conflicts', offDetail: 'Not connected' },
    { id: 'flipkart', name: 'Flipkart', liveDetail: '489 SKUs matched · synced 12m ago', offDetail: 'Not connected' },
    { id: 'meesho', name: 'Meesho', liveDetail: '310 SKUs synced · live two-way', offDetail: '142 SKUs missing HSN — connect to map' },
    { id: 'woocommerce', name: 'WooCommerce', liveDetail: 'Webhook live · orders syncing', offDetail: 'Not connected' },
  ];

  return (
    <>
      <PageHead title="Channels" sub="Your storefront + marketplaces, one inventory truth" art={<IsoChannels size={46} />} />
      <div className="grid-equal">
        {chans.map(c => {
          const isOn = !!connected[c.name];
          const detail = isOn ? c.liveDetail : c.offDetail;
          return (
            <div className="region-tint" key={c.name}>
              <div className="between">
                <div className="row">
                  <ChannelArt id={c.id} size={42} />
                  <div><b>{c.name}</b><div className="caption">{detail}</div></div>
                </div>
                <Pill bg={isOn ? 'var(--success-bg)' : 'var(--surface)'} fg={isOn ? 'var(--success)' : 'var(--ink2)'}>{isOn ? <CheckCircle2 size={14} /> : <CircleDot size={14} />} {isOn ? 'Live' : 'Off'}</Pill>
              </div>
              <div className="row" style={{ marginTop: 16 }}>
                {isOn
                  ? <button className="btn btn-secondary btn-sm" disabled={syncing === c.name} onClick={() => { setSyncing(c.name); setTimeout(() => { setSyncing(''); ctx.toast({ title: `${c.name} synced`, body: 'Catalogue, prices & stock are up to date (demo).' }); }, 700); }}><RefreshCw size={14} /> {syncing === c.name ? 'Syncing…' : 'Sync now'}</button>
                  : <button className="btn btn-primary btn-sm" onClick={() => { setConnected(s => ({ ...s, [c.name]: true })); ctx.toast({ title: `${c.name} connected`, body: 'Mock OAuth done. First sync queued.' }); }}><Plus size={14} /> Connect</button>}
                <button className="btn btn-ghost btn-sm" onClick={() => ctx.toast({ title: c.name, body: detail })}><Eye size={14} /> Details</button>
              </div>
            </div>
          );
        })}
      </div>

      <section className="region">
        <div className="region-head">
          <div>
            <div className="row" style={{ gap: 8 }}><ChannelArt id="storefront" size={34} /><LiveDot /><h2>Own storefront</h2></div>
            <div className="caption">kesarandco.example · theme “Saanjh” · online</div>
          </div>
          <button className="btn btn-secondary btn-sm" onClick={() => ctx.toast({ title: 'Storefront (demo)', body: 'Opens your demo shop front in the real build.' })}><Globe size={14} /> Visit store</button>
        </div>
        <div className="progress"><i style={{ width: goalOn ? '72%' : 0 }} /></div>
        <div className="caption num" style={{ marginTop: 8 }}>Own-store goal · ₹18L of ₹25L (72%) · 46% of revenue</div>
      </section>
    </>
  );
}

