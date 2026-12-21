---
applyTo: "**/*.mdl"
---
# When editing MDL files (module Statistics)

- Use ONLY the MDL syntax and mxcli commands documented in the root AGENTS.md / mxcli reference files. Don't guess syntax; if unsure, look it up there or ask.
- Only change elements inside the module `Statistics`.
- Check names against docs/02-domain-model.md before creating anything: exact entity/attribute/association names, types, defaults, delete behaviour.
- Placeholders end in `_toswap`; never use "-" in any name. Don't use OQL keywords (Group, Count, Value, Order) as attribute names.
- DateTime attributes for months/periods (PeriodStart, StartDate, EndDate, EffectiveFrom): Localize = No.
- Prefer modifying existing elements over delete-and-recreate (recreating can change IDs and drop data after deploy).
- One logical change per edit (one entity group / one microflow / one page). Run the mxcli validation from AGENTS.md after each edit and fix all errors before continuing.
- Every new entity needs access rules for EHSOfficer_toswap and Admin_toswap (see docs/02-domain-model.md "Access").
- Microflows: follow the step order in docs/04-microflows.md; commit lists after loops, not inside them.
