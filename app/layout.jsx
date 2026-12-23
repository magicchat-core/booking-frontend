// app/layout.jsx
'use client';

import { useEffect, useRef, useState } from 'react';
import Script from 'next/script';
import { AuthProvider, useAuth } from '@/api/AuthContext';
import api from '@/api/client';
import { getSageionApp } from '@/config/sageionDemos';
import './globals.css';

export default function RootLayout({ children }) {

  const isDev = process.env.NODE_ENV === 'development';
  console.log("Arewrwhrwerwe?",isDev)
  const bundleSrc = isDev
    ?  'https://magicchat-core.github.io/dev-ssc-client-cdns/bundle.js'
    : 'https://magicchat-core.github.io/prod-ssc-client-cdns/bundle.js';

    // '/local-bundle/bundle.js'


  return (
    <html lang="en">
      <head>
        {/* Favicon */}
        <link rel="icon" href="/favicon.svg" />

        {/* Font Awesome CDN */}
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css"
        />
      </head>


      <body>
        <AuthProvider>
          <SageionMount />
          {children}
        </AuthProvider>
        <Script
          src="https://cdn.socket.io/4.1.2/socket.io.min.js"
          strategy="beforeInteractive"
        />
        <Script
          src={bundleSrc}
          strategy="beforeInteractive"
        />
      </body>
    </html>
  );
}

// The signature be makes for the signed-in user, so Sageion knows the uid is really theirs.
// Any failure gives undefined (the widget then names the user unsigned); validateStatus keeps a
// 401 here from sending a public page to /login.
async function fetchUserHash(uid) {
  try {
    const { data, status } = await api.get('/sageion/identity', { timeout: 5000, validateStatus: () => true });
    return status === 200 && data?.user_id === uid ? data.user_hash : undefined;
  } catch {
    return undefined;
  }
}

// ⭐ Global SDK mount — runs once, wraps every route (app + public).
function SageionMount() {
  const { user, loaded } = useAuth();
  const uid = user?.user_id ?? null;
  // Who the widget should act for: { uid, userHash }. null until known, so the widget starts
  // with the signed uid instead of connecting once without it.
  const [identity, setIdentity] = useState(null);
  const handleRef = useRef(null);
  const ready = identity !== null;

  // Whenever the user changes (page load / login / logout / switch), get the signature.
  useEffect(() => {
    if (!loaded) return;
    if (!uid) {
      setIdentity({ uid: null });
      return;
    }
    let current = true;
    fetchUserHash(uid).then((userHash) => {
      if (current) setIdentity({ uid, userHash });
    });
    return () => {
      current = false;
    };
  }, [uid, loaded]);

  useEffect(() => {
    if (!ready) return;
    if (typeof window === 'undefined' || !window.sageion_os) return;

    const appConfig = getSageionApp('demo1');
    if (!appConfig) {
      console.warn('[Sageion] no app config for demo1');
      return;
    }

    try {
      handleRef.current = window.sageion_os.mount({
        appId: appConfig.SAGEION_APP_ID,
        apiKey: appConfig.SAGEION_API_KEY,
        region: appConfig.SAGEION_REGION,
        match: '/', // live on every route
      });
      console.log('[Sageion] mounted globally');
    } catch (err) {
      console.error('[Sageion] mount failed:', err);
    }

    return () => {
      if (handleRef.current) {
        handleRef.current.unmount();
        handleRef.current = null;
      }
    };
  }, [ready]);

  // Runs after the mount above, then on every change (null uid = anonymous).
  useEffect(() => {
    if (!identity || !handleRef.current) return;
    handleRef.current.updateUid(identity.uid, { userHash: identity.userHash });
  }, [identity]);

  return null;
}
