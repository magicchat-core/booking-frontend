'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/api/AuthContext';
import api from '@/api/client';
import DemoSlider from '@/components/DemoSlider';
import { openedDemo } from '@/config/demoApps';
import { DEMOS, liveUrl, partOf } from '@/config/demos';

const shown = (el) => el.getClientRects().length > 0;
// The chat's own button. Clicked only while the chat is closed, so it never closes an open one.
function openChat() {
  if ([...document.querySelectorAll('[placeholder^="Type a message"]')].some(shown)) return true;
  const opener = [...document.querySelectorAll('[id^="chat_modal_opener"], [class*="chat_modal_opener"]')].find(shown);
  opener?.click();
  return Boolean(opener);
}

// On the CRM pages, for someone who came to try a demo: what to ask, and the way to the next one.
export default function DemoGuide({ onDecided }) {
  const { user } = useAuth();
  const pathname = usePathname();
  const [demo, setDemo] = useState(null);
  const needsOrder = Boolean(demo?.try.some((text) => text.includes('{order}')));
  const [order, setOrder] = useState(); // everyone has their own orders; null: none yet
  const [note, setNote] = useState('');
  const [waiting, setWaiting] = useState(null); // demo.decides: the order the chat waits for
  const [busy, setBusy] = useState(false);

  useEffect(() => { setDemo(DEMOS.find((d) => d.id === openedDemo()) ?? null); }, [pathname]);

  // Someone who just came for the demo finds the chat open. Not on a phone, where it would cover everything.
  useEffect(() => {
    if (!demo || !new URLSearchParams(window.location.search).get('demo') || window.innerWidth <= 900) return undefined;
    let left = 40;
    const timer = setInterval(() => { left -= 1; if (openChat() || !left) clearInterval(timer); }, 500);
    return () => clearInterval(timer);
  }, [demo]);

  useEffect(() => {
    if (!user || !needsOrder) return;
    api.get('/purchase-orders', { validateStatus: () => true }).then(({ data }) => {
      const orders = data?.purchase_orders ?? [];
      setOrder((orders.find((o) => o.status === 'pending_supplier') ?? orders[0])?.po_id ?? null);
    }).catch(() => {});
  }, [user, needsOrder]);

  // The chat waits ten minutes for a decision, so an older order is nobody's any more.
  useEffect(() => {
    if (!user || !demo?.decides) return undefined;
    let gone = false;
    const look = () => document.visibilityState === 'visible' && api.get('/purchase-orders', { validateStatus: () => true }).then(({ data }) => {
      const open = (data?.purchase_orders ?? []).find((o) => o.status === 'pending_supplier' && Date.now() - new Date(o.created_at) < 600000);
      if (!gone) setWaiting(open ?? null);
    }).catch(() => {});
    look();
    const timer = setInterval(look, 4000);
    return () => { gone = true; clearInterval(timer); };
  }, [user, demo]);

  async function decide(approved) {
    setBusy(true);
    try {
      await api.patch(`/purchase-orders/${waiting.po_id}/approve`, { approved });
      setNote(`${approved ? 'Approved' : 'Rejected'}. Look at the chat: it goes on by itself.`);
      setWaiting(null);
      onDecided?.();
    } catch { setNote('That did not work. Please try again.'); }
    setBusy(false);
  }

  async function ask(text) {
    const copied = await navigator.clipboard.writeText(text).then(() => true, () => false);
    if (!openChat()) setNote('The chat is still loading. Try again in a moment.');
    else setNote(copied ? 'Copied. Paste it in the chat and press Enter.' : `The chat is open. Type: ${text}`);
  }

  if (!demo) return null;
  return (
    <section className="card guide" aria-labelledby="guide-title">
      <p className="small muted">Interactive demo, part {partOf(demo.id)} of {DEMOS.length}</p>
      <h2 id="guide-title">{demo.title}</h2>
      {demo.look && <p>The chat is at the bottom right. {demo.look}</p>}
      {demo.try.length > 0 && <p>Pick a sentence: we copy it and open the chat. Paste it, press Enter, and watch this page change with it.</p>}
      {demo.decides && !waiting && <p>The chat then waits for the manager, and here that is you: the buttons to decide appear in this box.</p>}
      {waiting && (
        <div className="guide-decide" role="status">
          <p><strong>Order {waiting.po_id} waits for the manager. That is you.</strong> Leave the chat open and watch it go on.</p>
          <div className="demo-actions">
            <button type="button" className="btn btn-primary" disabled={busy} onClick={() => decide(true)}>Approve</button>
            <button type="button" className="btn btn-danger" disabled={busy} onClick={() => decide(false)}>Reject</button>
          </div>
        </div>
      )}
      {demo.tip && <p className="small muted">{demo.tip}</p>}
      {needsOrder && order === null && (
        <p>You have no order yet. <a href={liveUrl(DEMOS.find((d) => d.id === 'demo_5'))} className="demo-link">Make one in part {partOf('demo_5')} first</a>.</p>
      )}
      <div className="demo-actions">
        {demo.try.map((said) => (
          <button type="button" key={said} className="btn btn-live" disabled={said.includes('{order}') && !order} onClick={() => ask(said.replace('{order}', order))}>
            {said.replace('{order}', order ?? 'PO-…')}
          </button>
        ))}
        <a href={`/demos/${demo.id}`} className="demo-link">Watch how it is built</a>
        <a href="/" className="demo-link">All demos</a>
      </div>
      <p className="guide-note" role="status">{note}</p>
      <DemoSlider id={demo.id} live />
    </section>
  );
}
