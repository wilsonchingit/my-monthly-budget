# My Monthly Budget V8 — Financial Insights Edition

**Controlled personal-use production release — prepared for owner-authorised deployment.**
Do not upload or commit before the owner approves the release preparation and safeguards.

## Release baseline
- Previous production: V7.2 R2, commit eea4259c7da4b8e77e1169ccae8cc202095011dd.
- Approved isolated UAT: RC1, test commit 72e69139ff8838499aeb3b021588ce8f6cd21f52; six consolidated checks passed per owner's confirmation on 21 December 2026. All six substantive files match RC1; the test .nojekyll contains a harmless newline.
- Approved Insights code is byte-identical to RC1. Production-specific changes restore the original URL guard, finance/legacy/appearance storage keys, PWA identity, and production worker cache namespace (revision **6**); version labels/backup filename and README updated. No test records in this package.

## What's new
- Collapsed-by-default Financial Alerts at the top; six primary financial KPIs.
- Interactive spending donut, budget progress bars, monthly expense/savings bars, cumulative savings trend, and outstanding bank/card commitment breakdown.
- Inline drill-down, filters, historical periods/comparisons, persistent category colours, remembered section preferences, and exact-value exports (CSV, print/PDF through the browser, chart PNG).
- Savings category designation; existing savings goals remain separate.
- Existing Home, Budget, Activity, Settings, Quick Start, schema 61 and all three Liquid Glass themes with light/dark combinations retained.

## Financial calculations
All calculations use original recorded integer cents. Designated savings categories are excluded from ordinary expense totals, but their actual utilisation remains in total budget utilisation. Actual savings are recorded utilisation of designated savings categories, not additions from goals. Remaining cash = income − direct recorded purchases − bank repayments. Outstanding = recorded card purchases − repayments. Uncommitted = remaining cash − outstanding, so recorded debt is not counted twice. These are selected budget-month figures, not bank balances. Missing months are excluded; drafts, current and future records are qualified. Privacy mode hides new chart data and prevents Insights export until privacy mode is disabled.

## Compatibility
- Production URL: https://wilsonchingit.github.io/my-monthly-budget/
- Finance storage: my-budget-v61-prototype (primary), my-budget-v60-prototype (fallback only if primary absent); schema 61, reads 60/61.
- Appearance preference key: my-budget-ui-preferences. Setup/profile values retain their existing keys. V8 Insights adds my-budget-ui-preferences-insights-v8. No finance JSON schema migration.
- Manifest id/start_url/scope, display name, icons and other identity fields preserved.
- Savings designation, category colours and layout preferences are local UI preferences, not financial backup data. Configure savings categories on each production device/profile after deployment. Nothing is copied from the UAT environment.

## Controlled deployment
1. Export fresh PRIVATE V7.2 R2 JSON backups from every production device/profile. Save separately and verify these are non-empty valid backups; do not attach/upload them to GitHub. Keep exact V7.2 R2 recovery source separately.
2. Stop all edits and close every production browser tab and installed PWA. Existing QA-005 (concurrent editing outside onboarding) remains unresolved.
3. The owner should update only four files in the existing production repository main branch: index.html, manifest.json, sw.js, README.md. Retain the exact existing .nojekyll, icon-192.png and icon-512.png. Do not upload ZIP, UAT sample, working files, or financial records.
4. Wait for successful GitHub Pages deployment; reopen each existing production application one device at a time. Do not clear storage, uninstall, or restore a backup unless deliberate recovery is required.
5. Verify V8 identity, existing records/financial values and backup capability; designate savings categories separately on each device, then verify Insights and installed PWA/offline operation.
6. If unexpected discrepancies appear, stop editing, preserve evidence and privately retain backups. Source rollback alone is not verified data rollback. Consult recovery instructions rather than overwriting or deleting financial storage.

## Accepted limitations
Owner accepted simplified UAT (six checks, Windows/Android) using fictional data. 71 production source/logic and 9 simulated service-worker checks passed; not live production or physical-device verification. Additional environments, full accessibility/performance and full rollback testing are deferred. Records remain local to the device/profile and are not encrypted by the app; privacy masking is not encryption. Guided setup requires Web Locks. No external analytics or cloud sync added. No production changes were made by the assistant in preparing this package.
