# Findings

## 2026-12-30 - T10 Detail Report section built (not yet checked in the browser)

- Added contractor counts per category, separate Lagging/Leading row sources and the Detail Report section on `Statistics.Home_Statistics`.
- **Page expressions reject `formatDecimal`** (CE0117 on all 16 value cells; `mxcli check` passed, only `docker check` caught it).
  Fix: the microflow formats each cell into a `*Text` attribute (`SUB_Dashboard_FormatValue`) and the page only shows the text.
- A page `ALTER ... replace` script is one-time: re-running it fails once the placeholder is gone.
- Gates: docker check 0 errors; lint 0 errors, 418 warnings, 1017 info; report 8/100, no consistency errors; tests 35/35.
- Not verified: rendering, column toggle refresh, guidance link.

## 2026-12-30 T10 batch 2: detail rows fixed
- Hours and Headcount rows are now marked Lagging. Total(PTD) equals SE when no contractor was selected in the PTD reports; it is blank when a selected contractor's data is missing (two helper microflows). Retired indicators without values are hidden.
- `SUB_Dashboard_BuildSummary` returns a partial sum, not empty, when man-hours are missing. Summary cards and the SE/Subcontractors hours columns therefore show partial figures. Not changed.
- Adding a decision inside a loop is refused by exec until the flow is redrawn (`layout flows`), then rebuilt. Lay out with `--style true-right-false-down` to avoid loop overlap warnings.
- `docker check` 0 errors; lint 0 errors, 414 warnings; report 8/100; tests 32/32. `SUB_Dashboard_BuildSummary` has existing loop-layout warnings.

## 2026-12-30 T10 batch 1: visibility fields validated
- The ten category visibility fields passed all gates: `docker check` 0 errors; lint 0 errors, 411 warnings, 1009 info; report 8/100 with no consistency errors; tests 30/30. The dashboard page differs from the previous commit only in default text render settings.

## 2026-12-30 Claude Code setup
- The session hook failed on every start because it provisions PostgreSQL and `initdb` is not installed. It now prepares HSQLDB and succeeds in about 11 seconds. A full `mxcli init` may regenerate the hook; `init --sync-skills` left it intact in a scratch copy.
- `sh scripts/test-isolated.sh` replaces the manual two-group test runs: it runs the MDL 0 and MDL 1 files in parallel, each in a temporary copy on HSQLDB. All 30 tests passed (15 + 15) in about 4 minutes. `mxcli test` has no option to disable scheduled events, so they may run inside those copies.
- Baseline of the working tree, including the uncommitted T10 fields: `mxcli docker check` 0 errors; lint 0 errors, 411 warnings, 1009 info; quality report 8/100 (previously 9/100) with 0 consistency errors. The setup changed no model files; the cause of the one-point drop was not investigated.
- The T10 fields still have no tests of their own, and nothing was checked in Studio Pro or a browser.

## 2026-12-29
Continue T10 Dashboard in C:\Projects\SE_Projects\EHS-Statistic_exp, branch feature/T10-dashboard. Read the root AGENTS.md and applicable instructions first. Keep all model changes inside Statistics. Before any model write, check that SETSO-EHS.mpr.lock and .git\index.lock are absent; keep Studio Pro closed or don’t save there. Use the existing project/scripts—don’t reset or discard pending work.

Last committed batch: 8b74fb9 (“Support per-category dashboard summaries”). It added category-aware summaries and a regression test; its two test dialect groups passed 30/30, and mxcli docker check passed with 0 errors.

The PTD detail batch now uses category-specific accumulator helpers plus a contractor-total helper; no persisted entities changed. Both scripts pass `mxcli check`. The first execution rebuilt the builder after changing its loop body; the second reported all 8 documents unchanged. A targeted `mxcli layout flows` on the builder moved one object and cleared its layout overlaps.

Final lint: 0 errors, 416 warnings, 999 info; no new complexity or layout warning for the PTD helpers. `mxcli report` builds, scores 9/100, and reports 0 consistency errors, 84 warnings and 4 deprecations. `mxcli docker check` passed with 0 errors. The isolated HSQLDB regression test passed 1/1 with 18 assertions when normal startup seeded its demo fixtures. A `--skip-app-startup` attempt failed because the test retrieves those fixtures; it did not indicate a code failure, and the runner restored the project after both runs. The batch was committed as `ba00f80`.

## 2026-12-29 T10 Detail Report handoff
- User approved focusing only on the Detail Report data section, including separate Lagging/Leading tables, five non-persisted category visibility toggles, selected-period distinct category counts, and focused tests.
- Added five default-false Boolean attributes to `DashboardSelection` and five matching transient visibility fields to `DashboardDetailRow`. `mdlsource/statistics-t10-detail-columns.mdl` passed `mxcli check`, executed successfully, then reported all ten attributes already present on its second execution.
- No final lint/report/build/test gates have been run after these attribute additions. No Detail Report microflows or page widgets have been applied. An unvalidated draft flow was removed before handoff.
- At handoff, the branch is `feature/T10-dashboard`. Before the field change, `mxcli diff-local` showed uncommitted Statistics association/entity layout metadata. After the attribute edit, it reports only the ten new transient fields; this may mean the prior metadata was normalized during the domain-model write. Do not assume it is preserved: inspect the MPR/unit history or available backups before further model writes. No restoration was attempted.
- Recheck `git status` and lock files before continuing.
- Next: validate the added non-persistent attributes with the final gates, then implement the category-count datasource, separate Lagging/Leading row sources, and the `Home_Statistics` Detail Report section in small Statistics-only batches; add focused tests and update this log. Keep Studio Pro closed or do not save in it.

T10 still needs category counts, separate Lagging/Leading sources and tables, and five unchecked non-persistent category toggles. Charts remain phase 2. Continue from the existing approved decisions in 07-decisions.md; the T10 task is still marked in progress in 06-tasks.md. Finish with a short Studio Pro verification checklist.

## 2026-12-28 T10 dashboard detail data source
- Added `DS_Dashboard_DetailRows` for submitted reports in the selected project, period and sites, including hours/headcount, category indicator values and weighted period/PTD rates. Indicator values are retrieved in one project/date-scoped query rather than one query per report.
- Added a regression test with a selected submitted report; it verifies period and PTD hours, headcount and a leading-indicator value. All 29 tests passed when the MDL 1 and MDL 0 test files were run as separate suites; a single `tests/` invocation is rejected because the repository mixes MDL versions.
- The flow passed syntax/reference checks, and `mxcli diff` reported 0 new, modified or removed documents after the script was applied and the flow was laid out. `mxcli docker check` reported 0 errors.
- Lint reports 0 errors, 416 warnings and 999 info; the new flow's two loop-placement warnings were cleared by laying out only this flow with `true-right-false-down`. The project quality report remains 9/100 and flags this 109-activity, complexity-94 data source for possible decomposition. No page was wired in this batch; Studio Pro/browser verification is pending.

## 2026-12-28 T10 dashboard selection refresh
- Added change actions to the month and range inputs and client refreshes for period and site selection. Project changes already invoke the period handler.
- Both MDL scripts passed reference checks, and their second execution left the model unchanged. `mxcli docker check` reported 0 errors.
- An isolated HSQLDB test passed with 10 assertions for month/range summary selection and exclusion of draft reports; host startup was skipped. It does not test client-side refresh.
- Lint reported 0 errors, 414 warnings and 998 info. The quality report scored 9/100 with 0 consistency errors, 88 warnings and 4 deprecations; DESIGN002 could not run.
- Browser/Studio Pro interaction verification is still required to confirm that changing each selection reloads the summary rows.

## 2026-12-28 T10 dashboard summary edge cases
- PTD/single-month headcount completeness now follows the final month only; range completeness still requires every month to have submitted headcount for the selected sites. Man-hours remain empty when no submitted reports exist.
- Added four focused summary tests covering range averaging, a missing range month, latest-month PTD headcount, and an empty report set. All 4 passed on an isolated project copy with HSQLDB and demo data enabled (10 assertions).
- The summary script passed syntax/reference checks; its second execution reported both documents unchanged. The check correctly noted that the new decision inside the helper's loop required a full microflow rebuild.
- `mxcli lint`: 0 errors, 413 warnings and 996 info. `mxcli report`: 0 consistency errors, 88 consistency warnings, 4 deprecations and an overall score of 9/100; DESIGN002 could not run with this mxcli build.
- `mxcli docker check`: 0 errors. Studio Pro/browser verification remains outstanding.

## 2026-12-28 T9 completion
- User confirmed Studio Pro verification and elected to finish T9 without report deletion, deferring submit-warning gaps for blank hazards and narratives and deselected contractor rows.
- Final Mendix consistency check: 0 errors; lint: 0 errors and 369 warnings; quality score: 9/100. The full test suite could not be listed as one run because its test files mix MDL versions; earlier isolated reopening/editability tests passed 5/5.

## 2026-12-28 T9 report reopening
- Added Edit to Forms 1-3 and fixed the existing Form 4 action to reopen submitted reports on active projects, refreshing the report after the status change. Inactive projects and mismatched project/site associations remain view-only.
- Four reopening tests and the existing editability test passed on an isolated HSQLDB copy with host startup skipped. Model checks reported 0 errors; project lint reported 369 warnings.
- The three page insertion scripts are one-time patches: re-executing the workforce patch fails with a duplicate widget name rather than leaving the page unchanged. Do not re-run them on pages that already have the button.
- Subsequent user confirmation: Studio Pro verification is done; deletion remains skipped.

## 2026-12-27 T7 leading form
- Added the Form 3 leading-indicator grid, leading-category visibility controls, save validation, add-indicator action and lagging-to-leading navigation.
- Leading values require non-negative values and whole numbers unless the indicator allows decimals. Category selections and entered values are saved together only for editable reports.
- The script passed syntax/reference validation and was executed twice; the second execution left all documents unchanged. Mendix model check reports 0 errors.
- Final lint: 0 errors and 298 warnings. The quality report builds with 0 consistency errors and scores 9/100, with legacy project findings contributing most warnings.
- The existing test suite could not run as one suite because its MDL test files mix mdl 0 and mdl 1. Run or upgrade the test files into a single MDL version before using them as a regression gate.
- Studio Pro/browser verification remains required for Form 3 rendering, category visibility, save/reopen behavior and Lagging Next navigation.

## 2026-12-27 T6 Form2 controls
- Added rate recalculation bindings, per-rate awaiting-input text, category visibility controls and view-only guards. Draft inputs and visibility choices are passed to calculation without committing them; Save persists them together.
- The isolated HSQLDB suite passed 19/19 tests (93 assertions), with host startup skipped and Statistics demo seeding. Microflow tests do not verify client-side events, rendering or interaction.
- MDL checks passed; the second script execution was unchanged; model-unit hashes match. Mendix check: 0 errors. Lint: 0 errors, 292 warnings; quality score: 9/100.
- A standalone app was not started. Studio Pro/browser verification of live updates, category controls, save/reopen and submitted/inactive view-only behavior remains required; PostgreSQL verification remains outstanding.

## 2026-12-27 T6 rate calculation
- Rates remain empty when their required incident inputs or hours are missing, or when total hours are zero. Explicit zero incident values produce zero rates; selected contractors with missing workforce entries or hours prevent contractor rates.
- The focused HSQLDB tests passed 2/2 (20 assertions); the isolated regression suite passed 17/17 (77 assertions). Host startup was skipped and Statistics demo seeding was used for each test.
- Script/reference check and second execution passed; model-unit hashes match. Mendix model check reported 0 errors; project lint reported 0 errors and 293 warnings; the quality report scored 9/100 with 0 consistency errors.
- The rate table's awaiting-input presentation, live updates and category visibility controls remain unverified and unfinished. A standalone app was not started.

## 2026-12-25 T6 recovery and HSQLDB verification
- The previous T6 cleanup mistakenly deleted nine untracked model-unit files, leaving the committed model unbuildable. With user approval, reconstructed T6 from the parent model and committed script; T6 documents have new internal IDs.
- Compared all 1,343 existing model units with the reconstruction: none changed. The restored model has 1,352 matching units, no missing units and no hash mismatches; `mxcli docker check` reports 0 errors.
- The reconstructed model passed the existing HSQLDB suite in an isolated copy: 15 tests, 57 assertions. Host startup was skipped and each copied test used Statistics-only demo seeding. These tests do not cover T6 rates or the Form2 UI.
- T6 is not complete: missing inputs currently become zero, rate updates are not live, and category visibility controls are absent. The earlier T6 completion and live-rate claims below are incorrect.

## 2026-12-25 T6 lagging form and rates
- Added the lagging-value data source, live TRIR/LTIFR recalculation for SE, contractor total and visible categories, lagging save validation, custom-indicator creation and the Form2/Add Indicator pages in `Statistics`.
- Corrected the initial implementation by attaching `RateRow` objects through the owner side of `IndicatorForm_RateRow`; the prior form-side association use caused CE0854 consistency errors.
- The T6 script passed syntax/reference validation and was executed twice; the second execution left all 8 documents unchanged.
- `mxcli report`: 0 Mendix consistency errors (Mendix check 0 errors; project quality score 8/100 due to existing project-wide findings). `mxcli docker check`: 0 app errors. Final lint: 0 errors and 295 warnings.
- `mxcli test tests/ --local` could not start the local runtime because `initdb` is missing from PATH and the environment PostgreSQL service manager does not initialize a cluster. No test result is claimed.
- Studio Pro verification remains required for Form2 rendering and live values/rates.

## 2026-12-24 host integration: project extension
- Added `Statistics.ProjectExt` with required non-localized StartDate and Status, linked to `Core.Project_Profile` by `ProjectExt_CoreProject`. The scratch preview showed no Core or Training changes.
- The association blocks deletion only for Core projects that have an extension. The user requires that no project ever be deleted; host-wide enforcement remains outstanding because Core cannot be modified here.
- The reference is many-to-one: one-extension-per-project and missing-extension handling are not yet enforced. Reporting still uses placeholders.
- `mxcli check` passed and the second `exec` was unchanged. Model check reported 0 errors; lint reported 0 errors and 304 warnings; quality score was 10/100. One existing selection-count test passed on an isolated HSQLDB copy with startup disabled (6 assertions); it does not test the extension.
- The local app was not started against the shared database. The batch is uncommitted because unrelated pre-existing Training changes are present in the worktree.

## 2026-12-24 host integration: site details
- The user selected `Training.SiteProfile` as the site source, `Core.Project_Profile.Project_Order_No` as the SAP project identifier, and a Statistics-owned EHSMIP name per site. Project status, not site status, controls editability.
- Added `Statistics.SiteDetails.EHSMIPName` and `SiteDetails_SiteProfile`, without modifying Training. Reports still use the old placeholders; site details are not yet used by reporting. One-details-record-per-site and blocking reports without an EHSMIP must be enforced before integration.
- Report IDs will use the full site name, remain fixed after creation, and reject blank or duplicate site names within a project. The existing ID length and save logic still need updating.
- The uncommitted Training model contains `SiteProfile_Account` to `Administration.Account`, a diagram position change, and access-rule entries granting no access to the new association. These pre-existing changes were preserved.
- `mxcli check` passed and the second `exec` made no changes; `docker check` reported 0 errors. Lint reported 0 errors and 300 warnings; the quality score was 10/100. One existing selection-count test passed on an isolated HSQLDB copy with startup disabled (6 assertions); it does not test the new entity.
- Two existing model-unit hash mismatches remain. The local app was not started against the shared database, and the changes were not committed because the model also contains unrelated uncommitted changes.

## 2026-12-22 T2 closing checks
- Attribute-level comparison of all 24 Statistics entities against docs/02-domain-model.md: no differences (defaults, required/unique rules, access).
- `mxcli docker check`: 0 errors. `lint` for Statistics: only naming warnings from the mandated `_toswap` names (MPR001), 18 persistent entities (MPR003),
  two domain-model diagram line warnings (MPR021) and SEC008 on ModuleConfig.DeletePassword / Person_toswap.Email (Admin-only / placeholder). The project-wide
  report score (11/100) comes from the legacy modules, not Statistics.
- Idempotence (verified on a temp copy, run twice): all scripts leave the same end state. `statistics-report.mdl` always prints "Modified entity MonthlyReport"
  because it drops the event handlers, and `statistics-report-events.mdl` re-adds them. Run report.mdl before report-events.mdl; no duplicates occur.
- `git push -u origin feature/T2-model-fixes` fails from the agent (no GitHub credentials, non-interactive). Push it manually.
- The .github/prompts files (start-task, pause-task) had been mangled by a markdown formatter (`\---`, `&#x20;`); repaired.

## 2026-12-22 T3 closing checks
- `mxcli check` passed for statistics-demo/seed/startup; `exec` twice on demo and seed: the second run reports "already in sync". statistics-startup.mdl is an ALTER INSERT and is not idempotent (run once).
- `mxcli docker check`: 0 errors. `lint -m Statistics`: no QUAL003/MPR008/MPR011 on the new microflows after splitting them (ASU_Statistics, SUB_Seed*, SUB_DEV_*). Remaining info only: CONV009 (SUB_DEV_MasterData 21, SUB_DEV_Report 17, SUB_SeedHazardTypes 18 activities), CUSTOM002 for the mandated ASU_ prefix, MPR019 (no index on lookup attributes; tables are tiny).
- A nested loop (loop inside while) made MPR011/MPR008 layout warnings; fixed by moving the inner loop into SUB_DEV_ReportMonth and running `mxcli layout flows Statistics.ASU_DEV_CreateDemoData`.
- Gotchas: `div` returns Decimal (CE0117 on Integer), variable names are flow-unique, ALTER MICROFLOW INSERT is not idempotent.
- NOT verified at runtime: the app was not started (`mxcli test` has no tests for this yet). Verify in Studio Pro with EnableDemoData = true.
- `git push -u origin feature/T3-seed-data` must be done manually (no credentials).

## 2026-12-22 T4 closing checks
- check (--references) passed for statistics-report-pages/open; exec twice: second run = unchanged. `docker check`: 0 errors. `test --list` parses 2 tests.
- NOT verified at runtime: `mxcli test tests/ --local` fails on this machine (no PostgreSQL `initdb`; no Docker), the project was restored cleanly. Verify in Studio Pro / run the tests where PostgreSQL is available.
- Lint: only CONV010 (RetrieveAction in an ACT_ microflow; the mandated ACT_MonthlyReport_OpenOrCreate), MDL-FLOW01 info, MPR019 index hints.
- XPath gotcha: `where [A][B][not(Assoc/Entity[...])]` needs the bracket form; `and not(...)` does not parse.
- `git push -u origin feature/T4-report-open-create` must be done manually (no credentials).

## 2026-12-23 T4 manual verification
- User verified creation and reopening without duplicates, plus 5 categories, 11 workforce rows, 51 indicators, 18 hazards, 4 narratives and 1 highlights row.
- The 10 previous selections matched the new report; each had exactly one workforce row with blank headcount and hours; one SE row was present.
- User verified invalid-month and pre-project-start errors, and reported zero F4 errors before test-tool removal.
- Automated microflow tests passed on an isolated HSQLDB copy: 2 tests, 11 assertions. Access restriction, other validation branches and EnsureRows remain unverified.

## 2026-12-23 T5 closing checks
- T5 script passed reference validation and was applied once, then remained unchanged on a second exec.
- `mxcli docker check`: 0 errors. Widget package resync cleared the one stale-widget consistency error found in the quality report.
- `lint`: 0 errors, 288 project-wide warnings, 895 info. `report`: builds after the widget resync; Mendix lint summary remains 288 warnings and overall score 10/100 because the legacy project contributes most findings.
- `mxcli test tests/ --local` could not start PostgreSQL: `initdb` is not in PATH and the Windows environment cannot initialize the local cluster.
- Local app start is not verified here: PostgreSQL at 127.0.0.1:5432 is not running. Verify T5 in Studio Pro after reopening the project.

## 2026-12-23 T5 HSQLDB verification
- `mxcli test tests/ -p SETSO-EHS.mpr --local --db-type hsqldb` passed 2/2 tests: 11 assertions total, 0 failures.
- The local app started successfully on HSQLDB at `http://127.0.0.1:9082/`; the root HTTP check returned 200 OK.
- Runtime startup completed, seeded Statistics master data, ran demo-data startup with demo mode enabled in this environment, and reported no T5 startup exception.

## 2026-12-23 T5 correction
- T5 is incomplete: Form 1 has no category selectors, its workforce list is not restricted to the current report, and there is no Statistics entry in the responsive navigation.
- The HSQLDB tests above cover T4 report creation and initialization, not the T5 workforce UI. An HTTP 200 response at the app root is not a Form 1 test.

## T5 repair in progress
- The Siemens list is now constrained to the current report. Sync preserves category visibility choices unless contractor availability changes.
- On an isolated project copy, all 3 microflow tests passed on HSQLDB (21 assertions); the new sync test covers selection, retained entries, visibility preservation and deselection/reselection. It does not test the UI.
- Both changes passed `mxcli check` and the Mendix model check, with 0 model errors. Project-wide lint reported 288 warnings; the quality score is 10/100.
- Form 1 still lacks category selectors, selected-contractor rows, complete save/read-only handling and a development entry page. Do not use it with real data or treat T5 as complete.
- Contractor creation now rejects a missing category and reports that are submitted or associated with an inactive project/site. An isolated HSQLDB regression test passed (4 assertions); this guard alone does not make the entire form read-only.
- Added the Statistics-only DEV_ReportEntry page without changing navigation. Its data source is gated by EnableDemoData; isolated HSQLDB tests passed with the constant both false and true. The page rendered without browser console errors on an isolated HSQLDB app; its controls have not yet been interaction-tested.
- The development page lists sites across projects because the intended context-based site filter produced CE0161 in Mendix 10.24.13. The existing open action rejects a site outside the selected project. Widget normalization was previewed on a copy and changed only the new page; the stored model then passed with 0 errors.
- The first isolated UI runtime was started with scheduled events enabled by default and was stopped shortly afterward. It was restarted with scheduled events disabled for the browser check; the available log does not establish whether application events ran during the first startup.
- Contractor synchronization now refuses submitted or inactive reports. Its isolated HSQLDB tests passed (2 tests, 12 assertions); save and page editability still need their own safeguards.
- Workforce save now stops when synchronization rejects a view-only report. The isolated HSQLDB sync/save suite passed (3 tests, 14 assertions). Saving edited entry values remains unverified.
- MonthlyReport.CanEdit is a calculated attribute (no database column), backed by SUB_Report_CanEdit. Isolated HSQLDB tests passed for draft, submitted, inactive and missing-site cases (5 assertions). Re-running the older statistics-report.mdl alone removes this later attribute; do not re-run that foundational script on its own.
- The five contractor selectors render category-specific options. A browser test exposed that the original Save action lost edited Siemens values after reopening; Form 1 now passes its client-edited entries to a guarded server save.
- An isolated browser prototype of the guarded save preserved Siemens headcount and decimal hours after reopening, rejected a negative value, and displayed a submitted report read-only. The exact stored page still needs the same end-to-end check.
- The focused HSQLDB workforce suite passed 7 tests and 25 assertions, including negative values, another report's entry and submitted-report guards. The stored model check reports 0 errors.
- Form 1 now has rows for selected contractors in all five categories. A row creates a blank persistent entry when needed, but does not save the selection or category visibility; saving the form synchronizes those. The manual sync button was removed to prevent premature category changes.
- On the isolated HSQLDB prototype, Civil rows appeared on selection and retained entered values after saving, deselection and reselection. The final five-category page has not been browser-tested; the user will validate it in Studio Pro.
- The final model check reported 0 errors; lint reported 0 errors and 292 warnings, and the quality score was 10/100. The isolated HSQLDB suite passed 14 tests and 51 assertions.
- T5 remains incomplete: the shared form shell, category selection counts, and full UI verification remain outstanding. Do not use the form for real data.

## T5 shared form header
- The Statistics form shell now displays the report status, four step labels and project/reporting details. The labels are not navigation controls; navigation is planned separately.
- The script passed reference checking and its second execution wrote nothing. The stored model check reported 0 errors; project-wide lint reported 0 errors and 292 warnings, and the quality score was 10/100 with DESIGN002 unavailable.
- The isolated HSQLDB suite passed 14 tests and 51 assertions. It does not verify rendering or interactions; the user will check the UI in Studio Pro.
- Category selection counts remain unimplemented. Mendix documents that calculated attributes cannot retrieve uncommitted associated objects, so they cannot be assumed to provide reliable live counts.
- The user approved a non-persistent UI-only count object. Its entity and access rules passed reference and Mendix model checks (0 errors); project-wide lint reported 292 warnings. It is not yet connected to the form.
- Initial count calculation passed an isolated HSQLDB test covering empty and multiple category selections (1 test, 6 assertions); the Mendix model check reported 0 errors. Live client updates and rendering are not yet implemented.

## 2026-12-27 T6 Form 2 navigation
- Form 1 has a Next button that saves editable workforce data before opening Form 2; view-only reports open without saving.
- Both scripts passed reference checks and were unchanged on their second execution. The Mendix model check reported 0 errors; project-wide lint reported 0 errors and 292 warnings, and the quality score was 9/100.
- The isolated HSQLDB suite passed 19 tests with 93 assertions. The user subsequently confirmed UI testing of Form 2.
- Existing local Form 2 layout and category-style changes were preserved and intentionally not reconciled into the T6 page script at the user's direction.

## 2026-12-24 T5 closing repair
- Connected the WorkforceSelectionCounts data view to Form 1 and added live selected-count labels for Civil, ETC, MEP, SPL and Security.
- Added OnChange synchronization to all five category reference-set selectors and refreshes the report context after contractor synchronization.
- `mxcli check --references` passed with 0 errors and 0 warnings; `mxcli exec` was idempotent on the second run.
- `mxcli docker check` passed with 0 model errors.
- The HSQLDB suite passed 15/15 tests with 57 assertions.
- The quality report still scores 10/100 because the legacy project contributes most findings; the Statistics lint report contains module-level warnings, while the model consistency check has 0 errors.
- Browser rendering and category-select interactions still require manual Studio Pro verification.

## 2026-12-25 T14 host integration cleanup verification
- Monthly reports now link directly to host `Core.Project_Profile` and `Training.SiteProfile`; the existing `Training.SiteProfile_Project_Profile` association supplies the site-to-project mapping. `ProjectExt` and `ProjectSiteContact` retain reporting-specific data in Statistics.
- Removed the duplicate Statistics project/site entities, the obsolete `_toswap` placeholders, `SiteDetails`, and their superseded associations.
- The changed MDL checks passed; `mxcli docker check` passed with 0 model errors. The HSQLDB suite passed 15/15 tests with `Statistics.EnableDemoData=true`.

## 2026-12-27 T8 Form4 highlights and submit
- Added Form 4 for project highlights, active hazard counts, highlight-image upload/caption, fixed and added incident narratives, and submit/edit/save actions.
- Added hazard-type and metric popup actions, a submit-warning page, and pre-submit warnings for blank report fields and hazard Total versus OBS mismatches.
- The T8 script passed syntax/reference validation, was executed twice, and left 22 documents unchanged on the second run.
- Lint exited with 0 errors. Quality report builds with 0 Mendix consistency errors and scores 9/100; legacy project findings contribute most of the result.
- `mxcli docker check` reports 0 model errors. The standalone MDL 1 lagging-rates regression passed 4/4 tests with 36 assertions.
- The full test suite could not start because existing test files mix MDL 0 and MDL 1. No T8-specific test file exists.
- The HSQLDB app booted and returned HTTP 200 at `http://127.0.0.1:8085/`, then was stopped. Browser interaction and Studio Pro verification remain required.
- Lint reported 0 errors and 278 warnings; the project quality score remains 10/100, largely due to existing project-wide findings. The local test build required selecting the installed JDK 21 and disabling HotSpot C2 after a compiler-daemon JVM crash.
- Follow-up implementation adds Form 3 save-before-Next navigation and a view-only guard for hazard initialization. The page insertion script is a one-time alteration, not idempotent.
- Form 4 now uses Rich Text editors and a File Uploader with a drop area, upload list, and image preview/caption/removal list. Rich-text image embedding is disabled and saving rejects embedded images.
- Image upload actions and a Java processor implement JPG/PNG content validation, a 5 MB limit, a 1,920 px maximum dimension, and failure cleanup. Save checks the 10-image limit and incomplete or invalid uploads; Save and Submit use the current client-edited highlights object.
- The project lint after the follow-up reported 0 errors, 367 warnings and 978 informational findings. The quality report scored 9/100, with 0 consistency errors, 79 consistency warnings and 4 deprecations; rule DESIGN002 could not run.
- Form 4 implementation is complete. Browser/Studio Pro interaction checks for uploads, save/reopen, submit, view-only behavior, and Form 3 navigation remain outstanding. Java compilation, upload processing/callbacks, and concurrent upload/submission behavior have not been verified.
- A prior test invocation removed the existing `setso_ehs_test` HSQLDB file database before recreating it, and a prior local app was started without disabling scheduled events. Future tests must use an isolated copy with scheduled events disabled.

## 2026-12-28 T10 dashboard progress
- Connected the dashboard project/site selectors to access-filtered option sources, added project/contact/status labels, and replaced report-only progress with per-site progress rows and form-opening actions.
- Added PTD period initialization from project start through the previous calendar month, with editable range controls for non-PTD ranges.
- In range mode, per-site report progress now follows the range's end month.
- Added the rate-threshold status helper and a focused regression test covering lower-/higher-is-better thresholds, all status bands, missing thresholds and missing values.
- The affected MDL scripts passed `mxcli check`; repeat execution reported unchanged documents. The focused KPI test passed 1/1 with 8 assertions in an isolated HSQLDB copy. `mxcli docker check` passed with 0 errors after `mxcli fix widgets` repaired stale Combo box definitions.
- The final project lint reported 0 errors, 404 warnings and 996 info findings; the quality report scored 9/100 with no Mendix consistency errors. DESIGN002 could not run because this mxcli build does not support its expected layout field.
- KPI cards and Detail Report aggregation remain pending; browser and Studio Pro interaction checks remain outstanding.

## 2026-12-29 T10 dashboard detail groundwork
- Added a Lagging/Leading discriminator and separate non-persistent helper entities for per-scope PTD values and distinct contractor-category counts. Persisted report entities were not changed.
- Kept the dashboard selection and detail row compact after lint identified entity-size findings in the initial direct-field shape; explicitly positioned the two associated detail entities without rearranging the rest of the Statistics domain model.
- The Detail Report data source and page are not wired to these helper entities yet; this groundwork does not display the tables.
- Both helper scripts passed syntax/reference checks and their second executions wrote no documents. The final lint reported 0 errors, 416 warnings and 999 info; the quality report scored 9/100 with 0 errors, 416 warnings and 998 info. `mxcli docker check` passed with 0 errors.
- The mixed-dialect tests passed in separate HSQLDB runs: 15 MDL 0 tests and 14 MDL 1 tests (29 total).

## 2026-12-29 T10 category summary scopes
- Extended the summary helper to calculate hours, completeness-aware headcount and lagging rates for each contractor category as well as the existing SE and contractor-total scopes.
- Added a regression test confirming a category summary excludes retained workforce entries for contractors not selected in that report.
- `mxcli check` passed; `mxcli diff` showed only the intended microflow change. First execution rebuilt the script-owned flow because its loop body gained decisions; the second execution wrote nothing. `mxcli docker check` passed with 0 errors.
- Lint remained at 0 errors, 416 warnings and 999 info; the quality report remained 9/100 with no consistency errors (416 warnings, 998 info).
- The directory-wide test command cannot mix MDL 0 and MDL 1 files; running the two dialect groups separately passed all 30 tests, including the new category test.
