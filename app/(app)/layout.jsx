// app/(app)/layout.jsx
'use client';

import { useEffect } from 'react';
import ProtectedRoute from '@/components/ProtectedRoute';
import Layout from '@/components/Layout';
import DemoGuide from '@/components/DemoGuide';

export default function AuthedLayout({ children }) {
  // ⭐ Demo-guide prompt injection — unchanged.
  //    Sageion is mounted globally in app/layout.jsx.
  useEffect(() => {
    const handleInjectPrompt = (e) => {
      const { prompt } = e.detail;

      setTimeout(() => {
        const chatInput =
          document.querySelector('textarea[placeholder*="Type a message"]') ||
          document.querySelector('textarea') ||
          document.querySelector('input[type="text"]');

        if (chatInput) {
          chatInput.value = prompt;
          const event = new Event('input', { bubbles: true });
          chatInput.dispatchEvent(event);
          chatInput.focus();
        } else {
          console.warn(
            '[DemoGuide] Could not find Sageion chat input to inject prompt.',
          );
        }
      }, 300);
    };

    window.addEventListener('sageion_inject_prompt', handleInjectPrompt);
    return () =>
      window.removeEventListener('sageion_inject_prompt', handleInjectPrompt);
  }, []);

  return (
    <ProtectedRoute>
      <Layout>{children}</Layout>
      <DemoGuide />
    </ProtectedRoute>
  );
}