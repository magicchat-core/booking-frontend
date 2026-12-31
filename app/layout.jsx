// app/layout.jsx
'use client';

import Script from 'next/script';
import { AuthProvider } from '@/api/AuthContext';
import SageionChat from '@/components/SageionChat';
import WakeServer from '@/components/WakeServer';
import VisitCounter from '@/components/VisitCounter';
import { SAGEION_URL, WIDGET_URL } from '@/config/demoApps';
import './globals.css';

export default function RootLayout({ children }) {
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
          {children}
          <SageionChat />
          <WakeServer />
          <VisitCounter />
        </AuthProvider>
        <Script src={WIDGET_URL} data-sageion-base={SAGEION_URL} strategy="beforeInteractive" />
      </body>
    </html>
  );
}
