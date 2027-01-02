# TODO

Reference CRM frontend (Demo1 booking app) that mounts the Sageion widget.
Task IDs `CRMFE-n` follow the TODO rules in the workspace CLAUDE.md. Next free: CRMFE-15.

- [ ] CRMFE-14 The site counts its visitors for the Sageion team: people per day, time, which demos, chat used or not; no cookie, no names, nothing
      someone types (asked by the user, 2026-12-31; feat/crmfe-14-visit-counter). **Publish only after** the server part (DEMO-9) is on
      production and the privacy page (LAND-118) says it. Our own browsers: open the site once with `?count=off`
- [x] CRMFE-13 demo_9 can be finished with the shared account: while the chat waits, the guide shows the order with Approve and Reject, next to the open chat;
      and what to do when there is enough in stock (fix/crmfe-13-approve-here, 2026-12-31; see CRMBE-29)
- [x] CRMFE-12 Only demos with a public video are on the site: demo_0 to demo_9, with their new apps (the old apps are gone, their chats said "No app
      found") (feat/crmfe-12-first-ten, 2026-12-31; asked by the user). A later demo appears by itself when it gets its `video` id
- [x] CRMFE-11 All 25 demos with their new app IDs (feat/crmfe-10-lead-to-live-demo, 2026-12-31). demo_10 and later show our own thumbnail and "coming
      soon" until their videos are on YouTube: then add `video` in `demos.js`. Publish after the backend (CRMBE-27), its settings on Render and the
      switch of the demo account's API addresses to the live server
- [x] CRMFE-10 The home page leads to the interactive demos (user, 2026-12-31): a button on every card opens the CRM page with that demo's
      chat and a guide with the sentences to ask, a welcome explains the site, search, vertical or horizontal cards, previous and next,
      "Your turn" when a video ends, and an invitation to the free Co-Build (feat/crmfe-10-lead-to-live-demo). Not published yet
- [x] CRMFE-9 "Forgot password?" on the sign-in page (email, code and new password, then signed in) and "Change password" for a signed-in
      user (feat/crmfe-9-password-reset, 2026-12-29). Publish after the server has CRMBE-20
- [x] CRMFE-8 The live server (Render) sleeps after 15 quiet minutes. A page now wakes it (GET /health) when it opens, when someone
      returns to the tab or types, at most once in 10 minutes; the sign-in forms say so when it is slow (feat/crmfe-8-wake-server,
      2026-12-29). The server's own limits: CRMBE-19
- [x] CRMFE-7 `npm run dev:stack` uses the Sageion on this machine (qchat/dev): its chat script and one local app for all demos, from
      `.env.dev-stack`. The published page is unchanged (feat/crmfe-7-dev-stack, 2026-12-28)

## Demos screen
- [x] CRMFE-5 `/` lists all ten demo videos, each opens on its own page (`/demos/demo_N`) with that demo's chat; the list has the
      chat of the last demo (feat/crmfe-5-demos-screen, 2026-12-27)
- [x] CRMFE-6 One address for be, `API_URL` in `src/config/demoApps.js`: Render when published, localhost:3001 under `npm run dev`,
      or NEXT_PUBLIC_API_URL. The published page called plain http, which browsers block (fix/crmfe-6-api-url, 2026-12-27)

## Branches
- [x] CRMFE-1 Uncommitted work in the local checkout (`demo1_before_sageion`): `app/layout.jsx`,
      `DemoBookingModal.jsx`, `sageionDemos.js`, `package-lock.json`, and untracked
      `app/(public)/local-bundle/`: commit what is wanted (not the `*.hot-update.js` files).
      Closed 2026-12-28: Out of date: the checkout is clean and those files are gone since the demos were rebuilt (CRMFE-5).
      Six old stashes are still there.
- [x] CRMFE-2 Merge `feat/signed-identity` (pass the backend's `user_hash` to the widget) into
      `demo1_after_sageion` (with CRMBE-3).
      Closed 2026-12-28: Out of date: the current page signs the user (CRMBE-2).

## Follow-ups
- [x] CRMFE-3 The demo loads the widget from `dev-ssc-client-cdns` / `prod-ssc-client-cdns` (layout.jsx);
      that build is from Dec 6. Re-test once the new bundle is published (see P2A-2, CC-2).
      Closed 2026-12-28: The page loads the prod widget, and all ten demos were filmed with it.
- [x] CRMFE-4 `SAGEION_API_KEY` in `sageionDemos.js` is the browser key (tenant + app id, not a secret):
      fine in page code, but never put the app's client secret or rest_api_key there.
      Closed 2026-12-28: Not a task but a rule to keep.
