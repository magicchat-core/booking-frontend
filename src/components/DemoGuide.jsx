'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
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
export default function DemoGuide() {
  const { user } = useAuth();
  const pathname = usePathname();
  const [demo, setDemo] = useState(null);
  const needsOrder = Boolean(demo?.try.some((text) => text.includes('{order}')));
  const [order, setOrder] = useState(); // everyone has their own orders; null: none yet
  const [note, setNote] = useState('');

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
      {demo.then && <p>{demo.then} <Link href={demo.thenLink.page} className="demo-link">{demo.thenLink.text}</Link>, and the chat goes on by itself.</p>}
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
