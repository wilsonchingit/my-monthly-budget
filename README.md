# My Monthly Budget v7.2 — Category Balance Enhancement (Revision 2)

Production release candidate. Do not upload or commit until the owner authorises deployment.

## What's new
- Home > Budget categories: three aligned metrics for Planned, Utilised and Remaining. Category name above; progress bar below; theme-aware dividers.
- Remaining equals planned allocation less actual utilisation (integer cents). Over budget displays an absolute excess and danger colour. Bank repayments do not change the balance. Privacy mode masks all three numeric values and suppresses over-budget styling; proportional progress bars remain visible.
- The v7.1 Quick Start wizard, existing-user bypass, six theme combinations, financial calculations, validation, draft behaviour and persistence remain unchanged.

## Compatibility and deployment
- Same production URL: https://wilsonchingit.github.io/my-monthly-budget/
- Finance keys: my-budget-v61-prototype (primary); my-budget-v60-prototype (fallback only when primary absent). Schema 61; reads 60/61. Appearance key: my-budget-ui-preferences. Guided setup/profile keys retained.
- Manifest identity, scope, start URL, name, short name and icons unchanged; description updated. Production-only worker, same production cache prefix, revision 5.
- Seven files at repository root. Upload only the four changed extracted files: index.html, manifest.json, sw.js and README.md. Retain both icons and .nojekyll. Do not upload ZIPs, preview HTML or private backups.
- Before committing: export fresh private JSON backups from every production dataset and retain the exact v7.1 recovery archive (commit 9a5718726eeba591a273d1f4c9c6dfb0203218ed). Close all production tabs/PWAs; stop editing. Commit the four changed files together, wait for Pages deployment, then reopen one instance at a time. Verify version, financial records, new category balances and offline operation.
- If anything differs unexpectedly, stop editing and preserve evidence. Do not clear browser storage or uninstall. Source rollback alone is not a verified data rollback.

## Scope and limitations
Controlled personal-use release. QA-005 concurrent editing outside onboarding remains unresolved; use one editing window at a time and keep regular private JSON backups. Six other production environments, formal accessibility, performance and full rollback testing remain deferred. Guided setup requires Web Locks. App stores records locally, not encrypted by the app; no cloud sync.
