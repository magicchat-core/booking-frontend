'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/api/AuthContext';
import api from '@/api/client';
import { DEMO_APPS, demoFor } from '@/config/demoApps';

// Asks our own backend to sign the user's id, so nobody can pretend to be someone else.
async function proofOf(uid, appId) {
  try {
    const { data } = await api.get('/sageion/identity', { params: { app: appId }, validateStatus: () => true });
    return data?.user_id === uid ? data.user_hash : undefined;
  } catch {
    return undefined;
  }
}

// The chat, on every page. It follows the login: signed in, signed out, or someone else.
export default function SageionChat() {
  const { user, loaded } = useAuth();
  const uid = user?.user_id ?? null;
  const pathname = usePathname();
  const chat = useRef(null);
  const mounted = useRef(null);

  // The chat script takes one app per page load, so another demo needs a fresh page.
  useEffect(() => {
    const demo = demoFor(pathname);
    if (mounted.current && mounted.current !== demo) window.location.reload();
  }, [pathname]);

  useEffect(() => {
    if (!loaded) return;
    mounted.current ??= demoFor(window.location.pathname);
    const app = DEMO_APPS[mounted.current];
    let current = true;
    (async () => {
      const userHash = uid ? await proofOf(uid, app.appId) : undefined;
      if (!current || !window.sageion_os) return;
      chat.current ??= window.sageion_os.mount({ ...app, match: '/' });
      chat.current.updateUid(uid, { userHash });
    })();
    return () => { current = false; };
  }, [uid, loaded]);

  return null;
}
