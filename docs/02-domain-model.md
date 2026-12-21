## Target domain model (module Statistics)  — compare against the actual model and list the diffs first

### Enums

ENUM\_ContractorCategory: Civil, ETC, MEP, SPL, Security
ENUM\_ReportingGroup: SE, Civil, ETC, MEP, SPL, Security
ENUM\_FormStatus: NotStarted, Draft            (per form, progress only)
ENUM\_ReportStatus: Draft, Submitted           (whole report)
ENUM\_IndicatorType: Lagging, Leading
ENUM\_PersonType: ProjectManager, EHSMIP
ENUM\_ProjectStatus: Active, Inactive

### Host placeholders (swap for the host entities later; keep every reference easy to find)

Project\_toswap: ProjectCode Str50 unique req (from host, e.g. 67OP-0043), Name Str200, Status ENUM\_ProjectStatus=Active,
StartDate DateTime req (Localize=No), EndDate DateTime optional (Localize=No)   (no Country yet; Country will sit above Project later)
→ Project\_ProjectManager (\*-1 Person\_toswap)
Site\_toswap: SiteCode Str30 req (unique within project), Name, Location, IsActive=true → Site\_Project (\*-1), Site\_EHSMIP (\*-1 Person\_toswap)
Person\_toswap: FullName, Email, PersonType   (names only; never app users)

### Master (persistable)

Contractor: Name unique req, Category ENUM\_ContractorCategory req, IsActive=true
IndicatorDefinition: Code unique, Name, IndicatorType, Section Str100 (only "Environment and Social"; empty=none),
SortOrder Int (not editable in the UI), AllowDecimals Bool, IsSystem Bool (F,LTC,RWC,MTC), EffectiveFrom DateTime (Localize=No), IsActive
  (NO Unit attribute. Officer-added indicators: Name + AllowDecimals only, Code auto-generated.)
HazardType: Name, SortOrder, EffectiveFrom (Localize=No), IsActive
KPIThreshold: KPIName, GreenLimit Decimal, AmberLimit Decimal, HigherIsBetter Bool   (admin)
ModuleConfig (singleton): DeletePassword HashString, GuidanceURL Str500 (SharePoint), RestrictAccessByProject Bool=false,
MaxImages Int=10, MaxImageSizeMB Int=5
OfficerProjectAccess: → \*-1 System.Account, \*-1 Project\_toswap   (used only when RestrictAccessByProject=true)

### Report (persistable; store owner/createdDate/changedDate/changedBy)

MonthlyReport: AutoID Str60 unique, ReportMonth Int, ReportYear Int, PeriodStart DateTime (Localize=No),
Status ENUM\_ReportStatus=Draft, SubmittedDate DateTime,
WorkforceStatus/LaggingStatus/LeadingStatus/HighlightsStatus ENUM\_FormStatus=NotStarted,
PMNameSnapshot, EHSMIPNameSnapshot
→ MonthlyReport\_Project, MonthlyReport\_Site (\*-1)    (a report always belongs to exactly ONE site)
→ MonthlyReport\_Civil/\_ETC/\_MEP/\_SPL/\_Security (\*-\* Contractor, owner MonthlyReport) = the contractors selected this month
BCo\_MonthlyReport: block duplicate Site+Year+Month; block PeriodStart \< Project StartDate;
set AutoID '\<ProjectCode\>-\<SiteCode\>-\<YYYYMM\>' (e.g. 67OP-0043-KHI01-202612) and PeriodStart.
BDe\_MonthlyReport: Admin only (the password is checked in the ACT before delete).
Index: ReportYear+ReportMonth (+ association to Site).
ReportCategory: Category ENUM\_ReportingGroup, HasContractors, ShowInLagging, ShowInLeading → \*-1 MonthlyReport (cascade)
WorkforceEntry: ReportGroup, Headcount Int (no default), ManHours Decimal (no default)
→ \*-1 MonthlyReport (cascade), \*-1 Contractor (empty = SE row; exactly one SE row)
  Entries for deselected contractors are KEPT but excluded from roll-ups (they aren't in the report's contractor ref sets).
IndicatorValue (ONE ROW PER report+indicator): SE, Civil, ETC, MEP, SPL, Security Decimal (no defaults)
→ \*-1 MonthlyReport (cascade), \*-1 IndicatorDefinition
ReportHighlights: HighlightsText Unlimited (rich text) → 1-1 MonthlyReport (cascade)
HazardCount: CaseCount Int (Total only, no SE/Contractor split) → \*-1 MonthlyReport (cascade), \*-1 HazardType
IncidentNarrative: Title Str200, IsDefault Bool, Description, CorrectiveActions Unlimited (rich text), SortOrder
→ \*-1 MonthlyReport (cascade), \*-1 IndicatorDefinition (optional; empty for the general "Incidents" block)
  4 defaults (Incidents, FAC, NM, Observations) are fixed and can't be removed. Added metrics: any indicator, no duplicates per report.
HighlightImage: generalizes System.Image; Caption (optional), SortOrder → \*-1 MonthlyReport (cascade)
Master-side delete behaviour: "only if not associated". Deactivate instead of deleting.

### Non-persistable

DashboardSelection (Home page context): ReportMonth, ReportYear, FromMonth/FromYear/ToMonth/ToYear, UsePTD Bool, IsRangeMode Bool,
SelectedSiteCount Int (calculated in microflow after each site change)
→ DashboardSelection\_Project (\*-1 Project\_toswap)
→ DashboardSelection\_Sites (\*-\* Site\_toswap, owner DashboardSelection)   ← MULTI-SITE selection (one, several or all sites)
ReportSelection (form shell, single report): ReportMonth, ReportYear (both EMPTY by default) → \*-1 Project\_toswap, \*-1 Site\_toswap (exactly ONE site)
IndicatorForm: IndicatorType → MonthlyReport; RateRow (ref set, owner IndicatorForm)
RateRow: ReportGroup (SE / each visible category) + IsContractorTotal Bool, TRIR, LTIFR Decimal
DeleteConfirm: PasswordInput Str → MonthlyReport
SubmitWarning: Message Unlimited → MonthlyReport
DashboardFilter / KPI helpers: add when building the dashboard (ask first). All dashboard queries filter on the DashboardSelection\_Sites set.

### Access (module roles EHSOfficer\_toswap, Admin\_toswap)

Admin: full access to everything, incl. ModuleConfig, KPIThreshold, OfficerProjectAccess, and delete on MonthlyReport.
EHSOfficer: read master; create/write Contractor, IndicatorDefinition, HazardType; create/read/write report entities (NO delete of MonthlyReport);
status fields read-only (microflows change them). If RestrictAccessByProject=true, XPath-constrain Project/Site/MonthlyReport
via OfficerProjectAccess for the current user (this also limits the sites offered in the multi-site dropdown).
