# Tokrize Temps Pro

Tokrize Temps Pro is a work-time, break and mobile-team management application
for delivery and field-service organizations.

## Product scope

- employee and manager work-time tracking;
- configurable intelligent reminders;
- break and mission follow-up;
- manager visibility and exports;
- responsive web/PWA interface for phones and desktop browsers.

## Development

For the full employee/manager pilot, see [local setup and verification](docs/intelligent-reminders/PILOT.md).

```bash
pnpm install --frozen-lockfile
pnpm start
```

The production frontend is built with:

```bash
pnpm exec react-dsfr copy-static-assets
pnpm exec react-dsfr update-icons
pnpm exec babel-node scripts/build.js
```

The API is maintained separately in the companion repository. Configure the
API, authentication, notification and storage services before any public or
commercial deployment.

## Legal and attribution

Tokrize is an independent commercial brand and is not a government service.
Third-party and upstream copyright notices, dependency licenses and the MIT
license are retained in this repository. Review `LICENSE.txt` and the public
privacy/legal pages before each release.
