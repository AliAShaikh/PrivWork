## Microflows (build in order; test each)

1 ASU\_Statistics → SUB\_SeedIndicator / SUB\_SeedHazardType / SUB\_SeedModuleConfig (create-if-missing by Code/Name). Register after startup.
  ASU\_DEV\_CreateDemoData runs only if the constant Statistics.EnableDemoData = true (default false; NEVER true in production).
2 SUB\_CategoryToGroup(Category) → ENUM\_ReportingGroup.
3 DS\_DashboardSelection: new DashboardSelection (Home page). ACT\_Dashboard\_ProjectChanged: clear DashboardSelection\_Sites, then add ALL
  active (and accessible) sites of the project; set SelectedSiteCount; refresh. ACT\_Dashboard\_SitesChanged: set SelectedSiteCount; refresh.
  Combo box selectable-objects XPath: \[Statistics.Site\_Project = $currentObject/Statistics.DashboardSelection\_Project\] and IsActive.
3b DS\_ReportSelection(DashboardSelection): new ReportSelection with ReportMonth/ReportYear EMPTY (no month assumed); Project copied;
  Site copied ONLY if SelectedSiteCount = 1 (otherwise the user picks one site from the dashboard's selected sites).
4 ACT\_MonthlyReport\_OpenOrCreate(ReportSelection): validate (project active, exactly one site, month+year set, not before StartDate,
  access if restricted) → find by Site+Year+Month → if found, open it (read-only if Submitted) → else create (+snapshots, commit)
  → SUB\_MonthlyReport\_Initialize → open Form1.
5 SUB\_MonthlyReport\_Initialize: ReportHighlights; 5 ReportCategory; 1 SE WorkforceEntry; copy the contractor ref sets from the previous month's
  report (if any) + their WorkforceEntries (empty values); IndicatorValue per active def (EffectiveFrom\<=PeriodStart);
  HazardCount per active hazard; the 4 default IncidentNarratives (IsDefault=true). Commit lists after the loops.
6 SUB\_Report\_EnsureRows: on form open, add any missing IndicatorValue/HazardCount for defs added later.
7 ACT\_Workforce\_SyncContractors(MonthlyReport): union the 5 ref sets; create missing entries; do NOT delete entries of deselected
  contractors (they're just hidden/excluded); update ReportCategory.HasContractors (set Show\* only when HasContractors changes).
8 SUB\_Contractor\_New(Report) + ACT\_Contractor\_SaveNew: trim, Name + Category required, duplicate check, commit, add to that
  category's ref set, sync, close. (One "Add New Contractor" button with a category dropdown.)
9 ACT\_IndicatorForm\_Open(Report, Type) + SUB\_RecalculateRates: RateRow for SE, the Contractor total and each visible category;
  HW = sum of WorkforceEntry.ManHours for the selected contractors (SE row for SE).
  ACT\_Indicator\_AddNew(Type): Name + AllowDecimals, auto Code, EffectiveFrom = report PeriodStart, add IndicatorValue to this report.
  ACT\_HazardType\_AddNew, ACT\_Narrative\_AddMetric (block duplicate indicator).
10 ACT\_FormX\_Save (form status → Draft) / ACT\_FormX\_Next (Save + open next) / ACT\_Report\_Edit (report → Draft) /
   ACT\_Report\_Submit: VAL\_Report\_BeforeSubmit builds ONE warning (empty fields across all forms + hazard Total ≠ OBS value)
   → if there are warnings, show SubmitWarning with Confirm/Cancel → on confirm set Status=Submitted, SubmittedDate. Never block on blanks.
   Validate non-negative; lagging values must be whole numbers; decimals only where AllowDecimals.
11 ACT\_MonthlyReport\_Delete(DeleteConfirm): Admin only; compare the hash of the input with ModuleConfig.DeletePassword → delete (cascade).
12 Dashboard (later): aggregate SUBMITTED reports only, over the period AND over the selected sites (MonthlyReport\_Site IN
   DashboardSelection\_Sites), via OQL/data sets; SE vs Contractor vs Total; split by category.
   Multi-site: first SUM counts/hours/headcount across the selected sites PER MONTH, then apply the period rules:
   Headcount: single month = that month's site sum; range = average of the monthly site sums; PTD = the latest month's site sum.
   Hours/counts are summed. Rates are computed from the summed counts/hours (never average site rates).
   Safe Man Hours PTD = sum of ManHours (selected sites) in the months AFTER the last month in which ANY selected site had LTC\>0
   (no LTC → from project start). Total column = project start → selected month, selected sites.
   DS\_Dashboard\_Highlights: return the single report ONLY if SelectedSiteCount = 1 AND single-month mode; otherwise empty.
   DS\_Dashboard\_Progress: per selected site, the report for the selected month (or "No report").
13 Export (later): PDF via Document Generation = cards + Detail Report (visible chips) for the selected sites, with the site list in the header
   (+ Highlights/narratives/hazards/images only when exactly 1 site + single month). No charts.
