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
