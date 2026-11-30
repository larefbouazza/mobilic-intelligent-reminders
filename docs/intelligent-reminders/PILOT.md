# Tokrize full application: isolated local pilot

This pilot runs the real accounts, company memberships, activity recording and
manager alerts. It is separate from the static `dist/` demonstration. It is not
a production deployment and must not be exposed to the Internet.

## Repositories and prerequisites

- Frontend: https://github.com/larefbouazza/mobilic-intelligent-reminders
- API: https://github.com/larefbouazza/mobilic-api-intelligent-reminders
- Validated local runtime: Python 3.12.10, Node 24, pnpm 10.24.0,
  PostgreSQL and Redis. The historical API Pipfile declares Python 3.13;
  that environment is not the environment validated by this pilot.
- Install frontend dependencies using its lockfile. Install API dependencies
  using its documented installation procedure. Keep secrets out of Git.

## Prepare the API

Use a dedicated local PostgreSQL database named `tokrize-pilot`. The account
must own that database. Do not reset an existing database or use production
data. These PowerShell settings match the local test installation; adapt the
database port and credentials to your own local instance.

```powershell
$env:MOBILIC_ENV = 'dev'
$env:DATABASE_URL = 'postgresql://mobilic@127.0.0.1:55432/tokrize-pilot'
$env:CELERY_BROKER_URL = 'redis://127.0.0.1:6379/14'
$env:DISABLE_EMAIL = 'true'
$env:DISABLE_PASSWORD_CHECK = 'false'
$env:FRONTEND_URL = 'http://127.0.0.1:4173'
$env:FLASK_SKIP_DOTENV = '1'
$env:EXPORT_STORAGE_BACKEND = 'db'
# Choose a temporary password of at least 14 characters in this local shell.
$env:TOKRIZE_PILOT_PASSWORD = [System.Net.NetworkCredential]::new('', (Read-Host 'Pilot password' -AsSecureString)).Password
python -m flask --app app db upgrade
python -m scripts.seed_tokrize_pilot
python -m flask --app app run --host 127.0.0.1 --port 5000
```

Run these commands from the API checkout with its Python environment active.
The seed creates or updates four synthetic accounts with that password:
`manager@tokrize.test`, `worker@tokrize.test`, `late@tokrize.test`, and
`other-manager@tokrize.test`. The last account belongs to a separate company.
The seed refuses nonlocal databases and refuses disabled password checking.
It updates synthetic passwords on rerun; it does not erase records.

## Build and serve the frontend

From the frontend checkout, in another terminal:

```powershell
$env:NODE_ENV = 'production'
npx --yes pnpm@10.24.0 exec babel-node scripts/build.js
node scripts/tokrize-pilot-gateway.mjs
```

Open http://127.0.0.1:4173/login. The gateway serves `build/` and forwards
`/api/` to the local API on port 5000, preserving login cookies. It listens on
loopback only. Stop either development server with Ctrl+C.

## Verify the complete flow

In a third terminal in the API checkout, activate the same Python environment
and set the same environment variables and temporary password:

```powershell
python -m scripts.check_tokrize_pilot
```

This check creates an isolated synthetic worker for each run, writes synthetic
work records and manually runs reminder dispatch.
It verifies real password/cookie login, work recording, a break and mission
closure, named start/break/end alerts for the authorized manager, and isolation
from the worker and the other company's manager. It refuses to run if any push
subscription exists in the pilot database. It does not test delivery to phones
or continuous scheduling. Repeated runs add synthetic mission history.

In the browser, sign in as the manager and open **Entreprise → Alertes
préventives**. Expected examples are Alex Pilote (missed start) and Camille
Pilote (missed break/end). `Visible ici` means a dashboard record; it is not
evidence that a phone notification was delivered. Dates use the browser's local
time zone. This pilot has no real employees and sends no email.

## Remaining production gates

- Provision and verify hosting for the Python API, PostgreSQL, Redis, a Celery
  worker and a single Celery beat scheduler (see API `Procfile`). Static domain
  hosting alone does not run those processes.
- Configure HTTPS, same-origin `/api`, production authentication secrets,
  notification credentials, mail, backups and a tested restore procedure.
- Verify phone permissions and actual push on Android and iPhone, including
  locked/background use, quiet mode and duplicate/retry handling. Local manual
  dispatch does not demonstrate delivery or scheduled execution in production.
- Finish the full app's independent branding and original help content: legacy
  government design assets and other legacy pages remain to be reviewed.
  Preserve required source licenses and copyright notices.
- Verify registration, invitations, password recovery, offline synchronization,
  exports and role permissions in the deployed environment before real use.
- Review privacy/legal disclosures and store requirements against actual
  behavior. Passing software checks cannot certify absence of legal risk.

Do not replace the public demo with the full app until its backend and these
checks are ready. No connection to the official Mobilic service is established
by this pilot.

## Verification record — 2026-11-30

- Full production frontend build passed (Node 24; main bundle `main.b4f69c9d.js`).
- Backend reminder suite: 12 tests passed.
- Real HTTP cookie login, activity/break/mission completion, named manager
  escalations and cross-company/worker isolation passed. Repeat runs use a new
  synthetic worker and assertions match worker IDs, not only display names.
- Browser verified the employee, manager and record-consultation help routes.
  A stale local QA login initially redirected to the home page; normal logout
  cleared it and all three public routes then displayed correctly.
- Removed legacy video/document embeds and unused promotional video components;
  no old YouTube channel, Vimeo player, Resana or Slideshare embed URLs found
  in the generated JavaScript. This is a targeted check, not a whole-app legal
  or branding certification.
- The home introduction no longer describes Tokrize as a government platform.
- No production deployment, official-service integration or real phone push
  delivery was performed by these checks.
