# My Monthly Budget v7.0.1 — Liquid Glass Edition

**REVIEW CANDIDATE. Do not deploy until explicit release approval.**

Source: accepted v6.2 QA Revision 3 hosted archive. Conditional personal-use release; QA-005 concurrent editing remains unresolved. Use only one active window (browser or installed app) for editing. Close all other instances before updating, restoring or exporting. Keep regular private JSON backups. Do not distribute broadly until conflict protection is resolved. Public Pages is not access-controlled.

## Production configuration
- Repository: `wilsonchingit/my-monthly-budget`, main/root. URL: https://wilsonchingit.github.io/my-monthly-budget/
- Finance key: `my-budget-v61-prototype`; fallback `my-budget-v60-prototype` only if the primary key is absent. A malformed primary is preserved, not replaced with fallback. Schema 61; reads 60/61.
- Preferences: `my-budget-ui-preferences`. No automatic QA import or sync.
- Manifest id, start URL, scope: `./` (existing identity); same app name/short name. Icons from accepted QA3 archive.
- Worker scope: production directory only. Cache namespace `my-budget-70-production-https://wilsonchingit.github.io/my-monthly-budget/-3`. Old v6.1 and QA caches deliberately retained; new worker reads only own cache.
- New installations start blank; sample budget remains an explicit option. Wrong URL/local file does not read or write financial storage. Existing valid data is normalised in place; invalid raw data preserved. If storage cannot be read, writes and JSON restore are blocked until a successful reopen.

## Before deployment
1. Export fresh private v7.0 backups from every device/profile; retain previous backups, SHA-256 and financial baselines. Retain the exact v7.0 source/commit (2272b63ac2be1e05b92e54018f459757230f0034) and original v6.1 recovery resources separately. Do not upload backups to GitHub.
2. Review the accompanying verification report. Test migration and recovery with fictional data in an isolated environment before approving production deployment. This candidate is restricted to the production URL; do not deploy it to a QA repository as-is.
3. Close all production tabs/PWAs on every device. After approval only, commit all seven files together to main/root. Preserve `.nojekyll`. Verify Pages Actions, then reopen one production instance online, confirm Version 7.0.1 and financial records. Never clear origin-wide storage or unregister/delete unrelated workers or caches.
4. If data does not reconcile, stop editing and preserve raw data and pre-upgrade backups. Do not blindly restore or rollback while other windows are open. Source rollback alone may not reverse data normalisation. Rollback is not yet verified.

## Known limitations
No actual production upgrade, rollback, or real browser/PWA installation testing of this candidate has been completed. QA3 macOS regression, iPhone/iPad, formal accessibility and performance assessments remain incomplete. QA-005 may also affect backup export and mixed-version windows. Existing financial data is not encrypted by the app; privacy masking is display only. No bank connection, cloud sync or account. Never publish private JSON files.

## v7.0.1 navigation-only hotfix (QA-006)
Five labelled tabs in portrait and compact horizontal dock in short landscape. Financial functions, storage keys, schema and manifest identity retained. Cache revision incremented to 3 for revised candidate. Do not deploy before explicit approval; stop financial editing and retain fresh device-specific backups. Test Android rotation and offline reload before resuming Phase 7 Step 6C.

## v7.0.1 revised candidate (R2)
Removed the persistent yellow top banner by user request. The existing one-window and backup warning remains in Settings > Application and this README. QA-005 remains unresolved. Financial JavaScript and navigation correction are unchanged from the first v7.0.1 candidate. R2 supersedes that undeployed candidate.
