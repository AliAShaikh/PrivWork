## Tasks (the agent updates the status; one task per session; one git branch per task)
-  T0 Session start: ask for the repo location; report missing modules (do not install) — [done 2026-12-21]
-  T1 Inspect the current model → diff vs 02-domain-model.md (incl. the module name Statistics, the _toswap placeholders) → wait for OK — [done 2026-12-21]
-  T2 Apply the model fixes (enums, attributes, associations, delete behaviour, access, ModuleConfig, KPIThreshold, OfficerProjectAccess,
      DashboardSelection with the multi-site reference set) — [done 2026-12-22]
      Batches A–I applied (enums, placeholders, master, report + children, helpers, access/roles, removal of old sample items, BCo/BDe_MonthlyReport).
      Attribute check vs 02-domain-model.md = no diffs; docker check 0 errors; user verified in Studio Pro.
      Note: run statistics-report.mdl before statistics-report-events.mdl (it drops the MonthlyReport event handlers).
-  T3 ASU seeding (05-seed-data.md) + the dev-only demo data microflow (multi-site sample data) — [done 2026-12-22]
      Scripts: mdlsource/statistics-demo.mdl, then statistics-seed.mdl, then statistics-startup.mdl (one-time ALTER of Core.Startup, NOT idempotent).
      Seed: 51 indicators, 18 hazard types, ModuleConfig. Demo data only runs when the constant Statistics.EnableDemoData is true.
-  T4 Report open/create (blank month selection, one site picked from the dashboard selection) + initialize (+ carry over contractors) — [done 2026-12-22]
      Scripts: mdlsource/statistics-report-pages.mdl (placeholder Form1_Workforce), then statistics-report-open.mdl (DS_ReportSelection,
      SUB_MonthlyReport_Initialize, SUB_Report_EnsureRows, ACT_MonthlyReport_OpenOrCreate). Studio Pro manual checks passed for creation,
      reopening, initialization counts, contractor carryover and date validation; both automated tests passed on an isolated HSQLDB copy.
- T5 Form shell snippet + Form1 + contractor sync/new (category dropdown) — [done 2026-12-24]
- T6 Form2 + rates — [done 2026-12-27]
      Script: mdlsource/statistics-t6-lagging.mdl. Rate calculations, live-update bindings, awaiting-input
      display and category visibility controls implemented; Form1 Next navigation opens Form2. User confirmed UI testing.
- T7 Form3 - [done 2026-12-27]
  Script: mdlsource/statistics-t7-leading.mdl. Form3 leading grid, category visibility, add-indicator action, save validation and lagging-to-leading navigation implemented.
-  T8 Form4 — [done 2026-12-27]
-  T9 Save/Next/Submit (warning list)/Edit (back to Draft)/Delete (password) — [done 2026-12-28]
      Delete skipped; submit-warning gaps deferred by user (see 07-decisions.md). Studio Pro verification confirmed by user.
-  T10 Dashboard: project + multi-site checkbox dropdown, KPIs + Detail Report (single/range/PTD; submitted only; aggregated over the
       selected sites), per-site progress, Highlights only for 1 site + single month
       — [done 2026-12-31]
       - Verified by the user in Studio Pro 2026-12-31. Branch `feature/T10-navigation-fixes`, not pushed.
       - 2026-12-31 follow-up after verification: LTI rename, compact cards, lagging table and Highlights. T10 closed by the user after this.
       - Later, as optimization: the Studio Pro console warns about request state size (108 objects, 96 of them month dropdown
         options). Proposed fix: keep the months in a small persistent list shared by all dropdowns.
       - Left out: report deletion (skipped), PDF export (T12), charts (phase 2); highlight images are a grid, not a carousel.
-  T11 Admin pages
-  T12 Export PDF (cards + Detail Report for the selected sites + Highlights for 1 site + single month)
-  T13 Charts — PHASE 2, BLOCKED until approved (see 07 OPEN)
-  T14 Host integration: replace project/site placeholders with host entities; retain Statistics reporting extensions and contacts — [done 2026-12-25]
-  T15 Usability round (branch `feature/qol-fixes`) — [done 2026-12-31, to be verified by the user in Studio Pro]
       A: category pills, Health & Safety heading, section choice for new leading indicators, compact leading table;
       B: progress status; C: metric picker remove + greyed highlight boxes; D: project status dropdown;
       E: image carousel; F: drag reordering of indicator rows. Decisions: 07, 2026-12-31 T15.
