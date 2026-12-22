# Findings

## 2026-12-22 T2 closing checks
- Attribute-level comparison of all 24 Statistics entities against docs/02-domain-model.md: no differences (defaults, required/unique rules, access).
- `mxcli docker check`: 0 errors. `lint` for Statistics: only naming warnings from the mandated `_toswap` names (MPR001), 18 persistent entities (MPR003),
  two domain-model diagram line warnings (MPR021) and SEC008 on ModuleConfig.DeletePassword / Person_toswap.Email (Admin-only / placeholder). The project-wide
  report score (11/100) comes from the legacy modules, not Statistics.
- Idempotence (verified on a temp copy, run twice): all scripts leave the same end state. `statistics-report.mdl` always prints "Modified entity MonthlyReport"
  because it drops the event handlers, and `statistics-report-events.mdl` re-adds them. Run report.mdl before report-events.mdl; no duplicates occur.
- `git push -u origin feature/T2-model-fixes` fails from the agent (no GitHub credentials, non-interactive). Push it manually.
- The .github/prompts files (start-task, pause-task) had been mangled by a markdown formatter (`\---`, `&#x20;`); repaired.
