import { DEMOS } from '@/config/demos';

// Plain links on purpose: each demo has its own chat, and a chat needs a fresh page load.
export default function Demos() {
  return (
    <>
      <h1>Add an AI assistant to your product, step by step</h1>
      <p className="muted">
        Ten short videos, each with its own chat you can try. The chat on this page is the one from the last video.
      </p>
      <div className="demos-list">
        {DEMOS.map((demo, i) => (
          <a key={demo.id} href={`/demos/${demo.id}`} className="card demo-card">
            <img src={`https://i.ytimg.com/vi/${demo.video}/maxresdefault.jpg`} alt="" loading="lazy" />
            <span className="small muted">Part {i + 1}</span>
            <h3>{demo.title}</h3>
            <p className="muted">{demo.gain}</p>
          </a>
        ))}
      </div>
    </>
  );
}
