// The way on for someone who liked a demo: the same workflow on their own APIs. The offer itself lives on the website
// (chathead-landing-next, CoBuild.js); keep the promises there and here the same. Never ask for a login here.
export const CO_BUILD = 'https://sageion.com/contact_us/#co-build';
const MAIL = 'admin@sageion.com';

export default function Challenge() {
  return (
    <section className="card challenge" aria-labelledby="challenge-title">
      <div>
        <h2 id="challenge-title">Now challenge us with your own APIs</h2>
        <p>
          Bring a sandbox with test data, a few of your APIs and a workflow you have in mind. Within 14 days we show you a
          working agent on them, free, with nothing to buy afterwards.
        </p>
        <p className="small muted">Please never email a password. We agree on a safe way to share the sandbox login on the first call.</p>
      </div>
      <div className="demo-actions">
        <a href={CO_BUILD} target="_blank" rel="noopener" className="btn btn-primary">Challenge us, free</a>
        <a href={`mailto:${MAIL}?subject=${encodeURIComponent('Try Sageion on our own APIs')}`} className="btn">Email {MAIL}</a>
      </div>
    </section>
  );
}
