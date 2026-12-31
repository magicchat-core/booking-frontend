'use client';

import { useEffect, useRef, useState } from 'react';
import { DEMOS, liveUrl } from '@/config/demos';

const VIEW = 'demos-view'; // remembered in this browser
const textOf = (demo, i) => `part ${i + 1} ${demo.title} ${demo.gain} ${demo.try.join(' ')}`.toLowerCase();

// The cards: down the page, or side by side in one row to slide through.
export default function DemoList() {
  const [view, setView] = useState('vertical');
  const [search, setSearch] = useState('');
  const row = useRef(null);

  useEffect(() => {
    try { if (localStorage.getItem(VIEW) === 'horizontal') setView('horizontal'); } catch { /* storage is blocked */ }
  }, []);
  const choose = (v) => {
    setView(v);
    try { localStorage.setItem(VIEW, v); } catch { /* not remembered then */ }
  };
  const slide = (way) => row.current?.scrollBy({ left: way * row.current.clientWidth * 0.8, behavior: 'smooth' });

  const words = search.toLowerCase().split(/\s+/).filter(Boolean);
  const found = DEMOS.map((demo, i) => ({ demo, i })).filter(({ demo, i }) => words.every((w) => textOf(demo, i).includes(w)));

  return (
    <>
      <div className="demos-bar">
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search, for example: approve, file, order"
          aria-label="Search the demos"
        />
        <div className="demos-view" role="group" aria-label="How to show the demos">
          {['vertical', 'horizontal'].map((v) => (
            <button type="button" key={v} aria-pressed={view === v} onClick={() => choose(v)}>
              <span aria-hidden="true">{v === 'vertical' ? '↕' : '↔'}</span> {v === 'vertical' ? 'Vertical' : 'Horizontal'}
            </button>
          ))}
        </div>
      </div>
      <p className="small muted" role="status">{words.length ? `${found.length} of ${DEMOS.length} demos` : ''}</p>
      {!found.length && <p>No demo about that yet. <button type="button" className="link-button demo-link" onClick={() => setSearch('')}>Show all demos</button></p>}
      <div className={view === 'horizontal' ? 'demos-row' : ''}>
        {view === 'horizontal' && found.length > 0 && <button type="button" className="btn demos-arrow" onClick={() => slide(-1)} aria-label="Slide back">‹</button>}
        <div className="demos-list" ref={row}>
          {found.map(({ demo, i }) => (
            <article key={demo.id} className="card demo-card">
              <a href={`/demos/${demo.id}`} tabIndex={-1} aria-hidden="true">
                <img src={demo.video ? `https://i.ytimg.com/vi/${demo.video}/maxresdefault.jpg` : `/thumbs/${demo.id}.jpg`} alt="" loading="lazy" />
              </a>
              <span className="small muted">Part {i + 1}</span>
              <h3><a href={`/demos/${demo.id}`}>{demo.title}</a></h3>
              <p className="muted">{demo.gain}</p>
              <div className="demo-actions">
                <a href={liveUrl(demo)} className="btn btn-live" aria-label={`Interactive demo: ${demo.title}`}>Interactive demo</a>
                <a href={`/demos/${demo.id}`} className="demo-link" aria-label={`${demo.video ? 'Watch the video' : 'What it does'}: ${demo.title}`}>{demo.video ? 'Watch the video' : 'What it does'}</a>
              </div>
            </article>
          ))}
        </div>
        {view === 'horizontal' && found.length > 0 && <button type="button" className="btn demos-arrow" onClick={() => slide(1)} aria-label="Slide on">›</button>}
      </div>
    </>
  );
}
