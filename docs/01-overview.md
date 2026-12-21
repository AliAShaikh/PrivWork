## Overview

EHS officers enter monthly data per Project+Site+Month+Year (one MonthlyReport, unique). The report has 4 forms.
Each form has its own status (NotStarted/Draft) for the progress list. The REPORT has a single status (Draft/Submitted).
- Workforce Data – headcount + man hours for SE (always exactly 1 row) and for each selected contractor. Contractors only roll their numbers up into their category.
- Lagging Indicators – a value per group (SE, Civil, ETC, MEP, SPL, Security), entered PER CATEGORY (never per contractor).
  "Contractor" in the forms means the contractor categories. Whole numbers. Live TRIR/LTIFR.
- Leading Indicators – the same grid. It has sections (Environment and Social) and some decimals (Hours of Internal EHS Training). No Unit column.
- Project Highlights – rich text, hazard-type counts (Total only), images, and Description/Corrective Actions per metric.
Home/Dashboard: select Project → Site(s) (multi-select checkbox dropdown, filtered by project; one, several or all sites) → PM/EHSMIP (read-only)
→ Project Status; then a reporting month OR a From→To range (+PTD toggle); KPI cards; a progress list of the 4 forms; Detail Report (+Export PDF). Charts are phase 2.

### Hierarchy and access
- Country is a level above Project, but only Pakistan exists for now. Do NOT add Country yet, but keep the model able to take it later.
- Project/Site/Person already exist in the host DB schema. Use the _toswap placeholders until then. One site belongs to one project.
- PM and EHSMIP are NAMES only (never app users).
- For now every officer sees all projects/sites. Build an optional restriction: ModuleConfig.RestrictAccessByProject (default false)
  + OfficerProjectAccess (officer ↔ project).
- Two officers may edit the same report. The last save wins.
- Inactive project → view-only (no new reports, no edits).

### Lifecycle
- Save = save the current form as a draft, however much is filled in (the user can close the app and resume later). Next = Save + go to the next form.
- Submit (Form 4 only) submits the WHOLE report. Without Submit, everything stays a draft.
- Any form can be opened at any time, in any order.
- On Submit: show ONE warning listing (a) the empty fields across all forms and (b) the mismatch if the Form 4 hazard Total ≠ the Form 3
  "Hazardous Situation/Safety Observation" (OBS) value. The user can confirm and submit anyway (warn, don't block).
- Edit (on a submitted report) reopens it for correction. The report goes back to Draft until Submit is pressed again. No cut-off date.
- Delete report: Admin only, after entering the deletion password (set by an admin in ModuleConfig, stored hashed). Cascades to all children.
- Months before Project.StartDate are blocked. EndDate is optional and not enforced.
- Audit: owner/createdDate/changedDate/changedBy are enough.

### Business rules
- Contractor categories are FIXED: Civil, ETC, MEP, SPL, Security. The contractor list is global, with one category per contractor.
- New contractor: added on Form 1 with ONE "Add New Contractor" button (name + category dropdown).
- Contractor selection is pre-filled from the previous month's report.
- Deselecting a contractor NEVER deletes data. It hides the row and excludes the contractor from the category roll-up.
- New indicators (name + allow-decimals only) and new hazard types apply to all projects from then on (EffectiveFrom).
- Retired indicators (IsActive=false) are hidden on new reports but still shown on old ones.
- Blank ≠ 0 (blank = not reported). Hiding a category column never deletes data.
- Dashboard views: SE / Contractor (sum of the categories) / Total, with an optional split by category.
- Multi-site dashboard: every dashboard figure (cards, Total PTD, Detail Report, Total column, export) aggregates ALL selected sites of the
  project. Counts and hours are summed across sites; rates are computed from those sums. Project Highlights are NOT aggregated
  (they're a single report's data; shown only when exactly 1 site + a single month are selected).
- TRIR = (F+LTC+RWC+MTC)×200000/HW ; LTIFR = LTC×200000/HW. HW = sum of the group's ManHours. Never store rates;
  compute them from the summed counts & hours over the period (and over the selected sites). HW=0 or missing inputs → "Awaiting inputs".
  Rates are shown for SE, the Contractor total and each visible category.
- KPI thresholds: an admin-configurable entity (KPIThreshold). Where none is set, cards show "Not configured".
- Images are only for highlights: max 10 per report, JPG/PNG, max 5 MB, resized to max 1920 px, optional caption.
- PM/EHSMIP names are snapshotted when the report is created.
