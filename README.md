# My Monthly Budget v7.1 — Quick Start Edition

Production release candidate. Do not upload or commit until the owner authorises release.

## What's new
- Three-step first-time guided setup: name, income and appearance; categories and allocations; review and create.
- Existing or legacy records bypass automatic setup. Guided setup in Settings can create an unused month, never replace an existing month.
- Draft progress is local; confirmed records are saved only on explicit creation. Guided setup requires Web Locks, and fails closed if unavailable; manual budget setup remains available after skipping the wizard.
- Name is local-only, not included in finance backups. No account, cloud sync, analytics or bank connection.

## Compatibility and deployment
- Same production URL: https://wilsonchingit.github.io/my-monthly-budget/
- Finance keys: my-budget-v61-prototype (primary); my-budget-v60-prototype (fallback only when primary absent). Schema 61; reads 60/61. Existing appearance key: my-budget-ui-preferences.
- Manifest id, scope, start URL, name, short name and icons unchanged. Production-only service worker; same production cache prefix, revision 4.
- Seven files at repository root; upload the extracted files, not this archive. The existing .nojekyll and icons need not be re-uploaded if unchanged.
- Before committing, export a fresh private JSON backup from every device/browser dataset and keep the exact v7.0.1 R2 recovery source (commit 4b990c189f66124ed74283001fbd2022f1d61935). Do not upload personal backups.
- Close all production instances and stop editing until a controlled upgrade on one device at a time has been accepted.
- Verify deployment, existing records and offline operation before routine use. If anything differs unexpectedly, stop editing and preserve evidence. Do not clear browser storage. Rollback of source is not a verified data rollback.

## Scope and limitations
Controlled personal-use release. QA-005 concurrent editing outside the onboarding flow remains unresolved: one editing window at a time, and regular private JSON backups. No persistent warning banner. Six deferred production environments, formal accessibility and performance assessments and full rollback simulation remain deferred. Production migration and real installed PWA operation must be checked after deployment. Public Pages is not access controlled; the app stores financial records in local browser storage, not encrypted by the app.
