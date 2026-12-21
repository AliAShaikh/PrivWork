## Seed data (Code \| Name \| Section \| decimals)   — NO units

Seeded by ASU\_Statistics in every environment (create-if-missing). Demo data: see the end of this file (DEV ONLY).

### Lagging (IsSystem: F, LTC, RWC, MTC)

F Fatalities · LTC Lost Time Case · LTD Lost Time Days · BTA Business Travel Accidents · RWC Restricted Work Cases ·
MTC Medical Treatment Case · FAC First Aid Case · ENI Environmental Incidents · EQI Equipment/Material Damage

### Leading (codes are suggestions)

SSW\_PM Number of Site Safety Walks by PM · TBT Number of TBT by EHS/Supervisor · MTG Number of EHS Meetings Held ·
INSP Number of EHS Inspections · AUD Number of EHS Internal Audits · REC Number of EHS Recognitions ·
CAMP EHS Campaigns/Best Practices · PTW Number of Issued Permits to Work · IND Employees Attended Onsite Induction ·
TRN\_H Hours of Internal EHS Training (decimals) · EXT\_TRN Employees Attended External EHS Training ·
NMI Near Miss Incident · OBS Hazardous Situation/Safety Observation ·
DRUG Employees Subjected to a Drug Screen · ALC Employees Subjected to an Alcohol Test ·
WT\_BATH Safety Walk & Talk - BA Technical Head · WT\_BACH - BA Commercial Head · WT\_CPM - Commercial PM ·
WT\_HEHS - Head of EHS · WT\_PEPD - Head of PEPD · WT\_CPD - Head of CPD · WT\_CIV - Head of Civil ·
MOM Safety Moment (MoM) · TRN\_N Number of Internal EHS Training ·
BU\_INSP BU EHS Officer Safety Inspection & Audit - SE - Inspection · BU\_AUD ... - SE - Audit ·
SELF Project EHS Self Assessment · VEND Contractor / Vendor Service provider (indicator with values) · DRILL Number of Emergency Drill

#### Section: Environment and Social

WD\_HAZ Waste Disposal - Hazardous Waste · WD\_NON Waste Disposal - Non-Hazardous Waste · LIQ Liquid Waste Disposal ·
AIR Ambient Air & Noise Monitoring · NOISE Internal Noise Monitoring · WIND Wind Speed Monitoring ·
EXH Equipment Exhaust Emissions · DW Drinking Water Quality Monitoring · WW Waste Water Quality Monitoring ·
COMM Community Engagements · GRV\_W Grievances Received By Worker · GRV\_C Grievances Received By Community ·
VIOL Violation Notice Issued to Workers

### Hazard types

Welfare Facility, Environment, Personal Protective Equipment, Access & Egress, Housekeeping, Excavation,
Material Stacking, Barrications, Safety Signs, Scaffolding, Emergency Preparedness, Fire and Explosion,
Lifting Operation, Manual handling, Permit to Work (PTW), Transportation, Electrical Work, Confined Space

### ModuleConfig (singleton, create-if-missing)

MaxImages=10, MaxImageSizeMB=5, RestrictAccessByProject=false, GuidanceURL empty, DeletePassword empty (an admin sets it).

### Demo data — DEV ONLY (ASU\_DEV\_CreateDemoData, constant EnableDemoData=false by default; idempotent)

Production uses the host's existing project data. NEVER run this there.
- 2 Project\_toswap (e.g. 67OP-0043, StartDate Jan 2025) + 1 Inactive project; 3 Site\_toswap for the main project and 2 for the other,
  each with a SiteCode; Person\_toswap PM/EHSMIP names (a different EHSMIP per site).
- 2–3 contractors per category.
- 6 sample months for EACH site of the main project (to test multi-site aggregation): mostly Submitted, 1 Draft per site,
  one month with LTC\>0 on only ONE site (to test Safe Man Hours across sites), and one site missing one month (to test "No report").
- ModuleConfig with a test delete password and a placeholder GuidanceURL.
