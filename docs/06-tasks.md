## Tasks (the agent updates the status; one task per session; one git branch per task)
-  T0 Session start: ask for the repo location; report missing modules (do not install) — [done 2026-12-21]
-  T1 Inspect the current model → diff vs 02-domain-model.md (incl. the module name Statistics, the _toswap placeholders) → wait for OK — [done 2026-12-21]
-  T2 Apply the model fixes (enums, attributes, associations, delete behaviour, access, ModuleConfig, KPIThreshold, OfficerProjectAccess,
      DashboardSelection with the multi-site reference set) — [in progress, waiting for the user's Studio Pro check]
      - Done: batches A–I (enums, placeholders, master, report + children, helpers, access/roles, removal of old sample items, BCo/BDe_MonthlyReport).
        Attribute-level check vs 02-domain-model.md = no diffs; docker check 0 errors; one-time migration scripts (t2-migration-*) already applied.
      - Next: user opens the project in Studio Pro (F4 errors); if clean, mark T2 done and merge/continue with T3.
      - Open: branch push needs the user's GitHub credentials (non-interactive push failed); statistics-report.mdl removes the MonthlyReport
        event handlers, so always run it before statistics-report-events.mdl.
-  T3 ASU seeding (05-seed-data.md) + the dev-only demo data microflow (multi-site sample data)
-  T4 Report open/create (blank month selection, one site picked from the dashboard selection) + initialize (+ carry over contractors)
-  T5 Form shell snippet + Form1 + contractor sync/new (category dropdown)
-  T6 Form2 + rates   -  T7 Form3   -  T8 Form4
-  T9 Save/Next/Submit (warning list)/Edit (back to Draft)/Delete (password)
-  T10 Dashboard: project + multi-site checkbox dropdown, KPIs + Detail Report (single/range/PTD; submitted only; aggregated over the
       selected sites), per-site progress, Highlights only for 1 site + single month
-  T11 Admin pages
-  T12 Export PDF (cards + Detail Report for the selected sites + Highlights for 1 site + single month)
-  T13 Charts — PHASE 2, BLOCKED until approved (see 07 OPEN)
