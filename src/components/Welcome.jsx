'use client';

import { useEffect, useRef } from 'react';
import { CO_BUILD } from '@/components/Challenge';
import { DEMOS, FIRST_LIVE } from '@/config/demos';

const SEEN = 'demos-welcome-seen'; // in this browser only, so it opens by itself once
const AFTER = 8000; // time to look around first

// What this site is for and how to use it. Opens by itself once, and any time from "What is this?".
export default function Welcome() {
  const box = useRef(null);

  useEffect(() => {
    let seen = false;
    try { seen = Boolean(localStorage.getItem(SEEN)); } catch { /* storage is blocked: show it */ }
    if (seen) return undefined;
    const timer = setTimeout(() => {
      // Not over the chat, when someone is already typing there.
      if (!box.current?.open && !document.activeElement?.matches('input, textarea, [contenteditable="true"]')) open();
    }, AFTER);
    return () => clearTimeout(timer);
  }, []);

  function open() {
    box.current?.showModal();
    try { localStorage.setItem(SEEN, '1'); } catch { /* it may open again next time */ }
  }
  const close = () => box.current?.close();

  return (
    <>
      <button type="button" className="btn" onClick={open}>What is this?</button>
      <dialog
        ref={box}
        className="welcome"
        aria-labelledby="welcome-title"
        onClick={(e) => { if (e.target === e.currentTarget) close(); }}
      >
        <div className="welcome-body">
          <button type="button" className="welcome-x" onClick={close} aria-label="Close">✕</button>
          <h2 id="welcome-title">{DEMOS.length} AI agents, one ordinary CRM</h2>
          <p>
            This CRM stands in for your product. Every demo adds one AI agent to it. Each agent is one workflow,
            made from APIs the CRM already had.
          </p>
          <h3>Every workflow comes in two parts</h3>
          <ul>
            <li><strong>A video</strong> shows how we made the agent in the Sageion admin.</li>
            <li><strong>An interactive demo</strong>, at its own address, lets you use the very agent from that video.</li>
          </ul>
          <h3>How to try one</h3>
          <ol>
            <li>Press <strong>Interactive demo</strong> on any workflow. It opens the CRM.</li>
            <li>Sign in. The test account is already filled in.</li>
            <li>Paste the sentence we give you in the chat, and see the result in the CRM.</li>
          </ol>
          <h3>What this means for you</h3>
          <p>
            Your customers all ask for something different. Each of them can get an agent of their own, with their own
            workflows, inside the product they already use. If you have the APIs and a workflow in mind, you can build it.
          </p>
          <p className="welcome-more">
            Convinced? <a href={CO_BUILD} target="_blank" rel="noopener" className="demo-link">Challenge us with your own APIs</a>, free.
          </p>
          <div className="demo-actions">
            <a href={FIRST_LIVE} className="btn btn-live">Try the first one</a>
            <button type="button" className="btn btn-ghost" onClick={close}>Look around first</button>
          </div>
        </div>
      </dialog>
    </>
  );
}
