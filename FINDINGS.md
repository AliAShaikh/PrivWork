# Findings

Entries dated before 2026-12-28 are in [FINDINGS-archive.md](FINDINGS-archive.md).

## 2026-12-31 T15: Add popups with remove and restore

- A popup does not reload the page under it: every save needs `change $Report () refresh` before `close page`.
- Deleting an app copy while its `mxcli run --detach` is live removes its state file; stop it first, or kill the mxcli, mxbuild and java processes on those ports.
- `statistics-t15-h*.mdl` are one-time patches.
- Browser check on a copy (test login with the Administrator role): add, remove, restore for all three. Not checked: an officer login.
- Gates: docker check 0 errors; lint 0 errors, 506 warnings (+22), 1054 info; report 6/100; tests 52/52.

## 2026-12-31 T15: metric popup and dashboard grouping

- A gallery text filter needs `attrChoice: 'linked'` with `attributes: [...]`; `Attribute:` is accepted and silently dropped.
- Blank `Section` is `''`, not empty, in a microflow filter. The dashboard now tests for both.
- The dashboard already used the forms' sort order; only the headings differed.
- Browser check on a copy: order equal to both forms after drags, popup, search, add, remove. `statistics-t15-g.mdl` is a one-time patch.
- Gates: docker check 0 errors; lint 0 errors, 484 warnings, 1044 info; report 6/100; tests 51/51 (one expectation updated for the new heading).

## 2026-12-31 T15: usability round

- Drag sort is our own widget (`widgetsource/dragsort`, built package in `widgets/`). Rebuild: copy the folder outside the project, `npm install --legacy-peer-deps`, `npm run build`, copy the `.mpk` back. It depends on the classes `stat-grid-list`, `stat-drag-handle`, `stat-row-key`.
- Reordering renumbers the whole indicator type 10, 20, 30 (system wide). `DS_Lagging_Values` / `DS_Leading_Values` now sort by it; before, the order was that of the association.
- `mxcli fix widgets` rewrites widgets in every module; a combobox added to the dashboard needed it (CE0463), so the status field is a built-in drop-down.
- `mxcli layout --module` moved all 33 entities; positions were set back from the last commit with `alter entity ... set position`.
- The Carousel widget's arrows show as the words "prev"/"next" (icon font not loaded); fixed in `main.scss`.
- A check box cannot be stretched over its pill without naming `.mx-checkbox input` and using `!important` (Atlas rules win).
- The `statistics-t15-*.mdl` scripts are one-time patches.
- Browser checks on a copy, with a test login set only in that copy: pills, status drop-down, grey boxes, metric add/remove, carousel and full-size view, mouse drag on Forms 2 and 3. Not checked: narrow screens, touch dragging, the dashboard Detail Report order after a drag, an officer-only login.
- Gates: docker check 0 errors; lint 0 errors, 483 warnings (+25), 1043 info; report 6/100 (was 7), no consistency errors; tests 51/51. Most new warnings are naming and documentation conventions.

## 2026-12-31 T10: request state size warning (not fixed, deferred)

- Selecting dashboard data logs "Request state size of 108 objects exceeds the threshold of 100": 96 are `DashboardMonth` (one per month from project start, per selection, made by `SUB_MonthOptions`). The rest are small.
- Proposed: make the month list persistent and shared, and drop the two `DashboardMonth_*` links to the selections.

## 2026-12-31 T10: batch E, LTI rename and compact dashboard

- The seed only creates missing indicators, so `SUB_SeedLaggingIndicators` now also renames an existing `LTC` row to `LTI`. The `Indicators` module still says LTC (not ours).
- Rich Text 'height' only takes a min/max with `percentageOfWidth`, so the scroll limits are CSS on `.tiptap` (the editor is TipTap, not Quill).
- `mxcli layout flows` skipped `SUB_Dashboard_BuildSummary` (does not round-trip); `alter microflow … replace body of loop` worked.
- `statistics-t10-dashboard-batch-e*.mdl` are one-time patches; the batch D page patch and `statistics-t6-lagging.mdl` predate them.
- Browser check on a copy, with long demo text and forced statuses. Not checked: highlight images, narrow screens.
- Gates: docker check 0 errors; lint 0 errors, 458 warnings, 1034 info; report 7/100, no consistency errors; tests 47/47.

## 2026-12-31 T10: batch D, KPI cards and Project Cumulative PTD

- Fixed: LTIFR left out the LTC of a report whose F, RWC or MTC was blank, so the rate was too low.
- `SUB_Dashboard_ReportsSinceFatality` is now `SUB_Dashboard_ReportsSinceLTI` (LTC or F). `statistics-t10-dashboard-batch-c.mdl` predates it: don't re-run it.
- `mdl 1` refused a change inside the loop of `SUB_Dashboard_BuildSummary`; `mxcli layout flows`, then DESCRIBE again (old `@anchor` lines are refused), allowed the rebuild.
- `statistics-t10-dashboard-batch-d-page.mdl` is a one-time patch.
- Browser check on a copy: cards and badge colours render (statuses forced in the copy, as no thresholds are configured); cards about 1 s when warm. Not checked: narrow screens, range and PTD modes.
- Gates: docker check 0 errors; lint 0 errors, 458 warnings, 1034 info; report 7/100, no consistency errors; tests 46/46.

## 2026-12-31 T10 fixes: compact categories and rates, right-aligned names, E&S heading

- Form 3 has two lists fed by `DS_Leading_SectionValues` so the heading shows once; the data's section stays 'Environment and Social', only the heading says 'Environmental & Social'.
- Lagging names show the code via a data view on the definition; `CUSTOM-` codes are hidden.
- `statistics-t10-compact-sections.mdl` is a one-time patch.
- Browser check on a copy: 29 + 13 leading rows, no Load more; SE rates show 8.00 / 2.00 with F, LTC, RWC, MTC = 1 and 100,000 hours. Not checked: hiding a category, adding an indicator, narrow screens.
- Gates: docker check 0 errors; lint 0 errors, 458 warnings, 1031 info; report 7/100, no consistency errors; tests 43/43.

## 2026-12-30 T10 fixes: compact indicator tables on Forms 2 and 3

- Labels replaced by a sticky heading row; styles `stat-grid-*` in `themesource/statistics/web/main.scss`. `statistics-t10-indicator-grid.mdl` is a one-time patch.
- A visibility expression over an association gives CE0117. An empty dynamic text renders `&nbsp;`, so CSS `:empty` does not match it.
- `mxcli run restart` in a copy failed here; stop and start instead, or a screenshot shows the old build.
- Browser check on a copy: headings stay under the top bar while scrolling on both forms, columns align, no console errors. Not checked: hidden categories, narrow screens, a leading row with a section name.
- Gates: docker check 0 errors; lint 0 errors, 458 warnings, 1030 info; report 7/100, no consistency errors; tests 43/43.

## 2026-12-30 T10 fixes: remembered selections, progress bar, Dashboard button

- User's Studio Pro edit had put `btnDashboard` in `SNIPP_FormShell` calling the Form 1 save, so Forms 2-4 could lose entries. Each form now has its own at the top. The user also removed the landing page card; left removed.
- `mxcli test` cannot test anything using `$currentSession`: a restore test got an empty selection, while the same flow works in the running app.
- Browser check on a copy (Python Playwright; `mxcli playwright check` fails here, no Node module): selections restored after Dashboard and after reload; one Dashboard button on each form; progress bar renders on Form 2; no console errors.
- The widget root has no `mx-name-` class; look for it by text. Form 2 labels like MEP and Security are cut off in the grid (seen, not changed).
- `statistics-t10-dashboard-memory-pages.mdl` is a one-time patch.
- Gates: docker check 0 errors; lint 0 errors, 458 warnings (+14, mostly CONV010 on `ACT_DashboardMemory_Save` and SEC001 on `DashboardMemory`), 1030 info; report 7/100 (was 8), no consistency errors; tests 43/43.

## 2026-12-30 T10 fixes: form navigation and landing page card (not yet checked in the browser)

- Causes: Form 2 `btnNextLeading` was only visible while editable; Forms 2 and 3 used `WalkNTalk.PrintLayout`, so they had no menu.
- Added `NAV_*_Dashboard` and `NAV_*_Back` nanoflows (save first if editable) and a card on `Core.Home_Web` (approved exception). The Core card is not part of a Statistics module export.
- `statistics-t10-navigation-pages.mdl` is a one-time patch. `statistics-t7-leading.mdl` and `statistics-t6-lagging.mdl` predate it: re-running them would undo parts of it.
- Only the Administrator user role has a Statistics module role, so other users cannot use the card.
- Gates: docker check 0 errors; lint 0 errors, 444 warnings, 1022 info; report 8/100, no consistency errors; tests 43/43.

## 2026-12-30 T10: batch C (not yet checked in the browser)

- Card figures are pre-formatted in `DS_Dashboard_Summaries`. Safe man hours = hours after the last month with a fatality (`SUB_Dashboard_ReportsSinceFatality`).
- Leading rows: general rows first, then one heading per section.
- `mdl 1` refused the splice (no free room); `mxcli layout flows Statistics.DS_Dashboard_Summaries` then allowed the rebuild.
- `statistics-t10-dashboard-batch-c-page.mdl` is a one-time patch.
- Gates: docker check 0 errors; lint 0 errors, 444 warnings, 1015 info; report 8/100, no consistency errors; tests 43/43.

## 2026-12-30 T10: newest-first month list, dropdown in Start monthly entry (not yet checked in the browser)

- `SUB_MonthOptions` builds the list for both dropdowns. `statistics-t10-month-dropdown-entry-page.mdl` is a one-time patch.
- The new combo box again gave CE0463 until `mxcli fix widgets`.
- `check-all.sh` once failed with OutOfMemoryException / "paging file is too small" (tests and `mx check`). Nothing was left in the project; rerunning with the two test groups one after the other passed.
- Gates: docker check 0 errors; lint 0 errors, 442 warnings, 1013 info; report 8/100, no consistency errors; tests 41/41.

## 2026-12-30 T10: month dropdowns replace the date pickers (not yet checked in the browser)

- Options are non-persistent `DashboardMonth` objects, reused per selection so a picked month stays listed.
- New combo boxes added by `ALTER PAGE` gave CE0463. `mxcli widget sync` found nothing; `mxcli fix widgets` fixed it and changed only the page (tried on a scratch copy first).
- `statistics-t10-month-dropdown-page.mdl` is a one-time patch; the batch-b scripts are superseded.
- Gates: docker check 0 errors; lint 0 errors, 439 warnings, 1013 info; report 8/100, no consistency errors; tests 40/40.

## 2026-12-30 T10: batch B month pickers (not yet checked in the browser)

- `DashboardSelection` has `ReportPeriod`/`FromPeriod`/`ToPeriod`; `ACT_Dashboard_MonthPicked` converts them to the month and year numbers the logic uses.
- `statistics-t10-dashboard-batch-b-page.mdl` is a one-time patch.
- "Start monthly entry" still has month and year number boxes.
- Gates: docker check 0 errors; lint 0 errors, 423 warnings, 1014 info; report 8/100, no consistency errors; tests 40/40.

## 2026-12-30 T10: spec check, batch A (not yet checked in the browser)

- Fixed: EHSMIP with all sites selected showed "Select a site"; Project-to-date averaged headcount instead of taking the latest month.
- Don't re-run `statistics-t10-dashboard-helpers.mdl` to add a field: it would also rewrite other dashboard entities. Use `alter entity`.
- `statistics-t10-dashboard-batch-a-page.mdl` is a one-time patch.
- In an `mdl 1` test a new string variable needs `declare`; one such line stops the whole dialect group.
- Gates: docker check 0 errors; lint 0 errors, 421 warnings, 1013 info; report 8/100, no consistency errors; tests 38/38.

## 2026-12-30 T10: KPI legend and compact progress table (user reports it works)

- Legend is static Atlas labels. With more than 3 sites selected, `ctProgressCompact` replaces `lvProgress`: status text only, no Open form buttons.
- `statistics-t10-dashboard-legend-compact.mdl` is a one-time patch.
- Demo data has at most 3 sites per project, so the compact table cannot be seen with it.
- Highlights batch: the user confirmed it works in Studio Pro.
- Gates: docker check 0 errors; lint 0 errors, 420 warnings, 1013 info; report 8/100, no consistency errors; tests 36/36.

## 2026-12-30 T10: Project Highlights on the dashboard (not yet checked in the browser)

- Added `DS_Dashboard_HighlightsView` (non-persistent `DashboardHighlights`) and the read-only section: text, image grid, narratives.
- The old hint sat inside the report's data view, so by design it could only show when there was a report. It is now outside it.
- A list view has no column properties (MDL-WIDGET52); the image grid is a Gallery. `statistics-t10-dashboard-highlights-page.mdl` is a one-time patch.
- Gates: docker check 0 errors; lint 0 errors, 420 warnings, 1012 info; report 8/100, no consistency errors; tests 36/36.
- Not verified: how rich text, images and the hint render.

## 2026-12-30 - Dashboard Detail Report was very slow (fixed in part)

- User confirmed in Studio Pro: works as described, column checkboxes included.
- User saw 2.2 min to load, 1.8 min per column checkbox. Reproduced with generated data (3 sites x 12 months, all indicators): one calculation about 67 s, run twice per change.
- Causes: each indicator re-read every indicator value and retrieved its report and 5 contractor lists per value; both tables called the calculation; checkboxes recalculated.
- Fix: values are filtered in memory, `DS_Dashboard_Detail` calculates once for both tables, checkboxes only change visibility (`$dvDashboard/ShowX`). One calculation is now about 6 s.
- Do not filter per indicator with a database retrieve: on HSQLDB it ran over 10 minutes.
- Rest of the time: `SUB_Dashboard_BuildSummary` runs 14 times and re-reads each report every time. Next step if it is still too slow.
- An `mdl 1` script cannot change a decision inside a loop; the whole flow was rebuilt from a header-less copy of the statement.
- Dropping an attribute leaves `CE0066` until the entity is granted again; a new association needs the grant after it.
- A test run stopped by a timeout can leave `mxbuild.exe` holding port 7545.

## 2026-12-30 - Dashboard EofException reported in Studio Pro (open)

- After choosing project, sites, month and year: `EofException` / "connection was aborted by the software in your host machine", then `Can not write a field name`. The second follows from the first.
- Cause not found, not reproduced. Organisation policy disallows Edge remote debugging, so the agent cannot drive the app in a browser here; do not work around it.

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

## 2026-12-28 T10 dashboard progress
- Connected the dashboard project/site selectors to access-filtered option sources, added project/contact/status labels, and replaced report-only progress with per-site progress rows and form-opening actions.
- Added PTD period initialization from project start through the previous calendar month, with editable range controls for non-PTD ranges.
- In range mode, per-site report progress now follows the range's end month.
- Added the rate-threshold status helper and a focused regression test covering lower-/higher-is-better thresholds, all status bands, missing thresholds and missing values.
- The affected MDL scripts passed `mxcli check`; repeat execution reported unchanged documents. The focused KPI test passed 1/1 with 8 assertions in an isolated HSQLDB copy. `mxcli docker check` passed with 0 errors after `mxcli fix widgets` repaired stale Combo box definitions.
- The final project lint reported 0 errors, 404 warnings and 996 info findings; the quality report scored 9/100 with no Mendix consistency errors. DESIGN002 could not run because this mxcli build does not support its expected layout field.
- KPI cards and Detail Report aggregation remain pending; browser and Studio Pro interaction checks remain outstanding.
