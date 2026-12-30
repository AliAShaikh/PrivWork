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
       — [in progress]
       - Handover 2026-12-30. Branch `feature/T10-dashboard`, everything committed, not pushed.
       - Done: selection, summary cards, progress rows, Detail Report and its speed-up (confirmed in Studio Pro by the user).
       - Done 2026-12-30, batch 1: Project Highlights content (confirmed in Studio Pro by the user).
       - Done 2026-12-30, batches 2 and 3: KPI legend and compact progress table (confirmed by the user).
       - 2026-12-30, spec check done. Batch A applied (EHSMIP "Multiple", PTD headcount, no-site message, "Sep 2026", card labels); not yet checked in Studio Pro.
       - Batch B applied: month dropdowns, newest first, on the dashboard and in Start monthly entry; not yet checked in Studio Pro.
       - Batch C applied: formatted card figures, leading rows grouped by section, chart placeholder, Safe Man Hours on the Total PTD cards; not yet checked in Studio Pro.
       - Still open: Project Cumulative PTD scope.
       - Original list: 4) check against the spec, as below. Original batch 1 note: Project Highlights content on `Statistics.Home_Statistics`. Data view `dvHighlights` (source `DS_Dashboard_Highlights`,
         submitted report, 1 site + single month) shows only a hint. Add highlights text (`ReportHighlights`), images (`HighlightImage`),
         narratives and the Description / Corrective Actions table (`IncidentNarrative`); see docs/03-screens.md section A and `Form4_Highlights`.
         The section must be blank with the hint for several sites or a range. `dvDetailReportId` also uses `DS_Dashboard_Highlights`.
       - Then: 2) KPI legend, 3) compact progress table for more than 3 sites (2 and 3 can go together), 4) check against the spec
         (known: month/year are number boxes, spec asks a month picker), 5) more speed only if needed (`SUB_Dashboard_BuildSummary`).
       - Open: Project Cumulative PTD scope (07-decisions.md); whether the `EofException` console error still appears.
       - Out of scope here: report deletion (skipped), PDF export (T12), charts (phase 2).
-  T11 Admin pages
-  T12 Export PDF (cards + Detail Report for the selected sites + Highlights for 1 site + single month)
-  T13 Charts — PHASE 2, BLOCKED until approved (see 07 OPEN)
-  T14 Host integration: replace project/site placeholders with host entities; retain Statistics reporting extensions and contacts — [done 2026-12-25]
