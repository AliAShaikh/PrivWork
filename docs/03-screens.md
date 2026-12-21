## Screens (from wireframe v7). Build one section per task.

### A. Home / Dashboard  (page Home\_Statistics, context object DashboardSelection)

Top bar: Project combo → **Sites combo (MULTI-SELECT checkbox dropdown)** → PM (ro) → EHSMIP (ro) → Project Status (ro) → \[Start monthly entry\].
No Country selector yet.
Sites combo: Data Widgets Combo box on DashboardSelection\_Sites (reference set), selection method = checkboxes, with "Select all".
- Options = the active sites of the selected project (respect the access restriction if it's on).
- On project change: clear the sites, then select ALL sites of the new project by default.
- At least 1 site must be selected; if 0, show "Select at least one site" and hide the figures.
- Caption shows "All sites (n)" when all are selected, the site name when 1, else "n sites".
- EHSMIP (ro): the name when 1 site is selected; "Multiple" when more than 1.
Left: Reporting month picker (single month) OR Reporting period From→To (range) + PTD toggle; year/month grid (project span).
- Single month → drives the cards, Detail Report AND Highlights/narratives.
- Range → drives the cards and Detail Report. The Highlights/narratives section is BLANKED (it's only for single months).
- PTD toggle → overrides From = project StartDate and To = the previous calendar month (e.g. Nov 2026 when today is Dec 2026).
EVERYTHING below except Project Highlights aggregates the selected sites:
At a Glance – "Subcontractors \| Siemens": Man Hours, Headcount, LTIFR, TRIR for the selected month/range (+KPI status, "Not configured").
Total PTD – "Subcontractors \| Siemens": the same KPIs, project start → selected month (or end of range), for the selected sites.
Project Cumulative PTD: Safe Man Hours PTD, Total Headcount, Total Project LTIFR, Total Project TRIR  (data scope OPEN – see 07).
KPI legend: On target / Review / Immediate attention / Not configured.
Monthly report progress: one block per selected site (site name, report status Draft/Submitted/"No report", 4 form rows with status badge + Open form).
  Collapse to a compact table (site × 4 form statuses) when more than 3 sites are selected.
Detail Report (+Export PDF, +Delete report for Admin with a password dialog — Delete only when exactly 1 site + single month):
header (Project name, Site(s) list or "All sites", PM, EHSMIP (or "Multiple"), Month/Period; AutoID only when 1 site + single month);
Lagging table cols: SE \| Subcontractors \| ↳Civil \| ↳Security… \| PTD(Total); rows: Hours Worked, Headcount, the lagging rows, TRIR, LTIFR.
Leading table: indicator \| the same cols (NO Unit column); grouped by Section (Environment and Social).
Values = the sum over the selected sites (headcount per the rules in 04). PTD(Total) column = cumulative from the project start to the selected month, selected sites.
Contractor column chips (Civil·2, Security·1, ETC·1, MEP·1, SPL·1) only toggle the columns. Their state is NOT saved.
  Chip counts = distinct contractors selected across the selected sites in the period.
The "Observations"/"People" labels left of some rows are a design glitch → ignore them.
"Reporting guidance & definitions ↗" opens ModuleConfig.GuidanceURL (SharePoint) in a new tab.
Project Highlights (rich text + image carousel), Incidents/Observations/Near-miss narratives, and the Description \| Corrective Actions table
are NOT aggregated. They're shown ONLY when EXACTLY 1 site AND a single month are selected. Otherwise show the section blank with the hint
"Select one site and a single month to view Project Highlights".
Charts: PHASE 2 – do not build them. Leave a placeholder area. When built, they also aggregate the selected sites. Planned: people-case donut
(F, LTC, RWC, MTC, FAC; F shown in a note; ENI/EQI excluded), observations donut by hazard type, SE vs contractor TRIR/LTIFR bars, safety counts by reporting group.

### Shared form shell (Forms 1–4)

Header: title, subtitle, status badge. Stepper 1-4 (Workforce, Lagging, Leading, Highlights).
"Project & reporting details": Auto ID (ro), Project ID (ro), PM (ro), EHSMIP (ro), Project, Site, Month, Year.
"Start monthly entry" opens the shell in a BLANK state (no month/year assumed). A report is always for ONE site:
- If exactly 1 site is selected on the dashboard → Project + Site are inherited (ro).
- If more than 1 site is selected → the user picks ONE site (single-select dropdown, limited to the dashboard's selected sites).
The user picks the Month + Year here: an existing report for that Site+month is loaded (a submitted one opens read-only with Edit);
otherwise one is created. Months before project start are blocked. Once a report is loaded, Site/Month/Year are locked.
Footer: "Save your progress before submitting" + Edit / Save / Next (Form 4: Edit / Save / Submit). → build as a snippet.

### B. Form1\_Workforce

Left grid: SE row (Headcount, Man Hours) then a header per category, "Contractor Civil · N selected" (— —), + one row per selected contractor.
Note: the category header is not an entry. Right panel: a multi-select per category (Civil, ETC, MEP, SPL, Security), pre-filled from the previous month.
ONE "Add New Contractor" button → popup: Name + Category dropdown.
Deselecting a contractor hides its row (no warning, no delete) and removes it from the roll-up.

### C. Form2\_Lagging

Grid: indicator \| SE \| Contractor categories (visible ones). Whole numbers only; blanks allowed.
Rows: F, LTC, LTD, BTA, RWC, MTC, FAC, ENI, EQI + "Add Lagging Indicator" (name + allow decimals).
Category visibility chips (n visible · n hidden): a chip is visible by default if the category has selected contractors, and disabled if it has none.
Calculated rates table: TRIR, LTIFR for SE, the Contractor total and each visible category; formula text; "Awaiting inputs".

### D. Form3\_Leading

Same as Form 2, including visibility; rows per docs/05-seed-data.md incl. Section "Environment and Social"; "Add Leading Indicator". No rate table. No Unit column.
"Hours of Internal EHS Training" is a normal row (decimals). "Contractor / Vendor Service provider" is an indicator with values.

### E. Form4\_Highlights

Rich-text Project Highlights; Hazard Types table (name \| No. of Cases, Total only) + "Add Hazard Type" (adds to the global list);
Add Highlight Images (drag&drop, JPG/PNG, max 10, max 5 MB, resized to max 1920 px, optional caption, list with size, remove);
Description \| Corrective Actions rich-text pairs for: Incidents (general), First Aid Case (FAC), Near Miss Incident (NM), Observations (fixed);
"Add Metric" (pick any indicator, no duplicates). Footer: Submit (see the warning rule in 01).

### F. Admin pages

Contractors, Indicator definitions, Hazard types, KPI thresholds, Module config (delete password, guidance URL, access flag, image limits),
Officer ↔ Project access.

### Known design glitches (ignore)

Form 3 header says "Lagging indicators"; Form 4 subtitle says "incident counts"; Form 3's separate "Hours of Internal EHS Training" block;
the "Observations"/"People" side labels in the Detail Report.
