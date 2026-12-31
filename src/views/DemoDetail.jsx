import Challenge from '@/components/Challenge';
import DemoSlider from '@/components/DemoSlider';
import DemoVideo from '@/components/DemoVideo';
import { DEMOS, liveUrl } from '@/config/demos';

const CODE = 'https://github.com/magicchat-core/booking-frontend/compare', DAY = 'demos-2026-12-31';

// Trying comes first: under the video, most people never found it (CRMFE-10).
export default function DemoDetail({ id }) {
  const at = DEMOS.findIndex((demo) => demo.id === id);
  const demo = DEMOS[at];

  return (
    <>
      <a href="/" className="demo-link">← All demos</a>
      <h1 className="demo-title">{demo.title}</h1>
      <p className="muted">Part {at + 1} of {DEMOS.length}. {demo.gain}</p>
      <DemoSlider id={id} />
      <div className="demo-both">
        <section className="card try" id="try" aria-labelledby="try-title">
          <h2 id="try-title">Use this agent yourself</h2>
          <ol className="try-steps">
            <li><strong>Open the interactive demo.</strong> <span className="muted">Not signed in yet? The test account is already filled in, just press Sign in.</span></li>
            <li><strong>{demo.look ? 'Look at the chat.' : 'Ask in the chat.'}</strong> <span className="muted">{demo.look ?? 'The sentence is ready for you:'}</span>
              {demo.try.map((text) => <q key={text}>{text.replace('{order}', 'PO-…')}</q>)}
            </li>
            {demo.decides && <li><strong>Decide in the CRM.</strong> <span className="muted">The chat waits for the manager, and here that is you: press Approve on the page, and the chat goes on by itself.</span></li>}
            <li><strong>See it in the CRM.</strong> <span className="muted">The chat and the page use the same data.</span></li>
          </ol>
          <a href={liveUrl(demo)} className="btn btn-live">Open the interactive demo</a>
        </section>
        <section>
          <h2>See how it is built</h2>
          {demo.video ? <DemoVideo video={demo.video} title={demo.title} live={liveUrl(demo)} /> : <p className="muted">The video is coming soon. The agent is ready: try it.</p>}
          <p>
            The frontend code (git diff): {demo.id !== 'demo_0' && <><a href={`${CODE}/${DAY}/before_${demo.id}...${DAY}/after_${demo.id}`} className="demo-link" target="_blank" rel="noreferrer">only this demo</a>, </>}
            <a href={`${CODE}/${DAY}/before_demo_0...${DAY}/after_${demo.id}`} className="demo-link" target="_blank" rel="noreferrer">everything since the CRM had no Sageion</a>
          </p>
        </section>
      </div>
      <Challenge />
    </>
  );
}
