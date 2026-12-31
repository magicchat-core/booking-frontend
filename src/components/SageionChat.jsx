'use client';

import { useEffect, useRef } from 'react';
import { useAuth } from '@/api/AuthContext';
import api from '@/api/client';
import { DEMO_APPS, LATEST_DEMO } from '@/config/demoApps';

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
  const chat = useRef(null);

  useEffect(() => {
    if (!loaded) return;
    let current = true;
    (async () => {
      const userHash = uid ? await proofOf(uid, DEMO_APPS[LATEST_DEMO].appId) : undefined;
      if (!current || !window.sageion_os) return;
      chat.current ??= window.sageion_os.mount({ ...DEMO_APPS[LATEST_DEMO], match: '/' });
      chat.current.updateUid(uid, { userHash });
    })();
    return () => { current = false; };
  }, [uid, loaded]);

  return null;
}
