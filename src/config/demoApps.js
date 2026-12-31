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
  demo_0: { appId: 'APP-myaiz4pu-n72ewf', apiKey: 'VEVOLThNM0QyX19TRVBSQVRPUl9fQVBQLW15YWl6NHB1LW43MmV3Zg==', region: 'US' },
  demo_1: { appId: 'APP-myalb9c7-7dkf3e', apiKey: 'VEVOLThNM0QyX19TRVBSQVRPUl9fQVBQLW15YWxiOWM3LTdka2YzZQ==', region: 'US' },
  demo_2: { appId: 'APP-myalym0p-hdkosx', apiKey: 'VEVOLThNM0QyX19TRVBSQVRPUl9fQVBQLW15YWx5bTBwLWhka29zeA==', region: 'US' },
  demo_3: { appId: 'APP-myamndx9-rfqbzw', apiKey: 'VEVOLThNM0QyX19TRVBSQVRPUl9fQVBQLW15YW1uZHg5LXJmcWJ6dw==', region: 'US' },
  demo_4: { appId: 'APP-myan3rwq-ao25u8', apiKey: 'VEVOLThNM0QyX19TRVBSQVRPUl9fQVBQLW15YW4zcndxLWFvMjV1OA==', region: 'US' },
  demo_5: { appId: 'APP-myaofk0f-27m2xw', apiKey: 'VEVOLThNM0QyX19TRVBSQVRPUl9fQVBQLW15YW9mazBmLTI3bTJ4dw==', region: 'US' },
  demo_6: { appId: 'APP-myaoxtdo-0jln6i', apiKey: 'VEVOLThNM0QyX19TRVBSQVRPUl9fQVBQLW15YW94dGRvLTBqbG42aQ==', region: 'US' },
  demo_7: { appId: 'APP-myaqu1gf-vzw3gx', apiKey: 'VEVOLThNM0QyX19TRVBSQVRPUl9fQVBQLW15YXF1MWdmLXZ6dzNneA==', region: 'US' },
  demo_8: { appId: 'APP-myarfan5-z2tdc8', apiKey: 'VEVOLThNM0QyX19TRVBSQVRPUl9fQVBQLW15YXJmYW41LXoydGRjOA==', region: 'US' },
  demo_9: { appId: 'APP-myat0ql1-yj80ry', apiKey: 'VEVOLThNM0QyX19TRVBSQVRPUl9fQVBQLW15YXQwcWwxLXlqODByeQ==', region: 'US' },
  demo_10: { appId: 'APP-myavx19j-gqzmp0', apiKey: 'VEVOLThNM0QyX19TRVBSQVRPUl9fQVBQLW15YXZ4MTlqLWdxem1wMA==', region: 'US' },
  demo_11: { appId: 'APP-myaw8er6-jhupgw', apiKey: 'VEVOLThNM0QyX19TRVBSQVRPUl9fQVBQLW15YXc4ZXI2LWpodXBndw==', region: 'US' },
  demo_12: { appId: 'APP-myawh10l-11bxqi', apiKey: 'VEVOLThNM0QyX19TRVBSQVRPUl9fQVBQLW15YXdoMTBsLTExYnhxaQ==', region: 'US' },
  demo_13: { appId: 'APP-myaxzsyx-ekuhzb', apiKey: 'VEVOLThNM0QyX19TRVBSQVRPUl9fQVBQLW15YXh6c3l4LWVrdWh6Yg==', region: 'US' },
  demo_14: { appId: 'APP-myaxi1br-5llw6f', apiKey: 'VEVOLThNM0QyX19TRVBSQVRPUl9fQVBQLW15YXhpMWJyLTVsbHc2Zg==', region: 'US' },
  demo_15: { appId: 'APP-myaxr8mf-dhiohq', apiKey: 'VEVOLThNM0QyX19TRVBSQVRPUl9fQVBQLW15YXhyOG1mLWRoaW9ocQ==', region: 'US' },
  demo_16: { appId: 'APP-myb4v4wb-62fxsx', apiKey: 'VEVOLThNM0QyX19TRVBSQVRPUl9fQVBQLW15YjR2NHdiLTYyZnhzeA==', region: 'US' },
  demo_17: { appId: 'APP-myb56xnu-u1wl5f', apiKey: 'VEVOLThNM0QyX19TRVBSQVRPUl9fQVBQLW15YjU2eG51LXUxd2w1Zg==', region: 'US' },
  demo_18: { appId: 'APP-myb5hdao-xnp0qj', apiKey: 'VEVOLThNM0QyX19TRVBSQVRPUl9fQVBQLW15YjVoZGFvLXhucDBxag==', region: 'US' },
  demo_19: { appId: 'APP-myb6d9gf-5a23u5', apiKey: 'VEVOLThNM0QyX19TRVBSQVRPUl9fQVBQLW15YjZkOWdmLTVhMjN1NQ==', region: 'US' },
  demo_20: { appId: 'APP-myb6rj6b-hha2zl', apiKey: 'VEVOLThNM0QyX19TRVBSQVRPUl9fQVBQLW15YjZyajZiLWhoYTJ6bA==', region: 'US' },
  demo_21: { appId: 'APP-mybbb01q-01orzw', apiKey: 'VEVOLThNM0QyX19TRVBSQVRPUl9fQVBQLW15YmJiMDFxLTAxb3J6dw==', region: 'US' },
  demo_22: { appId: 'APP-mybbj3hz-psf3bs', apiKey: 'VEVOLThNM0QyX19TRVBSQVRPUl9fQVBQLW15YmJqM2h6LXBzZjNicw==', region: 'US' },
  demo_23: { appId: 'APP-myawh10l-11bxqi', apiKey: 'VEVOLThNM0QyX19TRVBSQVRPUl9fQVBQLW15YXdoMTBsLTExYnhxaQ==', region: 'US' },
  demo_all: { appId: 'APP-myb6k6ij-9rlmsr', apiKey: 'VEVOLThNM0QyX19TRVBSQVRPUl9fQVBQLW15YjZrNmlqLTlybG1zcg==', region: 'US' },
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
