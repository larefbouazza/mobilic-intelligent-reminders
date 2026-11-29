# Tokrize branding

- Primary brand: **Tokrize Temps Pro**.
- Initial product vertical: **Tokrize Livraison**.
- Positioning: independent software for work-time, break and mobile-team
  management.
- Tokrize must not use government logos, government domains, public-service
  wording or third-party trademarks in its user interface.
- The product must not claim government approval, official status or legal
  certification unless a written authorization exists for that exact release.
- Required upstream and third-party license notices remain in `LICENSE.txt`
  and the dependency metadata; they are legal notices, not product branding.
- All privacy, terms, data-retention, hosting and contact details must match
  the actual production infrastructure before a store submission.

## Public website

Run `node scripts/build-tokrize-demo.mjs` and serve `dist/` with a static
HTTP server. The build checks every published file against an explicit list and
rejects legacy branding, official links, embedded media and remote resources.
The public website is a simulation with no accounts or employee records.
Its reminder time uses the device clock while the tab is visible. Sound and
vibration in the manual test depend on the device and browser.

The repository also retains the legacy full application as development code.
It uses a separate build output and must not be deployed to the public site.
