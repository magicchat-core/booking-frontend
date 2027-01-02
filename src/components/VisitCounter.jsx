'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { openedDemo } from '@/config/demoApps';

// Tells Sageion which demo is looked at and for how long, so that the team sees how many people come each day (CRMFE-14).
// No cookie, no name, nothing about what someone types. It runs beside the page: sent in the background, no answer is
// awaited, and whatever goes wrong here is swallowed. Only on the published site, never for robots, and not for someone
// whose browser asks not to be tracked. Our own browsers: open https://demo.sageion.com/?count=off once.
const TO = 'https://scheduledemo2.sageion.com/visit';
const SITE = 'demo.sageion.com';
const IDLE_AFTER = 5 * 60 * 1000; // a demo video runs a few minutes without a click
const SEND_EVERY = 20; // seconds: what a browser shut down at once can lose

const page = { name: null, seconds: 0, chat: false, lastSign: 0 };

function wanted() {
  if (window.location.hostname !== SITE || navigator.webdriver) return false;
  if (navigator.globalPrivacyControl || navigator.doNotTrack === '1') return false;
  const asked = new URLSearchParams(window.location.search).get('count');
  if (asked === 'off') localStorage.setItem('count', 'off');
  if (asked === 'on') localStorage.removeItem('count');
  return localStorage.getItem('count') !== 'off';
}

function send() {
  if (!page.name) return;
  navigator.sendBeacon(TO, JSON.stringify({ page: page.name, seconds: page.seconds, chat: page.chat }));
  page.seconds = 0;
}

const quietly = (work) => (...args) => { try { work(...args); } catch { /* counting is never worth an error */ } };

export default function VisitCounter() {
  const pathname = usePathname();

  useEffect(quietly(() => {
    if (!wanted()) return;
    if (page.seconds) send(); // the time on the page before this one
    page.name = pathname === '/' ? 'home' : openedDemo() ?? 'other';
    page.chat = false;
    page.lastSign = Date.now();
    send();
  }), [pathname]);

  useEffect(() => {
    const alive = () => { page.lastSign = Date.now(); };
    const typed = quietly((event) => {
      alive();
      // Only that a question was sent, never what it says.
      if (event.key === 'Enter' && event.target?.placeholder?.startsWith('Type a message')) page.chat = true;
    });
    const tick = quietly(() => {
      if (!page.name || document.visibilityState !== 'visible' || Date.now() - page.lastSign > IDLE_AFTER) return;
      page.seconds += 1;
      if (page.seconds >= SEND_EVERY) send();
    });
    const leaving = quietly(() => { if (document.visibilityState === 'hidden' && (page.seconds || page.chat)) send(); });
    const timer = setInterval(tick, 1000);
    document.addEventListener('pointerdown', alive, true);
    document.addEventListener('scroll', alive, { capture: true, passive: true });
    document.addEventListener('keydown', typed, true);
    document.addEventListener('visibilitychange', leaving);
    return () => {
      clearInterval(timer);
      document.removeEventListener('pointerdown', alive, true);
      document.removeEventListener('scroll', alive, true);
      document.removeEventListener('keydown', typed, true);
      document.removeEventListener('visibilitychange', leaving);
    };
  }, []);

  return null;
}
