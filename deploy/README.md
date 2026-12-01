# Deploying the full application

There are two different outputs:

| Output | Command | Purpose |
| --- | --- | --- |
| `dist/` | `node scripts/build-tokrize-demo.mjs` | Public standalone simulation; no work-time API calls |
| `build/` | `npx --yes pnpm@10.24.0 build` | Full React application; requires same-origin `/api/` Flask backend |

The existing `.openai/hosting.json` intentionally publishes `dist/`. Changing
that directory alone will not deploy the Python API or make synchronization work.

The live root-domain `/api/*` route is already owned by a separate Cloudflare
Worker (`tokrize-service`). Do not overwrite that route with the fork's API.
Deploy the full app on its own approved hostname and use the companion API
repository's `deploy/production/compose.yaml` + `Caddyfile`. Authentication is
independent until an explicit, tested account migration/SSO design is completed.

Before opening the full app: verify registration, invitations, password reset,
role isolation, exports, phone push and offline replay. Official Mobilic records
require the separate, consented API integration; local database IDs and locally
generated control codes are not official Mobilic IDs or control QR codes.

## Verification on 2026-12-01

The full build passed with Node 24.22.3 and pnpm 10.24.0 (frozen lockfile).
The static demo packaging also passed. No public deployment was performed.
The large vendor bundle (2.14 MB gzip) remains an optimization target; build
success alone does not demonstrate live backend, phone push or synchronization.

## Production routing audit — 2026-12-01

Cloudflare's live configuration confirms that both the apex and www DNS records
point to `custom-domains.chatgpt.site`, not to the existing Pages project.
The Pages project `tokrize` lists only `tokrize.pages.dev` as its domain;
its most recent production deployment was successful on 2026-10-29, and was
an ad-hoc deployment rather than a connected Git build. Publishing to Pages
alone therefore does not update the current apex website.

Both `tokrize.com/api/*` and `www.tokrize.com/api/*` route to the existing
`tokrize-service` Worker. Preserve those routes, current customer accounts,
requests, payments and email DNS records. The private main Tokrize repository
(`bouazzalaref-dev/ToKRIZE`) was not accessible to the current GitHub connection.
No live end-to-end HTTP check could be completed by the available web client.

Release sequence: recover access to the primary source and publishing project;
provision the separate full-app backend and database; validate it on a separate
hostname; link it from the existing Tokrize site; verify the full user workflow
and official Mobilic sandbox integration before promoting or changing production
routing. Never claim official synchronization based solely on a successful build.
