# TODO

Reference CRM frontend (Demo1 booking app) that mounts the Sageion widget.
Task IDs `CRMFE-n` follow the TODO rules in the workspace CLAUDE.md. Next free: CRMFE-5.

## Branches
- [ ] CRMFE-1 Uncommitted work in the local checkout (`demo1_before_sageion`): `app/layout.jsx`,
      `DemoBookingModal.jsx`, `sageionDemos.js`, `package-lock.json`, and untracked
      `app/(public)/local-bundle/`: commit what is wanted (not the `*.hot-update.js` files).
- [ ] CRMFE-2 Merge `feat/signed-identity` (pass the backend's `user_hash` to the widget) into
      `demo1_after_sageion` (with CRMBE-3).

## Follow-ups
- [ ] CRMFE-3 The demo loads the widget from `dev-ssc-client-cdns` / `prod-ssc-client-cdns` (layout.jsx);
      that build is from Dec 6. Re-test once the new bundle is published (see P2A-2, CC-2).
- [ ] CRMFE-4 `SAGEION_API_KEY` in `sageionDemos.js` is the browser key (tenant + app id, not a secret):
      fine in page code, but never put the app's client secret or rest_api_key there.
