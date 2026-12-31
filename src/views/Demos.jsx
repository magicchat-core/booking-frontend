import Challenge from '@/components/Challenge';
import DemoList from '@/components/DemoList';
import Welcome from '@/components/Welcome';
import { DEMOS, FIRST_LIVE } from '@/config/demos';

export default function Demos() {
  return (
    <>
      <h1>{DEMOS.length} AI agents you can try right now</h1>
      <p className="muted">
        Each one is a workflow inside this demo CRM, made from the CRM&apos;s own APIs. Use it yourself, and watch how it was built.
      </p>
      <div className="demo-actions">
        <a href={FIRST_LIVE} className="btn btn-live">Try the first one</a>
        <Welcome />
      </div>
      <DemoList />
      <Challenge />
    </>
  );
}
