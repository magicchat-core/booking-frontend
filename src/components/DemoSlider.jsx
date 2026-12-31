'use client';

import { useEffect, useRef } from 'react';
import { DEMOS, liveUrl } from '@/config/demos';

// Previous, the numbers (a row that scrolls when there are many), next. Plain links on purpose: each demo has its own chat, and a chat needs a fresh page load.
export default function DemoSlider({ id, live = false }) {
  const at = DEMOS.findIndex((demo) => demo.id === id);
  const to = (demo) => (live ? liveUrl(demo) : `/demos/${demo.id}`);
  const previous = DEMOS[at - 1];
  const next = DEMOS[at + 1];
  const row = useRef(null);

  useEffect(() => { // the current number in the middle
    const list = row.current, now = list?.querySelector('[aria-current]')?.parentElement;
    if (now) list.scrollLeft = now.offsetLeft - (list.clientWidth - now.clientWidth) / 2;
  }, [at]);

  // The arrow keys too, but only on the video page: in the CRM they belong to its own fields.
  useEffect(() => {
    if (live) return undefined;
    const go = (e) => {
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || e.target.closest?.('input, textarea, select, [contenteditable="true"], dialog')) return;
      const demo = { ArrowLeft: previous, ArrowRight: next }[e.key];
      if (demo) window.location.href = to(demo);
    };
    window.addEventListener('keydown', go);
    return () => window.removeEventListener('keydown', go);
  });

  return (
    <nav className="slider" aria-label="Demos">
      {previous
        ? <a href={to(previous)} className="btn" title={previous.title}>‹ Previous</a>
        : <span className="btn slider-off" aria-hidden="true">‹ Previous</span>}
      <ol ref={row}>
        {DEMOS.map((demo, i) => (
          <li key={demo.id}>
            <a href={to(demo)} title={demo.title} aria-label={`Part ${i + 1}: ${demo.title}`} aria-current={i === at ? 'page' : undefined}>{i + 1}</a>
          </li>
        ))}
      </ol>
      {next
        ? <a href={to(next)} className="btn btn-live" title={next.title}>Next ›</a>
        : <span className="btn slider-off" aria-hidden="true">Next ›</span>}
    </nav>
  );
}
