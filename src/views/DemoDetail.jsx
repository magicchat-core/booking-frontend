'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/api/AuthContext';
import api from '@/api/client';
import { DEMOS } from '@/config/demos';

export default function DemoDetail({ id }) {
  const { user, loaded } = useAuth();
  const at = DEMOS.findIndex((demo) => demo.id === id);
  const demo = DEMOS[at];
  const previous = DEMOS[at - 1];
  const next = DEMOS[at + 1];
  const needsOrder = demo.try.some((text) => text.includes('{order}'));
  const [order, setOrder] = useState(); // everyone has their own orders; null: none yet

  useEffect(() => {
    if (!user || !needsOrder) return;
    api.get('/purchase-orders', { validateStatus: () => true }).then(({ data }) => {
      const orders = data?.purchase_orders ?? [];
      setOrder((orders.find((o) => o.status === 'pending_supplier') ?? orders[0])?.po_id ?? null);
    }).catch(() => {});
  }, [user, needsOrder]);

  return (
    <>
      <a href="/" className="muted">← All demos</a>
      <h1>{demo.title}</h1>
      <p className="muted">Part {at + 1} of {DEMOS.length}. {demo.gain}</p>
      <iframe
        className="demo-video"
        src={`https://www.youtube-nocookie.com/embed/${demo.video}`}
        title={demo.title}
        allow="encrypted-media; picture-in-picture; fullscreen"
        allowFullScreen
      />
      <div className="card">
        <h3>Try it in the chat on this page</h3>
        <ul>{demo.try.map((text) => <li key={text}>{text.replace('{order}', order ?? 'PO-…')}</li>)}</ul>
        {user && needsOrder && order === null && (
          <p className="muted">You have no order yet. Make one in <a href="/demos/demo_5" className="demo-link">part 6</a> first.</p>
        )}
        {loaded && !user && (
          <p className="muted">
            <Link href={`/login?redirect=/demos/${id}`} className="demo-link">Sign in</Link> first, so the chat knows who you are.
          </p>
        )}
        <Link href={demo.page} className="btn">Open the CRM with this chat</Link>
      </div>
      <div className="demo-steps">
        {previous && <a href={`/demos/${previous.id}`}>← {previous.title}</a>}
        {next && <a href={`/demos/${next.id}`} className="demo-next">{next.title} →</a>}
      </div>
    </>
  );
}
