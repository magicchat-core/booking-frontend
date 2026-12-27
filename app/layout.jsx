// app/layout.jsx
'use client';

import Script from 'next/script';
import { AuthProvider } from '@/api/AuthContext';
import SageionChat from '@/components/SageionChat';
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
        </AuthProvider>
        <Script src="https://magicchat-core.github.io/prod-ssc-client-cdns/bundle.js" strategy="beforeInteractive" />
      </body>
    </html>
  );
}
