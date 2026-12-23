// app/layout.jsx
'use client';

import { useEffect, useRef } from 'react';
import Script from 'next/script';
import { AuthProvider, useAuth } from '@/api/AuthContext';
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

// ⭐ Global SDK mount — runs once, wraps every route (app + public).
function SageionMount() {
  const { user, loaded } = useAuth();
  const handleRef = useRef(null);
  const mountedRef = useRef(false);

  useEffect(() => {
    if (!loaded) return;
    if (mountedRef.current) return;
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
      mountedRef.current = true;
      console.log('[Sageion] mounted globally');

      // Initial uid push (may be null for anonymous)
      handleRef.current.updateUid(user?.user_id ?? null, { userHash: user?.user_hash });
    } catch (err) {
      console.error('[Sageion] mount failed:', err);
    }

    return () => {
      if (handleRef.current) {
        handleRef.current.unmount();
        handleRef.current = null;
      }
      mountedRef.current = false;
    };
  }, [loaded]);

  // Whenever the user changes (login / logout / switch), push the uid.
  useEffect(() => {
    if (!loaded) return;
    if (!handleRef.current) return;
    handleRef.current.updateUid(user?.user_id ?? null, { userHash: user?.user_hash });
  }, [user?.user_id, user?.user_hash, loaded]);

  return null;
}