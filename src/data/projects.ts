import bim3dFront from '../assets/media/bim-3d-exterior-front.jpg'
import bim3dRear from '../assets/media/bim-3d-exterior-rear.jpg'
import bim4dGantt from '../assets/media/bim-4d-gantt.png'
import bim4dVideo from '../assets/media/bim-4d-simulation.mp4'
import bim7dCarbon from '../assets/media/bim-7d-carbon.jpg'
import bim7dDaylight from '../assets/media/bim-7d-daylight.jpg'

import trackerTemplateXlsx from '../assets/downloads/Master-Project-Tracker-Starter-Template.xlsx'
import briefTrackerPdf from '../assets/downloads/Brief-Master-Project-Tracker.pdf'
import resumePdf from '../assets/downloads/Vidhyasagar_Vijayaraj_Resume.pdf'
import briefSmwPdf from '../assets/downloads/Brief-Sydney-Metro-West-PMP.pdf'
import briefBimPdf from '../assets/downloads/Brief-BIM-3D-to-7D-Informatics.pdf'
import briefFeasPdf from '../assets/downloads/Brief-Property-Development-Feasibility.pdf'
import briefThesisPdf from '../assets/downloads/Brief-Smart-Contracts-Australian-Construction.pdf'

export type ProjectCategory =
  | 'Project Controls'
  | 'Site Delivery'
  | 'Mega-Infrastructure'
  | 'BIM & Digital'
  | 'Property & DCF'
  | 'Research'

export type DiagramType =
  | 'master-tracker'
  | 'total-environment'
  | 'sydney-metro-west'
  | 'bim-workflow'
  | 'property-dcf'
  | 'smart-contracts'

export interface CaseStudyDownload {
  label: string
  fileType: 'PDF' | 'XLSX'
  href: string
  filename: string
  note: string
}

export interface CaseStudyMedia {
  src: string
  caption: string
  tag: string
}

export interface CaseStudyTable {
  title: string
  headers: string[]
  rows: string[][]
}

export interface CaseStudy {
  id: string
  code: string
  title: string
  subtitle: string
  category: ProjectCategory
  period: string
  context: string
  role: string
  featuredMetric: string
  featuredLabel: string
  summary: string
  tools: string[]
  metrics: { value: string; label: string }[]
  problem: string
  approach: string[]
  outcomes: string[]
  diagramType: DiagramType
  video?: {
    src: string
    caption: string
  }
  gallery?: CaseStudyMedia[]
  dataTable?: CaseStudyTable
  downloads: CaseStudyDownload[]
}

export const PROJECT_CATEGORIES: ('All' | ProjectCategory)[] = [
  'All',
  'Project Controls',
  'Site Delivery',
  'Mega-Infrastructure',
  'BIM & Digital',
  'Property & DCF',
  'Research',
]

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'master-project-tracker',
    code: 'CS-01 · FADA6700',
    title: 'Residential Master Project Tracker & Hold-Point Control System',
    subtitle: 'Dynamic predecessor-driven forecasting, NSW calendar logic & socio-technical workflow design',
    category: 'Project Controls',
    period: 'Sep – Dec 2026',
    context: 'UNSW FADA6700 Placement · Sydney Residential Delivery',
    role: 'Project Coordinator (Placement)',
    featuredMetric: '66+ Tasks · 6 Hold Points',
    featuredLabel: '4 Residential Build Stages',
    summary:
      'Engineered an automated residential project control workbook replacing static milestone spreadsheets with predecessor-driven WORKDAY forecasting, statutory hold-point gating, NSW public holiday logic, and clear team workflow ownership.',
    tools: ['MS Excel (WORKDAY)', 'Critical Path Logic', 'Hold-Point Registers', 'Socio-Technical Systems'],
    metrics: [
      { value: '66+ Tasks', label: 'Foundation to Fit-Out' },
      { value: '6 Gates', label: 'Statutory Hold Points' },
      { value: '34 Weeks', label: 'Automated Visual Gantt' },
      { value: '+5 wd', label: 'Compound Delay Tested' },
    ],
    problem:
      'Small-to-medium residential builders commonly track site milestones using static spreadsheets paired with informal phone and messaging updates. Whenever wet weather, certifier availability, or inspection failures shift an activity, manual date adjustments cause compounding forecast drift, broken trade handoffs, and missed compliance records.',
    approach: [
      'Structured the full residential build lifecycle into four sequenced stages—Foundation (16 tasks), Frame (17 tasks), Lining (8 tasks), and Fit-out (24 tasks)—linked via live predecessor formulas (Forecast Start = Predecessor Actual Finish + Lag).',
      'Embedded NSW Government public holidays and the annual Christmas shutdown calendar into automated WORKDAY() calculations paired with a 34-week conditional-formatted visual Gantt schedule.',
      'Stress-tested Stage 1 Foundation under a compound delay scenario (+2 wd wet weather during benching/piering, +2 wd certifier rescheduling at the Steel Inspection hold point, +1 wd rain on slab pour = +5 wd cascaded variance).',
      'Applied Socio-Technical Systems principles (Trist & Bamforth; Cherns) to design practical team adoption controls: designating a backup hold-point approver, standardising daily supervisor delay reporting, and integrating office administration certificate logging directly into the master register.',
    ],
    outcomes: [
      'Eliminated manual cascading date recalculations across downstream trades when upstream weather or inspection slips occur.',
      'Verified hold-point gating logic preventing slab pours from progressing prior to structural engineer and certifier sign-off.',
      'Produced a reusable, executive-ready KPI summary displaying total activities, hold points cleared, baseline vs. forecast handover date, and real-time completion percentage.',
    ],
    diagramType: 'master-tracker',
    dataTable: {
      title: 'Stage 1 Compound Delay Scenario — Cascade Audit',
      headers: ['Activity ID', 'Stage 1 Activity', 'Cause', 'Slip', 'Control Outcome'],
      rows: [
        ['S1.05', 'Benching & Piering', 'Wet weather stops earthworks', '+2 wd', 'Auto-cascaded pier inspection & groundwork plumber'],
        ['S1.10', 'HOLD: Steel Inspection', 'Certifier unavailable on booked slot', '+2 wd', 'Hold gate blocked slab pour until passed inspection'],
        ['S1.12', 'Concrete Slab Pour', 'Rain on scheduled pour day', '+1 wd', 'Re-sequenced pump hire, concreter & external services (+5 wd net)'],
      ],
    },
    downloads: [
      {
        label: 'Master Project Tracker Starter Template',
        fileType: 'XLSX',
        href: trackerTemplateXlsx,
        filename: 'Master-Project-Tracker-Starter-Template.xlsx',
        note: 'Sanitised working workbook with live WORKDAY() formulas, delay log & NSW calendar',
      },
      {
        label: 'Executive Case Study Brief',
        fileType: 'PDF',
        href: briefTrackerPdf,
        filename: 'Brief-Master-Project-Tracker.pdf',
        note: '1-page architecture, scenario test & governance overview',
      },
    ],
  },
  {
    id: 'total-environment-35m',
    code: 'CS-02 · INDUSTRY',
    title: 'AUD 35M Multi-Residential Delivery & Civil Infrastructure',
    subtitle: '2 years of on-site project engineering across design compliance, RFIs, claims & civil works',
    category: 'Site Delivery',
    period: 'Jul 2022 – Jul 2024',
    context: 'Total Environment · Multi-Residential Development (India)',
    role: 'Project Engineer (Full-Time)',
    featuredMetric: 'AUD 35M',
    featuredLabel: 'Multi-Residential Scope',
    summary:
      'Managed day-to-day operational delivery on a bespoke AUD 35M multi-residential development—coordinating site teams and external consultants, leading constructability & RFI resolution, assessing progress claims, and executing precast civil infrastructure.',
    tools: ['AutoCAD', 'Constructability Review', 'RFI Workflows', 'Progress Claims & Variations', 'Civil Works'],
    metrics: [
      { value: 'AUD 35M', label: 'Project Value' },
      { value: '24 Mos', label: 'Full-Time Field Delivery' },
      { value: 'Precast', label: 'Water Supply Trenches' },
      { value: 'End-to-End', label: 'RFI to Progress Claims' },
    ],
    problem:
      'High-specification multi-residential projects demand tight alignment between architectural design intent, structural engineering tolerances, civil service corridors, and subcontractor commercial claims. Unresolved drawing clashes or informal site instructions quickly translate into rework, cost leakage, and programme slippage.',
    approach: [
      'Conducted proactive pre-execution constructability reviews across architectural, structural, and MEP drawings, logging and closing structured RFIs with internal and external consultants before trades mobilised.',
      'Acted as the daily technical bridge between site execution teams and design consultants to maintain strict specification compliance during structural and finishing phases.',
      'Supported commercial contract administration by measuring completed works on site and assessing subcontractor progress claims and variation submissions against contractual scope.',
      'Ideated and led the installation of precast concrete water supply trenches alongside internal site road works, improving installation consistency, durability, and long-term maintenance access.',
    ],
    outcomes: [
      'Reduced field rework risk by resolving drawing ambiguities through formal pre-construction RFI tracking.',
      'Delivered compliant civil road works and precast water-service trench infrastructure to engineering specifications.',
      'Maintained verified cost reporting and budget discipline across recurring monthly subcontractor claim cycles.',
    ],
    diagramType: 'total-environment',
    dataTable: {
      title: 'Core Field Delivery & Commercial Responsibilities',
      headers: ['Workstream', 'Engineering Control Mechanism', 'Delivery Value'],
      rows: [
        ['Design & RFIs', 'Pre-execution drawing audits + structured RFI register', 'Prevented site clashes & maintained design intent'],
        ['Civil Infrastructure', 'Precast water supply trenches + internal road works execution', 'Higher installation speed, quality & serviceability'],
        ['Commercial Controls', 'Site measurement verification for claims & variations', 'Accurate monthly cost reporting & budget discipline'],
        ['Stakeholder Liaison', 'Daily site-to-consultant coordination meetings', 'Aligned build sequence across multi-trade interfaces'],
      ],
    },
    downloads: [
      {
        label: 'Full Curriculum Vitae (2-Page)',
        fileType: 'PDF',
        href: resumePdf,
        filename: 'Vidhyasagar_Vijayaraj_Resume.pdf',
        note: 'Detailed Total Environment experience & references',
      },
    ],
  },
  {
    id: 'sydney-metro-west-pmp',
    code: 'CS-03 · CONS0010/13',
    title: 'Sydney Metro West — A$25.32B Project Management Plan',
    subtitle: 'Integrated mega-infrastructure PMP, 3-level WBS, MS Project CPM schedule & RACI governance',
    category: 'Mega-Infrastructure',
    period: 'Dec 2024',
    context: 'UNSW Sydney · Construction Management & Contract Administration (85 HD / 82 DN)',
    role: 'Project Lead (6-Member Multidisciplinary Team)',
    featuredMetric: 'A$25.32B',
    featuredLabel: '24 km · 9 New Stations',
    summary:
      'Led a 6-member team delivering a comprehensive PMBOK-aligned Project Management Plan for Sydney Metro West—integrating a 3-level phase-oriented WBS (32 components), MS Project CPM schedule, Change Control Board framework, and 13-role RACI matrix.',
    tools: ['MS Project (CPM)', '3-Level WBS', 'RACI & OBS', 'PMBOK® Construction Ext.', 'Risk & CCB'],
    metrics: [
      { value: 'A$25.32B', label: 'Infrastructure Budget' },
      { value: '24 km', label: 'Twin Underground Tunnels' },
      { value: '9 Stations', label: 'Westmead to Hunter St CBD' },
      { value: '32 Packages', label: '3-Level Phase WBS' },
    ],
    problem:
      'Mega-transport programmes spanning densely developed metropolitan corridors face acute scope creep, CBD property acquisition escalation, multi-discipline interface risks, and schedule overruns unless scope, authority, and baseline controls are engineered up front.',
    approach: [
      'Directed a 6-member project controls team to build a full PMBOK® 6th Edition & Construction Extension PMP covering scope, schedule, cost, quality, risk, procurement, and communications baselines.',
      'Decomposed the 24 km Westmead–Parramatta–Sydney CBD corridor into a 3-level phase-oriented Work Breakdown Structure comprising 32 defined components backed by a formal WBS Dictionary.',
      'Engineered an MS Project Critical Path Method (CPM) baseline schedule incorporating three-point and parametric duration estimating, lead/lag logic, and milestone variance tracking.',
      'Designed an Organisational Breakdown Structure (OBS) and multi-discipline RACI Matrix defining unambiguous Responsible/Accountable authority across 13 senior project roles alongside formal Change Control Board (CCB) gates.',
    ],
    outcomes: [
      'Delivered an end-to-end governance blueprint safeguarding baseline scope against uncosted station additions and acquisition escalation.',
      'Established clear accountability boundaries across Design, Construction, Quality, Safety, Environmental, and Contracts leads.',
      'Contributed to High Distinction (85 HD) in Construction Contract Administration and Distinction (82 DN) in Construction Management Theory & Practice.',
    ],
    diagramType: 'sydney-metro-west',
    dataTable: {
      title: 'Governance RACI Excerpt — Key Corridor Work Packages',
      headers: ['WBS ID', 'Work Package', 'Accountable (A)', 'Key Contributors (R/C)', 'Control Gate'],
      rows: [
        ['2.1.1', 'Detailed Design', 'Design Manager', 'Structural Engineers, Architects, Quality, Environmental', 'Design Compliance Sign-off'],
        ['2.1.2', 'Feasibility Studies', 'Project Manager', 'Project Coordinator, Procurement, Contracts, Design', 'Gateway Business Case'],
        ['2.2.1', 'Property Acquisition', 'Project Manager', 'Contracts Manager, Legal & Stakeholder Leads', 'CBD Acquisition Risk Gate'],
        ['3.1.x', 'Tunnelling & Stations', 'Construction Manager', 'Site Engineers, Safety Manager, QC Engineer', 'ITP & Hold-Point Clearance'],
      ],
    },
    downloads: [
      {
        label: 'Sydney Metro West PMP Executive Brief',
        fileType: 'PDF',
        href: briefSmwPdf,
        filename: 'Brief-Sydney-Metro-West-PMP.pdf',
        note: 'Redacted 1-page summary of WBS, CPM methodology & RACI excerpt',
      },
    ],
  },
  {
    id: 'bim-3d-7d-informatics',
    code: 'CS-04 · CONS0005',
    title: '3D–7D BIM Construction Informatics & Cost Synchronisation',
    subtitle: 'Revit 3D, Navisworks 4D schedule simulation, CostX 5D BoQ & Autodesk Insight 7D carbon',
    category: 'BIM & Digital',
    period: 'Sep 2025',
    context: 'UNSW Sydney · Construction Informatics (90 / 100 — High Distinction)',
    role: 'BIM Coordinator & Cost/Schedule Integrator',
    featuredMetric: '90 / 100 HD',
    featuredLabel: 'A$697,484 5D CostX BoQ',
    summary:
      'Executed a complete 3D-to-7D digital engineering workflow for a contemporary two-storey Western Sydney dwelling—synchronising Revit models with a 203-day Navisworks 4D simulation, a 16-element CostX 5D Bill of Quantities (A$697,484), and 7D embodied carbon optimisation.',
    tools: ['Autodesk Revit', 'Navisworks Manage (4D)', 'MS Project', 'CostX (5D BoQ)', 'Autodesk Insight (7D)'],
    metrics: [
      { value: '90 / 100', label: 'High Distinction Result' },
      { value: '203 Days', label: '4D Overlapped Programme' },
      { value: 'A$697,484', label: '5D CostX BoQ Estimate' },
      { value: '−61% CO₂e', label: 'Precast Wall Carbon Drop' },
    ],
    problem:
      'Fragmented design, programming, quantity take-off, and sustainability workflows cause repeated manual re-measurement, blind schedule sequences, and missed opportunities to cut embodied carbon before construction starts.',
    approach: [
      'Authored a coordinated 3D Autodesk Revit architectural and structural model (256.9 m² GFA) incorporating acoustic/wind context checks, sections, elevations, and photorealistic renders.',
      'Linked the 3D elements to an MS Project critical-path schedule inside Autodesk Navisworks Manage (4D BIM) spanning 203 days, deliberately overlapping ground-floor interior partitions with roofing works and first-floor interior walls with external cladding to compress delivery.',
      'Exported DWFx/model geometry directly into CostX (5D BIM) to generate an audited 16-element Rawlinsons (2025)-referenced Bill of Quantities totalling A$697,484 (including 13% contractor preliminaries, 10% contingency/overhead, and 5kW rooftop solar).',
      'Ran Autodesk Insight 7D embodied carbon and daylight lux simulations testing low-carbon material substitutions across exterior walls, doors, and glazing.',
    ],
    outcomes: [
      'Achieved 90/100 High Distinction—the highest individual course grade across the Master’s programme.',
      'Demonstrated up to 61% embodied carbon reduction on exterior walls (precast concrete panels: 35,266 → 13,670 kgCO₂e), 44% reduction on interior doors (sustainably sourced timber), and >50% reduction on exterior windows (timber-framed double glazing).',
      'Proved single-source-of-truth take-off synchronisation between 3D Revit geometry, 4D Navisworks sequencing, and 5D CostX elemental budgeting.',
    ],
    diagramType: 'bim-workflow',
    video: {
      src: bim4dVideo,
      caption: '4D BIM Construction Sequence Simulation — Navisworks Manage linked to MS Project programme',
    },
    gallery: [
      {
        src: bim3dFront,
        caption: '3D Revit architectural front elevation render — modern two-storey residential envelope',
        tag: '3D BIM',
      },
      {
        src: bim3dRear,
        caption: '3D Revit rear courtyard & outdoor living space visual coordination render',
        tag: '3D BIM',
      },
      {
        src: bim4dGantt,
        caption: 'MS Project 203-day Critical Path schedule showing overlapped structural & interior trades',
        tag: '4D SCHEDULE',
      },
      {
        src: bim7dCarbon,
        caption: 'Autodesk Insight 7D Carbon dashboard — 56,910 kgCO₂e total (39,000 embodied / 17,910 operational)',
        tag: '7D CARBON',
      },
      {
        src: bim7dDaylight,
        caption: '3D Spatial Daylight Analysis (Lux distribution) supporting passive solar design verification',
        tag: '7D DAYLIGHT',
      },
    ],
    dataTable: {
      title: '5D BIM Elemental CostX BoQ & 7D Carbon Summary',
      headers: ['CostX Element / Scenario', 'Basis / Metric', 'Quantified Output'],
      rows: [
        ['Earthworks & Foundations', 'Rawlinsons 2025 (25 MPa RC, Strip Footings, 14 Cols)', 'A$33,835'],
        ['Suspended & Ground Slabs', '150mm Reinforced Concrete (91 m³ total)', 'A$39,683'],
        ['Envelope, Fit-out, 5kW Solar & Services', 'Roofing, Cladding, Kitchen, Electrical & Utilities', 'A$463,966'],
        ['Preliminaries (13%) + Contingency (10%)', 'A$90,000 Preliminaries + A$70,000 Contingency/OH', 'A$160,000 (Total: A$697,484)'],
        ['7D Material Substitution (Precast / Timber)', 'Walls −61% · Doors −44% · Double-Glazed Windows >50%', 'Significant Embodied CO₂e Drop'],
      ],
    },
    downloads: [
      {
        label: '3D–7D BIM Informatics Executive Brief',
        fileType: 'PDF',
        href: briefBimPdf,
        filename: 'Brief-BIM-3D-to-7D-Informatics.pdf',
        note: '1-page breakdown of 3D–7D toolchain, A$697K BoQ & carbon findings',
      },
    ],
  },
  {
    id: 'property-development-feasibility',
    code: 'CS-05 · REST0006',
    title: 'Commercial Redevelopment Feasibility, DCF & Planning Uplift',
    subtitle: '63 George St Brisbane CBD 10-year leveraged DCF & 187 Thomas St Haymarket (Tech Central)',
    category: 'Property & DCF',
    period: 'Aug 2025',
    context: 'UNSW Sydney · Property Development & Feasibility Analysis (78 DN)',
    role: 'Development Analyst & Financial Modeller',
    featuredMetric: '13.00% – 15.83% IRR',
    featuredLabel: 'A$458.5M Commercial Asset',
    summary:
      'Built institutional-grade 10-year DCF feasibility, debt-structure optimisation, and multi-variable sensitivity models for 63 George Street, Brisbane CBD alongside a 50-storey SLEP 2012 planning uplift proposal at 187 Thomas Street, Sydney Tech Central.',
    tools: ['10-Year DCF (Excel)', 'Capital Structure / LVR', 'Sensitivity Analysis', 'SLEP 2012 Planning'],
    metrics: [
      { value: 'A$458.5M', label: '63 George St Asset Scale' },
      { value: '13.00% IRR', label: '70/30 Base Case (NPV +$32M)' },
      { value: '15.83% IRR', label: 'Optimal 80/20 LVR (DCR 1.41x)' },
      { value: '46,540 m²', label: '187 Thomas St Proposed GFA' },
    ],
    problem:
      'Elevated interest rates, construction cost inflation, and post-pandemic CBD office polarisation mean commercial redevelopments only stack up when capital gearing, staging/vacancy windows, and statutory FSR uplifts are rigorously stress-tested.',
    approach: [
      'Constructed a 10-sheet financial model for 63 George Street, Brisbane CBD (1,750 m² site, 29,975 m² NLA, A$40.77M potential gross income, A$30.99M Year-1 NOI, 6.58% cap rate, 20.15% OER) testing 50/50, 60/40, 70/30, and 80/20 debt/equity structures against institutional DCR covenants (>1.25x).',
      'Evaluated a staged redevelopment cashflow option limiting full vacancy to a single major construction year (2030) while capturing post-upgrade Grade-A Brisbane CBD rental uplift (+15%) to sustain an 11–12% staged IRR.',
      'Executed four-factor sensitivity analysis across Rent Growth (3.0%–6.0%), Interest Rates (5.0%–7.5%), Terminal Yield (6.0%–8.0%), and Vacancy Rate (2.0%–6.0%) to isolate key downside exposure.',
      'Prepared an individual statutory Planning Proposal for 187 Thomas Street, Haymarket (2,327 m², B8 Metropolitan Centre, 200 m from Central Station) seeking SLEP 2012 amendment from 50 m / 7.5:1 FSR to RL 200 m (50-storey Grade-A tower) and 20:1 FSR (46,540 m² GFA).',
    ],
    outcomes: [
      'Identified 80% Debt / 20% Equity as optimal within covenant limits (NPV +A$47.15M, IRR 15.83%, DCR 1.41x) with 70/30 (NPV +A$31.98M, IRR 13.00%, DCR 1.61x) providing the resilient base-case benchmark.',
      'Proved rental escalation (10.53%–15.26% IRR swing) and interest rate shifts (10.04%–14.95% IRR swing) outweigh vacancy volatility as the dominant feasibility levers.',
      'Delivered a complete Central Sydney Planning Strategy & Design Excellence justification aligning transit-oriented density with NSW Tech Central objectives.',
    ],
    diagramType: 'property-dcf',
    dataTable: {
      title: '63 George St, Brisbane CBD — Capital Structure Optimisation (10-Yr DCF)',
      headers: ['Debt / Equity Split', '10-Yr NPV (A$)', 'Levered IRR', 'Debt Coverage (DCR)', 'Feasibility Verdict'],
      rows: [
        ['50% Debt / 50% Equity', '−A$7.69M', '9.50%', '2.25x', 'Sub-hurdle (under-geared)'],
        ['60% Debt / 40% Equity', '+A$12.14M', '10.93%', '1.88x', 'Viable conservative gearing'],
        ['70% Debt / 30% Equity (Base)', '+A$31.98M', '13.00%', '1.61x', 'Institutional Base Case'],
        ['80% Debt / 20% Equity (Optimal)', '+A$47.15M', '15.83%', '1.41x', 'Max NPV/IRR above 1.25x DCR'],
      ],
    },
    downloads: [
      {
        label: 'Feasibility & DCF Executive Brief',
        fileType: 'PDF',
        href: briefFeasPdf,
        filename: 'Brief-Property-Development-Feasibility.pdf',
        note: '1-page summary of 63 George St DCF, sensitivity matrix & 187 Thomas St uplift',
      },
    ],
  },
  {
    id: 'smart-contracts-thesis',
    code: 'CS-06 · REST0018',
    title: 'Adoption of Smart Contracts in Australian Construction',
    subtitle: 'Master’s research thesis analysing legal (SOPA) & technical barriers with a 2027–2028 roadmap',
    category: 'Research',
    period: 'May 2026',
    context: 'UNSW Sydney · Master’s Research Thesis (75 DN)',
    role: 'Lead Researcher & Author',
    featuredMetric: '100% Consensus',
    featuredLabel: 'Integration & SOPA Barriers',
    summary:
      'Conducted qualitative practitioner research examining why smart contracts remain unadopted in Australia’s A$289B construction industry—identifying the Construction Oracle Problem, Institutional Stasis, and a four-tier 2027–2028 phased adoption roadmap.',
    tools: ['Qualitative Research', 'TAM / TOE / Institutional Theory', 'NSW SOPA Law', 'Roadmap Design'],
    metrics: [
      { value: 'A$289B/yr', label: 'AU Construction Sector' },
      { value: '60–90 Days', label: 'Avg Payment Delay' },
      { value: '54% Weight', label: 'Tech + Legal Barriers' },
      { value: '2027–2028', label: '4-Tier Roadmap' },
    ],
    problem:
      'Australia’s construction sector employs 1.3M people yet experiences stagnant productivity (0.5–1.3% p.a.), 60–90 day subcontractor payment delays, and over A$3B in annual dispute costs. While smart contracts promise automated progress claim execution, real-world adoption in Australia has stalled.',
    approach: [
      'Designed and conducted semi-structured qualitative interviews with six senior Australian construction and digital engineering practitioners, systematically coding transcripts against Technology Acceptance Model (TAM), TOE, and Institutional Theory.',
      'Quantified barrier consensus across eight structural codes—establishing 100% agreement (6/6) on Legacy System Integration (T01) and Legal Enforceability under NSW SOPA (L01), and 83% agreement (5/6) on skills gaps, data privacy, management resistance, cost concerns, and lack of government mandate.',
      'Conceptualised two industry-specific failure modes: the Construction Oracle Problem (physical site inspections still demand verified human sign-off before automated payment release) and Institutional Stasis (Tier-2 firms waiting on Tier-1s while Tier-1s wait on government reform).',
      'Formulated a coordinated 4-tier implementation roadmap assigning clear actions across Government (SOPA reform), Industry Bodies (Engineers Australia / PMI Sydney), Tier-1 Contractors (progress-claim pilots), and Technology Vendors (BIM/CostX APIs).',
    ],
    outcomes: [
      'Reframed smart contracts for construction away from "trustless replacement" toward hybrid human-verified progress claim automation integrated with BIM and project controls.',
      'Delivered a practical 2027–2028 transition roadmap showing how low-risk payment pilots can unlock cashflow certainty without violating Australian statutory adjudication pathways.',
      'Earned Distinction (75 DN) on the 12-UOC Master’s capstone research thesis.',
    ],
    diagramType: 'smart-contracts',
    dataTable: {
      title: 'Phased Australian Implementation Roadmap (Thesis Table 5.1)',
      headers: ['Level', 'Priority Action', 'Lead Owner', 'Target Horizon'],
      rows: [
        ['Government', 'Amend Security of Payment Act (SOPA) to recognise hybrid smart contracts', 'NSW Building Commission', '2027'],
        ['Industry', 'Develop standard hybrid contract templates, workshops & training', 'Engineers Australia / PMI Sydney', '2027'],
        ['Firms', 'Launch low-risk pilot projects focused on automated progress claims', 'Tier-1 Contractors', '2028'],
        ['Technology', 'Build open API connectors linking smart ledgers with BIM & CostX/ERP', 'Construction Tech Vendors', '2028'],
      ],
    },
    downloads: [
      {
        label: 'Smart Contracts Thesis Executive Brief',
        fileType: 'PDF',
        href: briefThesisPdf,
        filename: 'Brief-Smart-Contracts-Australian-Construction.pdf',
        note: '1-page summary of barrier consensus, Oracle Problem & 2027–2028 roadmap',
      },
    ],
  },
]
