'use client';

import { useEffect, useState } from 'react';
import { API_URL } from '@/config/demoApps';

// The live server sleeps after 15 quiet minutes and needs up to a minute to start (CRMFE-8). This wakes it before it is
// needed: when a page opens, when someone returns to the tab, and when they type. At most once in 10 minutes.
const AGAIN_AFTER = 10 * 60 * 1000;
const RETRY_AFTER = 15 * 1000; // when the call failed
let lastCall = 0;

function wake() {
  if (Date.now() - lastCall < AGAIN_AFTER) return;
  lastCall = Date.now();
  fetch(`${API_URL}/health`, { mode: 'no-cors', cache: 'no-store' }).catch(() => { lastCall = Date.now() - AGAIN_AFTER + RETRY_AFTER; });
}

export default function WakeServer() {
  useEffect(() => {
    const back = () => { if (document.visibilityState === 'visible') wake(); };
    back();
    document.addEventListener('visibilitychange', back);
    document.addEventListener('input', wake);
    return () => {
      document.removeEventListener('visibilitychange', back);
      document.removeEventListener('input', wake);
    };
  }, []);
  return null;
}

// Under a sign-in form, once its call takes longer than an awake server would.
export function WakingNote({ busy }) {
  const [slow, setSlow] = useState(false);
  useEffect(() => {
    setSlow(false);
    if (!busy) return undefined;
    const timer = setTimeout(() => setSlow(true), 3000);
    return () => clearTimeout(timer);
  }, [busy]);
  return <p className="muted" role="status">{busy && slow ? 'Waking up the demo server. This can take up to a minute.' : ''}</p>;
}
