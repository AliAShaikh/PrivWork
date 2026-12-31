## Settled decisions (do not change without asking)
- Module name: Statistics. Host placeholders and roles end in _toswap (not "-toswap": hyphens are invalid in Mendix names).
- Production DB: PostgreSQL. No Statistics tables in production yet. After the first deploy: no renames/drops.
- Categories are a fixed enum; no "add category". Contractors are global, with one category each.
- Indicator values are entered PER CATEGORY. "Contractor" on the forms = the contractor categories. Contractors (Form 1) only roll
  headcount/hours up into their category.
- IndicatorValue = one row per indicator with 6 group columns (no pivot rows).
- Rates are computed, never stored. TRIR = (F+LTC+RWC+MTC)×200000/HW; LTIFR = LTC×200000/HW. Blank ≠ 0.
- No EHSMIP review; the EHS Officer submits. Images only (JPG/PNG, max 10, 5 MB, resized to 1920 px, optional caption).
- One Submit for the whole report (Form 4). Save = draft; Next = Save + next. Any form can be opened in any order.
- Submit WARNS (empty fields + hazard Total ≠ OBS) but doesn't block. Edit → report back to Draft until resubmitted. No cut-off date.
- Delete: Admin only + an admin-set deletion password (stored hashed).
- Two officers can edit the same report; the last save wins. All officers see all projects; optional project restriction flag (default off).
- Inactive project = view-only. Months before project start are blocked; EndDate is optional.
- AutoID = \<ProjectCode\>-\<SiteCode\>-\<YYYYMM\>. ProjectCode comes from the host schema. A report always belongs to ONE site.
- PM/EHSMIP are names only, one PM per project, one EHSMIP per site; names snapshotted on the report.
- Country is above Project but NOT built now (Pakistan only).
- "Start monthly entry" opens a blank state; the user picks the month/year (and one site, if several are selected on the dashboard); an existing report is loaded.
- Contractor selection is pre-filled from the previous month. Deselecting never deletes; it hides + excludes. ONE Add Contractor button with a category dropdown.
- New indicators: name + allow-decimals only; they apply from then on. Retired indicators remain on old reports. SortOrder not editable.
- No Unit column anywhere. Hazard counts = Total only; Add Hazard Type adds to the global list.
- 4 default narratives are fixed; Add Metric = any indicator, no duplicates; the "Incidents" narrative is general.
- Dashboard site scope: the Site dropdown is a MULTI-SELECT checkbox dropdown (one, several or all sites of the project; all selected by
  default after picking a project; at least 1 required). The WHOLE dashboard (cards, Total PTD, Detail Report, Total column, progress list,
  export, and charts later) aggregates the selected sites. Project Highlights/narratives are NOT aggregated: shown only for exactly
  1 site + single month.
- Multi-site maths: sum across sites per month first, then apply the period rules; rates from summed counts/hours (never averaged).
  Safe Man Hours PTD (multi-site) resets after the last month where ANY selected site had an LTC.
- Dashboard periods: single month drives the cards + Detail Report + Highlights; range drives the cards + Detail Report and blanks the Highlights.
  PTD toggle = project start → previous calendar month. Total/PTD figures = project start → selected month, SUBMITTED reports only.
  Headcount: single = month, range = average, PTD = latest month; hours summed. Safe Man Hours PTD = hours since the last LTC.
  Incidents = F, LTC, RWC, MTC, FAC (F noted; ENI/EQI excluded). Detail Report chips aren't saved.
- KPI thresholds: admin entity; "Not configured" if missing. Guidance link = SharePoint URL in ModuleConfig.
- Export: PDF = cards + Detail Report for the selected sites (+ Highlights section for 1 site + single month).
- Formats: 100,000 · "Sep 2026" · rates 2 decimals. English only.
- Audit: system members only. Demo data dev only.
- The Hazard Type dropdown in the old Form 4 header was a leftover (removed). The "Observations"/"People" row labels and the separate
  Form 3 training block are design glitches.

### OPEN (don't implement until resolved)
- Missing modules: the agent reports them only; installing needs approval.
- Charts (dashboard + PDF): phase 2 (will aggregate the selected sites). Planned: people-case donut, observations-by-hazard-type donut, SE vs contractor rate bars.
- Host role mapping and entity swap for the _toswap items.

### Assumptions log (the agent appends)
- 2026-12-21 T0: Repo = local git at the project root, main branch `main` (remote origin PrivWork.git exists, not pushed) — confirmed by user: yes
- 2026-12-21 T0: Missing modules: SE Theme, Rich Text widget, Excel Exporter (only Excel Importer present); not installed — confirmed by user: no
- 2026-12-21 T0: The earlier T2 attempt was reverted (statistics-session-revert.mdl); the model is back at the pre-T2 state, so T1 restarts from it (verified in the model) — confirmed by user: no
- 2026-12-21 T1: The 28-item T1 diff list (current model → 02-domain-model.md) was approved as the T2 plan; BCo/BDe_MonthlyReport are the last T2 batch — confirmed by user: yes
- 2026-12-21 T1: Statistics.Project_Profile (host copy) is left UNTOUCHED (attributes, Project_Profile_PM, PM_of, Site_Project_Profile, access rules kept); a separate Project_toswap is created and all Statistics links (Site_toswap, MonthlyReport, DashboardSelection, ReportSelection, OfficerProjectAccess) point to Project_toswap (user choice) — confirmed by user: yes
- 2026-12-21 T1: Person_toswap keeps FirstName/LastName alongside FullName (user choice) — confirmed by user: yes
- 2026-12-21 T1: Delete microflow AddSubContractor, pages Contractor_NewEdit/_Overview, WorkforceEntry_NewEdit/_Overview, MonthlyReport_Sample and module role SampleViewer (real pages come in T5+) — confirmed by user: yes
- 2026-12-21 T2: Diff list re-derived (29 items, batches A–I) and approved; the agent may remove the MonthlyReport_Sample menu item (Responsive nav) and SampleViewer from the Administrator user role (reverting our own sample script) — confirmed by user: yes
- 2026-12-21 T2: Module role Admin is replaced by Admin_toswap; Project_Profile's existing Admin access rules move to Admin_toswap (Admin had no user-role mapping) — confirmed by user: yes
- 2026-12-21 T2: OfficerProjectAccess_Account points to System.User (System.Account doesn't exist; System.User works with [%CurrentUser%] and doesn't depend on the host's Administration module) — confirmed by user: no
- 2026-12-21 T2: RestrictAccessByProject is enforced in microflows and selectable-object XPaths, not in entity access (entity-access XPath can't read the ModuleConfig flag); officer entity access is unconstrained for now — confirmed by user: no
- 2026-12-21 T2: EHSOfficer may delete IncidentNarrative and HighlightImage (remove added metrics/images; the 4 defaults are protected in microflows), no delete on other report entities; ModuleConfig.DeletePassword is not readable by officers — confirmed by user: no
- 2026-12-22 T3: Merged feature/T2-model-fixes into main before branching T3 (user choice) - confirmed by user: yes
- 2026-12-22 T3: Core.Startup (host module, dev project only) now calls Statistics.ASU_Statistics (added by statistics-startup.mdl); in the host app the host's own after-startup microflow must call it - confirmed by user: yes
- 2026-12-22 T3: Seeded rows (indicators, hazard types) use EffectiveFrom = 2000-01-01; seeding is create-if-missing, so edited names/sort orders are never overwritten on restart - confirmed by user: yes
- 2026-12-22 T3: SUB_CategoryToGroup (docs/04 item 2) was built in T3 because the demo data needs it - confirmed by user: no
- 2026-12-22 T3: Hazard type spelling "Barrications" kept exactly as written in docs/05-seed-data.md (looks like a typo for "Barricades"/"Barricading") - OPEN: confirm the intended spelling - confirmed by user: no
- 2026-12-22 T3: Demo data adds an inactive project 67OP-0012 with one site (OLD01) beyond the spec, to test the active-project filter; demo ModuleConfig values (delete password Demo#12345, placeholder GuidanceURL) are only set when GuidanceURL is empty - confirmed by user: no
- 2026-12-22 T4: The user selected 'previous month' = the same site's most recent earlier report (by PeriodStart), carried over even if it is still a Draft; hazard types are filtered by EffectiveFrom <= PeriodStart like indicators (spec silent) — confirmed by user: yes
- 2026-12-22 T4: An existing report of an inactive project/site can still be opened (view-only, enforced by pages in T5); creating a new report for an inactive project/site is blocked (Inactive = view-only) — confirmed by user: no
- 2026-12-22 T4: RestrictAccessByProject applies to every user, Admin included, via OfficerProjectAccess for [%CurrentUser%] (no role check in the microflow) — confirmed by user: no
- 2026-12-22 T4: New ReportCategory rows start with HasContractors = ShowInLagging = ShowInLeading = (the category has carried-over contractors); a placeholder page Form1_Workforce (AutoID + Status) is opened until T5 replaces it — confirmed by user: yes
- 2026-12-23 T5: Add calculated, non-persisted MonthlyReport.CanEdit to support view-only form controls (client expressions cannot traverse project/site associations) — confirmed by user: yes
- 2026-12-23 T5: Add a non-persistent workforce form object to display live contractor selection counts without saving the report for the counts — confirmed by user: yes
- 2026-12-25 T14: Use host Core.Project_Profile and Training.SiteProfile records instead of duplicate Statistics project/site placeholders; retain ProjectExt for project start date/status and store PM/EHSMIP names in Statistics.ProjectSiteContact (the host is authoritative for project/site records while Statistics owns only reporting-specific extensions and contact names) — confirmed by user: yes
- 2026-12-25 T14: The project, site and person placeholder entity swaps are complete, superseding the earlier T1 placeholder choice and entity-swap OPEN item; host role mapping remains open (Statistics uses the existing Training.SiteProfile_Project_Profile link, and project status controls editability) — confirmed by user: no
- 2026-12-25 T14: Report IDs use Project_Order_No, the full SiteName and YYYYMM, rather than the earlier SiteCode format (current implementation); OPEN: the intended fixed ID and blank/duplicate site-name checks are not yet enforced, and the before-commit handler recalculates the ID on every commit — confirmed by user: no
- 2026-12-25 T14: OPEN: one ProjectExt per project and one PM/EHSMIP contact per project/site are not enforced by the model (lookups currently select the first matching record) — confirmed by user: no
- 2026-12-28 T9: Skip report deletion and defer submit-warning gaps for blank hazard counts and narratives and deselected contractor rows (user elected to finish T9 with these exceptions) — confirmed by user: yes
- 2026-12-28 T10: In a reporting range, show headcount as incomplete/awaiting input if any month has no submitted headcount for the selected site set; do not treat missing values as zero — confirmed by user: yes
- 2026-12-28 T10: Host sites inherit their project's Statistics.ProjectExt.Status; show inactive projects and their sites on the dashboard for read-only access, while report-entry rules continue to block edits/creation — confirmed by user: yes
- 2026-12-30 T10: Dashboard Project Highlights come from a SUBMITTED report only; with one site and one month but none, the section says "No submitted report for this site and month". Hazard type counts are not shown on the dashboard — confirmed by user: yes
- 2026-12-30 T10: Highlight images are shown as a grid (Gallery) instead of the spec's carousel, as no carousel widget is installed — confirmed by user: yes
- 2026-12-30 T10: Add "Safe Man Hours" to the PTD cards, based on the fatality indicator (F) for now instead of LTC; planned for batch C — confirmed by user: yes
- 2026-12-30 T10: Assumed for Safe Man Hours: shown on the two Total PTD cards; a fatality at any selected site in any group restarts both — confirmed by user: no
- 2026-12-30 T10: Dashboard months are picked from dropdowns listing "MMM yyyy" from the project start to the current month (replaces the date pickers tried first) — confirmed by user: yes
- 2026-12-30 T10: Month dropdowns list the newest month first; Start monthly entry uses the same dropdown instead of month and year boxes (so months after the current one can't be picked there) — confirmed by user: yes
- 2026-12-30 T10 fixes: One-off exception to "Statistics only": add a card linking to the Statistics dashboard on Core.Home_Web — confirmed by user: yes
- 2026-12-30 T10 fixes: Forms get Dashboard and Back buttons that save an editable report first; Form 1 has Dashboard only; Forms 2 and 3 use Atlas_Default — confirmed by user: yes
- 2026-12-30 T10 fixes: Dashboard selections are kept per browser session in persistent `DashboardMemory` (no access rules, written only by microflows); login stays on — confirmed by user: yes
- 2026-12-30 T10 fixes: Form steps use the Marketplace widget Segmented Progress Bar 3.0.0 (Siemens), display only — confirmed by user: yes
- 2026-12-31 T10: Project Cumulative PTD covers all sites of the selected project whatever is selected (closes the former OPEN item) — confirmed by user: yes
- 2026-12-31 T10: Safe Man Hours are man hours after the last month with a lost time injury (replaces the fatality-only rule of 2026-12-30) — confirmed by user: yes
- 2026-12-31 T10: Assumed: a lost time injury is an LTC or a fatality (F), in any group at any site in the card's scope; man hours are the figures entered on Form 1 — confirmed by user: no
- 2026-12-31 T10: Assumed: the cumulative card combines Siemens and subcontractors and ends at the same month as Total PTD; its headcount is incomplete if any project site lacks that month — confirmed by user: no
- 2026-12-31 T10: KPI figures are shown as cards with coloured status badges — confirmed by user: yes
- 2026-12-31 T10: "LTC / Lost Time Case" is renamed to "LTI / Lost Time Injury" (indicator code and name; docs 02-05 still say LTC) — confirmed by user: yes
- 2026-12-31 T10: Safe Man Hours restart after an LTI or a fatality (confirms the earlier assumption) — confirmed by user: yes
- 2026-12-31 T10: T10 is finished; further changes to it are treated as optimization, including the request state size warning — confirmed by user: yes
- 2026-12-31 T10: Lagging table: TRIR and LTIFR are a highlighted footer; KPI cards show the status as a colour only; dashboard Highlights text has no toolbar and scrolls above a maximum height — confirmed by user: yes
- 2026-12-31 T15: Indicator rows on Forms 2 and 3 are reordered by dragging a handle; the order is system wide (also the dashboard Detail Report); rows stay in their own group. Replaces "SortOrder not editable" — confirmed by user: yes
- 2026-12-31 T15: The drag handle is a small custom widget built for this module — confirmed by user: yes
- 2026-12-31 T15: Monthly report progress shows each selected site's most recent report (with its month), and the forms of a submitted report show "Submitted" — confirmed by user: yes
- 2026-12-31 T15: The Project Status dropdown beside Project changes the project's status; officers may edit it, and inactive projects stay selectable — confirmed by user: yes
- 2026-12-31 T15: Highlight boxes (Incidents, FAC, Near Miss, Observations, added metrics) of indicators with 0 occurrences are greyed, locked and one line high, on Form 4 and the dashboard, so users see which incidents occurred; typed text is kept; the general Incidents box greys only when every lagging indicator is 0 — confirmed by user: yes
- 2026-12-31 T15: Highlight images stay limited to 1920 px; click opens the image full size; Mendix's Marketplace Carousel widget is installed (replaces the grid) — confirmed by user: yes
- 2026-12-31 T15: The app user role EHSOfficer has the module role Statistics.EHSOfficer_toswap (added by the user in Studio Pro; project security, this project only) — confirmed by user: yes
- 2026-12-31 T15: Add Metric is a popup with a search box on the metric name; dashboard indicator names are right aligned and grouped as on Forms 2 and 3 (Health & Safety, Environmental & Social) — confirmed by user: yes
- 2026-12-31 T15: The Add Indicator, Add Hazard Type and Add Contractor windows are popups with Remove on their entries — confirmed by user: yes
- 2026-12-31 T15 assumption: Remove retires the entry system wide (IsActive = false, nothing deleted) and can be undone with Restore; system indicators (used for TRIR/LTIFR) cannot be removed; officers may remove seeded entries too — confirmed by user: no
- 2026-12-31 T15 assumption: A removed indicator or hazard type still shows on a report that holds a figure for it; a removed contractor stays on reports with headcount or man hours and is not carried into new reports — confirmed by user: no
