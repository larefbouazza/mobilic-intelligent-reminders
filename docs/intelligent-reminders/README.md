# Tokrize Temps Pro — intelligent reminders (experimental frontend)

The frontend part of the experimental reminder feature is opt-in and off by
default. It adds company-admin settings, a preventive-alert audit panel, and
three optional Web Push actions with icons for each worker reminder. Existing Tokrize activity and authentication flows
remain the source of truth.

The complete application is built with `scripts/build.js` into `build/`.
It requires a running Tokrize API and the original authentication and company
memberships. The standalone published demonstration is built separately into
`dist/` and has no accounts.

Managers sign in with their own accounts and open **Entreprise → Alertes
préventives**. This panel fetches the selected company's alerts every 30 seconds
while open. If a phone notification is unavailable, the alert still appears
here. Teammates and administrators of another company cannot read it.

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
- The browser notification opens a normal Tokrize deep link; it does not run a
  mutation from the lock screen.
- Break reminders expose three icon actions: start the break, remind later, or
  confirm that the break was already taken. Android and iOS may render the
  icon/title arrangement slightly differently.
- When the PWA is open, the reminder is promoted to a full-screen in-app gate:
  it has no close button and remains until the worker chooses an action or
  selects the explicit "not working today" option. This is an in-app gate,
  not an operating-system full-screen intent.
- Manager push alerts identify the worker and the missing step, with a
  "Voir le salarié" action. They do not alter the worker's recorded time.
- The driver-safety notice is included in reminder payloads.
- Push notifications request a short vibration pattern and the normal system
  notification sound. The browser/phone may suppress either one through
  silent mode, Focus/Do Not Disturb, permissions, or notification-channel
  settings; a PWA cannot override those operating-system controls.
- No push secret, token, employee data, or production URL belongs in Git.

The backend data model, migration, deterministic planner, local demo and
activation boundaries are documented in the `mobilic-api` repository under
`docs/intelligent-reminders/`.
