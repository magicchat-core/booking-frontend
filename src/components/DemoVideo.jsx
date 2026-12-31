'use client';

import { useEffect, useRef, useState } from 'react';

const PLAYER = 'https://www.youtube-nocookie.com';
const ENDED = 0;

// The video. When it ends, the next step is on top of it instead of other videos.
export default function DemoVideo({ video, title, live }) {
  const frame = useRef(null);
  const [ended, setEnded] = useState(false);
  const send = (message) => frame.current?.contentWindow?.postMessage(JSON.stringify(message), PLAYER);

  useEffect(() => {
    let asking;
    const hear = (e) => {
      if (e.origin !== PLAYER || e.source !== frame.current?.contentWindow) return;
      clearInterval(asking);
      let said;
      try { said = JSON.parse(e.data); } catch { return; }
      const state = said.event === 'onStateChange' ? said.info : said.info?.playerState;
      if (typeof state === 'number') setEnded(state === ENDED);
    };
    window.addEventListener('message', hear);
    // The player answers only once it is ready, so ask until it does.
    asking = setInterval(() => send({ event: 'listening', id: video, channel: 'widget' }), 500);
    return () => { window.removeEventListener('message', hear); clearInterval(asking); };
  }, [video]);

  return (
    <div className="demo-screen" id="video">
      <iframe
        ref={frame}
        className="demo-video"
        src={`${PLAYER}/embed/${video}?enablejsapi=1&rel=0`}
        title={title}
        allow="encrypted-media; picture-in-picture; fullscreen"
        allowFullScreen
      />
      {ended && (
        <div className="demo-after">
          <h2>Your turn</h2>
          <p>You have seen how it is built. Now use this agent yourself.</p>
          <div className="demo-actions">
            <a href={live} className="btn btn-live">Open the interactive demo</a>
            <button type="button" className="btn" onClick={() => { setEnded(false); send({ event: 'command', func: 'playVideo', args: [] }); }}>Watch again</button>
          </div>
        </div>
      )}
    </div>
  );
}
