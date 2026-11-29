# Mobilic — intelligent reminders (experimental frontend)

The frontend part of the experimental reminder feature is opt-in and off by
default. It adds company-admin settings, a preventive-alert audit panel, and
optional Web Push actions. Existing Mobilic activity and authentication flows
remain the source of truth.

## Validate locally

From this repository on Windows:

```powershell
npx --yes pnpm@10.24.0 install --frozen-lockfile --config.engine-strict=false
$env:NODE_ENV = "development"
npx --yes pnpm@10.24.0 --config.engine-strict=false exec eslint --config eslint.config.mjs --ext .js,.jsx ./
$env:NODE_ENV = "production"
npx --yes pnpm@10.24.0 --config.engine-strict=false exec babel-node scripts/build.js
```

The historical `pnpm lint` script uses Unix-style environment assignment and
is not directly runnable from PowerShell; the direct ESLint command above is
the equivalent validation.

## Safety contract

- The feature flag is false by default.
- The browser notification opens a normal Mobilic deep link; it does not run a
  mutation from the lock screen.
- The driver-safety notice is included in reminder payloads.
- No push secret, token, employee data, or production URL belongs in Git.

The backend data model, migration, deterministic planner, local demo and
activation boundaries are documented in the `mobilic-api` repository under
`docs/intelligent-reminders/`.
