import { DEMOS } from './demos';

// Where the CRM's own backend (be) is. NEXT_PUBLIC_API_URL, set when the page is built or started, wins.
export const API_URL = process.env.NEXT_PUBLIC_API_URL
  || (process.env.NODE_ENV === 'development' ? 'http://localhost:3001' : 'https://booking-backend-1-qgrd.onrender.com');

// The chat's script. npm run dev:stack takes it from the Sageion on this machine, which has to be named on the script tag
// (data-sageion-base): the chat never takes an address on localhost by itself.
export const SAGEION_URL = process.env.NEXT_PUBLIC_SAGEION_URL || undefined;
export const WIDGET_URL = SAGEION_URL
  ? `${SAGEION_URL}/vendor/ssc/bundle.js`
  : 'https://magicchat-core.github.io/prod-ssc-client-cdns/bundle.js';

// The Sageion app of each demo. Both values are public: they are meant for the page.
const PUBLISHED_APPS = {
  demo_0: { appId: 'APP-my3u7ef2-36ce1d', apiKey: 'VEVOLThNM0QyX19TRVBSQVRPUl9fQVBQLW15M3U3ZWYyLTM2Y2UxZA==', region: 'US' },
  demo_1: { appId: 'APP-my3xrusz-1w1kls', apiKey: 'VEVOLThNM0QyX19TRVBSQVRPUl9fQVBQLW15M3hydXN6LTF3MWtscw==', region: 'US' },
  demo_2: { appId: 'APP-my3ypeoq-ni6ynv', apiKey: 'VEVOLThNM0QyX19TRVBSQVRPUl9fQVBQLW15M3lwZW9xLW5pNnludg==', region: 'US' },
  demo_3: { appId: 'APP-my3zgsdr-v9yewm', apiKey: 'VEVOLThNM0QyX19TRVBSQVRPUl9fQVBQLW15M3pnc2RyLXY5eWV3bQ==', region: 'US' },
  demo_4: { appId: 'APP-my41asos-5qjcwn', apiKey: 'VEVOLThNM0QyX19TRVBSQVRPUl9fQVBQLW15NDFhc29zLTVxamN3bg==', region: 'US' },
  demo_5: { appId: 'APP-my41q8ze-z7b93x', apiKey: 'VEVOLThNM0QyX19TRVBSQVRPUl9fQVBQLW15NDFxOHplLXo3YjkzeA==', region: 'US' },
  demo_6: { appId: 'APP-my421flb-vzvqt4', apiKey: 'VEVOLThNM0QyX19TRVBSQVRPUl9fQVBQLW15NDIxZmxiLXZ6dnF0NA==', region: 'US' },
  demo_7: { appId: 'APP-my47d1by-7udbef', apiKey: 'VEVOLThNM0QyX19TRVBSQVRPUl9fQVBQLW15NDdkMWJ5LTd1ZGJlZg==', region: 'US' },
  demo_8: { appId: 'APP-my47lvf2-jjfb82', apiKey: 'VEVOLThNM0QyX19TRVBSQVRPUl9fQVBQLW15NDdsdmYyLWpqZmI4Mg==', region: 'US' },
  demo_9: { appId: 'APP-my47uy0t-mokxv0', apiKey: 'VEVOLThNM0QyX19TRVBSQVRPUl9fQVBQLW15NDd1eTB0LW1va3h2MA==', region: 'US' },
};

// npm run dev:stack: one local app takes the place of all of them.
const LOCAL_APP = process.env.NEXT_PUBLIC_SAGEION_APP_ID
  && { appId: process.env.NEXT_PUBLIC_SAGEION_APP_ID, apiKey: process.env.NEXT_PUBLIC_SAGEION_CLIENT_SECRET, region: 'US' };
export const DEMO_APPS = LOCAL_APP
  ? Object.fromEntries(Object.keys(PUBLISHED_APPS).map((demo) => [demo, LOCAL_APP]))
  : PUBLISHED_APPS;

// The last demo on the list that has an app: "Everything together", once it is there.
export const LATEST_DEMO = DEMOS.findLast((demo) => DEMO_APPS[demo.id]).id;

// Which demo's chat belongs on a page: the list has the latest one, a demo page has its own,
// and the CRM pages keep the one that was opened last.
export function demoFor(pathname) {
  const opened = pathname.match(/^\/demos\/(demo_\w+)/)?.[1] ?? new URLSearchParams(window.location.search).get('demo');
  if (pathname === '/') sessionStorage.removeItem('demo');
  else if (DEMO_APPS[opened]) sessionStorage.setItem('demo', opened);
  return openedDemo() ?? LATEST_DEMO;
}

// The demo someone chose in this tab, if any.
export function openedDemo() {
  const asked = new URLSearchParams(window.location.search).get('demo');
  const demo = DEMO_APPS[asked] ? asked : sessionStorage.getItem('demo');
  return DEMO_APPS[demo] ? demo : null;
}
