# My Monthly Budget V8.1 — Currency Selection

**Controlled personal-use production release.** Prepared for the owner's separate deployment approval; do not upload before safeguards are confirmed.

## Release baseline
- Previous production: V8.0 — Financial Insights Edition, commit 9f62b78f030de633a0e59f949db5cab68a6db0b3. All seven archived V8 files matched the production commit in read-only verification.
- Owner accepted the isolated V8.1 RC1 implementation and confirmed all three simplified UAT checks passed on 21 December 2026. The isolated repository was not accessible to the assistant's GitHub connector (404); deployed source and physical device results are owner-confirmed, not independently verified. This package is converted from the exact saved, owner-approved RC1 ZIP.
- Approved currency feature and Insights code are unchanged from RC1. Production URL guard, existing finance/legacy/appearance keys, PWA identity and worker prefix restored. Cache revision advanced from 6 to 7. No fictional backup or test namespace is included.

## What's new
- Settings → Currency: searchable catalogue of 56 currencies, by name, code or symbol. Select, apply and confirm. MYR is the default.
- Currency-aware Home, Budget, Activity, Insights, Savings Goals, guided setup, editors, alerts, charts and historical/report exports. CSV and PNG file names and report contents identify the selected ISO currency. JSON backup filenames include currency code.
- Currency changes are display-only. No exchange rates, conversion, monetary rescaling, cloud synchronisation or schema change.
- Existing integer-cent financial data and schema 61 (compatible with 60/61) retained. Currencies with three normal decimal places are outside scope; existing fractions are displayed even for whole-unit currencies. The existing input/storage model allows two decimals.
- Currency is a local preference stored under my-budget-ui-preferences-currency-v81; original theme and Insights preferences are unchanged. Currency is not contained in financial JSON backups. Set the correct denomination independently on every device/profile before restoring financial records. Changing appearance does not reset the currency.

## Controlled deployment
1. Export fresh PRIVATE V8.0 JSON financial backups from each production device/profile. Retain them separately and verify contents privately. Do not upload financial backups to GitHub. Retain the exact V8.0 source recovery archive.
2. Close all production windows after saving existing edits. The inherited QA-005 concurrent-editing risk remains unresolved.
3. The owner updates only four files in the existing production repository main branch: index.html, manifest.json, sw.js, README.md. Keep .nojekyll, icon-192.png and icon-512.png unchanged.
4. Wait for successful Pages deployment. Reopen the existing installed PWA on Windows and Android; do not uninstall or clear storage.
5. Verify V8.1, default MYR (unless deliberately selected), existing records and original numeric totals. Check selected currency persists and works offline. Export fresh private V8.1 backups. When using existing MYR-denominated records, normally keep MYR; changing the currency label does not convert their denomination.
6. If any unexpected change appears, stop editing, preserve evidence, and retain private backups. Source rollback alone does not establish data recovery. Do not blindly restore data or delete storage.

## Compatibility and limitations
- Production site: https://wilsonchingit.github.io/my-monthly-budget/
- Original primary/legacy finance storage keys, appearance, setup/profile and Insights preferences retained.
- PWA manifest identity fields unchanged; cache revision 7 only updates production-scoped assets.
- 107 focused source/logic/simulated DOM and canvas checks and 9 simulated production-worker checks passed. This is not a live browser or upgrade test. Three UAT checks were passed per owner confirmation. Production post-deployment checks remain pending.
- QA-005, additional platforms, formal accessibility/performance and full rollback remain accepted limitations. Privacy mode is masking, not encryption. Data stays on the browser/profile. The assistant has not modified the production repository.
