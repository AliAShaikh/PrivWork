---
paths:
  - "mdlsource/**/*.mdl"
  - "tests/**/*.mdl"
---
# MDL scripts in this project

Follow `.github/instructions/mdl.instructions.md` (read it once per session) and these lessons from `FINDINGS.md`:

- Some scripts must not be re-run: `statistics-startup.mdl`, `statistics-t2-migration*.mdl` and the page or widget
  insertion patches (`ALTER ... INSERT`). Read a script's header comment before executing it.
- `statistics-report.mdl` drops the MonthlyReport event handlers and the later `CanEdit` attribute. Don't run it on its own.
- A script describes the model as it was when written. Later scripts or Studio Pro edits may have changed the same
  document, so run `./mxcli diff <script> -p SETSO-EHS.mpr` before re-executing an existing script.
- `div` returns Decimal, variable names are unique per flow, and `where [A][B][not(...)]` needs the bracket form.
- New scripts and tests start with `mdl 1;`.
