import trackerTemplateXlsx from '../assets/downloads/Master-Project-Tracker-Starter-Template.xlsx'
import briefThesisPdf from '../assets/downloads/Brief-Smart-Contracts-Australian-Construction.pdf'
import briefBimPdf from '../assets/downloads/Brief-BIM-3D-to-7D-Informatics.pdf'

export interface InsightArticle {
  id: string
  code: string
  title: string
  subtitle: string
  category: string
  date: string
  readTime: string
  sourceTag: string
  excerpt: string
  keyTakeaways: string[]
  sections: {
    heading: string
    paragraphs: string[]
    bullets?: string[]
  }[]
  relatedDownload?: {
    label: string
    href: string
    filename: string
  }
}

export const INSIGHTS: InsightArticle[] = [
  {
    id: 'master-project-tracker-design',
    code: 'NOTE-01 · PROJECT CONTROLS',
    title: 'From Static Checklists to Dynamic Forecasting: Designing a Residential Master Project Tracker',
    subtitle: 'Why scheduling drift happens on residential sites—and why formulas alone never fix workflow ownership.',
    category: 'Project Controls',
    date: 'Nov 2026',
    readTime: '4 min read',
    sourceTag: 'Adapted from UNSW FADA6700 Placement Field Study',
    excerpt:
      'Most residential builders track projects with static checklists. When wet weather or a certifier shifts one date, manual re-typing breaks trade handoffs. Here is how dynamic WORKDAY forecasting—paired with clear team ownership—restores handover certainty.',
    keyTakeaways: [
      'Replace hardcoded dates with predecessor-driven cascade formulas (Forecast Start = Predecessor Actual Finish + Lag).',
      'Embed real NSW public holidays and the annual Christmas shutdown directly into WORKDAY() logic.',
      'Technical trackers stall without socio-technical governance: define backup hold-point approvers and structured daily updates.',
    ],
    sections: [
      {
        heading: '1. The Hidden Cost of Static Site Checklists',
        paragraphs: [
          'Construction sites are inherently fluid, yet many small-to-medium residential builders still rely on static checklists and ad-hoc messaging threads to coordinate trades. On paper, a fixed milestone sheet looks organised—until two days of Sydney rain halt benching and piering, or a private certifier reschedules a steel reinforcement inspection.',
          'Once a single critical-path task slips, static schedules immediately lose credibility. Manually recalculating downstream dates across Foundation, Frame, Lining, and Fit-out introduces human error, mismatched trade bookings, and silent erosion of the contract handover date.',
        ],
      },
      {
        heading: '2. Engineering Dynamic Cascade Forecasting',
        paragraphs: [
          'During my Sydney placement, I designed a Residential Master Project Tracker spanning 66+ sequenced tasks and six statutory hold points. Instead of static target dates, every downstream task calculates its forecast window automatically from predecessor completion plus defined trade lag.',
          'To reflect real Australian construction calendars, the schedule integrates NSW Government public holidays and the Christmas industry shutdown into WORKDAY() formulas, driving a conditional-formatted 34-week visual Gantt timeline alongside an executive KPI strip.',
        ],
        bullets: [
          'Live Hold-Point Gating: Mandatory sign-off milestones (Approvals Gate, Steel Inspection, Frame, Waterproofing) remain visibly locked until verified.',
          'Compound Delay Testing: Injecting +2 wd wet weather, +2 wd certifier delay, and +1 wd slab-pour rain instantly surfaced a +5 wd net handover variance and identified every affected downstream trade.',
        ],
      },
      {
        heading: '3. Coordination Needs an Owner (The Socio-Technical Lesson)',
        paragraphs: [
          'The biggest insight from testing the Master Project Tracker on a live residential operation wasn’t a spreadsheet formula—it was organisational behaviour. Applying Socio-Technical Systems theory (Trist & Bamforth; Cherns) revealed that a perfectly engineered schedule still stalls when updates rely on one person or approvals funnel through a single decision-maker.',
          'Sustainable project controls require designing with users first: appointing a designated backup approver for routine inspections, agreeing on a 60-second daily supervisor delay format (Activity · Cause · Working Days), and enabling office administration to log compliance certificates directly into the shared register.',
        ],
      },
    ],
    relatedDownload: {
      label: 'Download Sanitised Master Project Tracker Template (.xlsx)',
      href: trackerTemplateXlsx,
      filename: 'Master-Project-Tracker-Starter-Template.xlsx',
    },
  },
  {
    id: 'smart-contracts-australian-construction',
    code: 'NOTE-02 · CONSTRUCTION TECH',
    title: 'Smart Contracts in Australian Construction: Solving the Oracle Problem & SOPA Gap',
    subtitle: 'Key practitioner findings from my UNSW Master’s thesis on why blockchain payment automation hasn’t scaled in Australia—and a realistic 2027–2028 pathway.',
    category: 'Construction Tech & Law',
    date: 'May 2026',
    readTime: '5 min read',
    sourceTag: 'Derived from UNSW Master’s Research Thesis (REST0018)',
    excerpt:
      'Subcontractor payment delays average 60–90 days and disputes cost Australia’s construction sector over A$3B annually. Yet 100% of interviewed practitioners flagged two structural roadblocks holding back smart contracts: legacy system fragmentation and NSW SOPA enforceability.',
    keyTakeaways: [
      'Technical integration (27%) and legal enforceability (27%) jointly represent 54% of adoption constraints, with 100% practitioner consensus.',
      'Construction cannot be purely "trustless": physical progress verification creates a Construction Oracle Problem requiring hybrid human sign-off.',
      'Breaking Institutional Stasis requires parallel movement across SOPA policy clarity, industry templates, Tier-1 payment pilots, and BIM/CostX APIs.',
    ],
    sections: [
      {
        heading: '1. Why Australia’s A$289B Sector Needs Payment Modernisation',
        paragraphs: [
          'Australian construction employs roughly 1.3 million workers and represents 7–11% of national GDP, yet productivity growth has lagged at 0.5–1.3% per year for a decade. Behind headline productivity statistics sits an acute commercial friction: protracted 60–90 day subcontractor payment cycles and more than A$3B spent annually on dispute resolution.',
          'Smart contracts—self-executing digital clauses triggered when pre-agreed milestones are met—have long been promoted as a silver bullet. My Master’s thesis investigated why adoption in Australia remains near zero by conducting structured qualitative interviews with experienced local construction and digital engineering practitioners.',
        ],
      },
      {
        heading: '2. Two Structural Realities: The Oracle Problem & Institutional Stasis',
        paragraphs: [
          'Two themes reached 100% (6/6) consensus across interviewees: integrating smart contracts with fragmented legacy platforms (Revit, Procore, CostX, accounting ERPs) and uncertainty over statutory enforceability under Australia’s Security of Payment Act (SOPA).',
          'Equally important, practitioners highlighted what I term the Construction Oracle Problem. Unlike financial trades, pouring a post-tensioned slab or completing waterproofing cannot be verified purely on-chain—it still requires physical site inspection and quality assurance sign-off. Smart contracts therefore do not remove human trust; they shift trust from post-hoc enforcement toward disciplined site data verification.',
        ],
        bullets: [
          'Institutional Stasis: Tier-2 contractors wait for Tier-1 head contractors to prove ROI, while Tier-1s wait for explicit government statutory recognition.',
          'SOPA Friction: Australian Security of Payment legislation relies on flexible document-based adjudication timelines that clash with immutable, rigidly coded contract triggers.',
        ],
      },
      {
        heading: '3. A Realistic 2027–2028 Phased Implementation Roadmap',
        paragraphs: [
          'Rather than advocating radical "rip-and-replace" blockchain deployments, the thesis proposes a four-tier hybrid roadmap: (1) statutory recognition and public pilots led by Government/NSW Building Commission in 2027, (2) standard hybrid contract templates and upskilling via Engineers Australia and PMI Sydney, (3) targeted Tier-1 contractor pilots limited to verified progress-claim workflows in 2028, and (4) open API middleware bridging BIM and cost-management platforms.',
        ],
      },
    ],
    relatedDownload: {
      label: 'Download Smart Contracts Research Brief (.pdf)',
      href: briefThesisPdf,
      filename: 'Brief-Smart-Contracts-Australian-Construction.pdf',
    },
  },
  {
    id: 'bim-gis-ai-convergence',
    code: 'NOTE-03 · DIGITAL ENGINEERING',
    title: 'BIM, GIS & AI Convergence: Interoperability Lessons from Modern Project Delivery',
    subtitle: 'Practical reflections on IFC translation, coordinate alignment, and where AI tools like Autodesk Forma and computer-vision site tracking fit on real jobsites.',
    category: 'BIM & Digital Delivery',
    date: 'Sep 2025',
    readTime: '4 min read',
    sourceTag: 'Adapted from UNSW Construction Informatics Reflection (90 HD)',
    excerpt:
      'Digital engineering tools deliver extraordinary speed—until a Revit model loses structural elements on GIS import or an AI feasibility study ignores buildability. Here are the interoperability protocols and practical guardrails that make Construction 4.0 actually work.',
    keyTakeaways: [
      'Distinguish technical interoperability (IFC/GeoJSON formats, coordinate transforms, LoD mismatches) from organisational compatibility.',
      'Standardised IFC exchange protocols and middleware (FME) prevent silent geometry and metadata loss between BIM and GIS.',
      'AI platforms accelerate early massing (Autodesk Forma) and site tracking (Buildots/viAct), but engineering accountability remains human.',
    ],
    sections: [
      {
        heading: '1. Interoperability Is Technical; Compatibility Is Organisational',
        paragraphs: [
          'Working hands-on across Revit, Navisworks, CostX, ArcGIS, and Autodesk Forma during UNSW Construction Informatics highlighted a gap that trips up many digital construction rollouts. Even when teams invest in best-in-class platforms, direct file exchanges routinely break down.',
          'Importing proprietary .rvt models directly into GIS environments stripped key structural components like stairs and beams, while reconciling local site-grid BIM coordinates against global georeferenced GIS projections introduced spatial alignment risk. Add Level of Detail (LoD) mismatches—component-rich BIM vs. precinct-scale GIS—and ad-hoc file transfers quickly become error-prone.',
        ],
        bullets: [
          'Standardise on open schemas (IFC / OGC) as controlled exchange intermediaries rather than ad-hoc native exports.',
          'Document coordinate transformation protocols up front and validate every translated layer before downstream analysis.',
          'Use dedicated translation middleware (such as FME) where multi-platform data fidelity is mission-critical.',
        ],
      },
      {
        heading: '2. Evaluating Emerging AI Tools Through a Project Engineer’s Lens',
        paragraphs: [
          'Across early feasibility, site progress tracking, and WHS compliance, AI tools are moving rapidly from research to site operations: Autodesk Forma compresses early environmental and massing studies from weeks to hours; 360° computer-vision platforms like Buildots replace subjective walk-through progress percentages with objective plan-vs-actual comparisons; and vision-based hazard tools like viAct provide continuous PPE and exclusion-zone monitoring.',
          'Yet every one of these platforms shares the same operational boundary: AI outputs are decision-support inputs, not substitutes for engineering verification. Generative layouts still require constructability review, automated progress percentages still require quality sign-off, and site vision systems must balance safety transparency with worker privacy and trust.',
        ],
      },
    ],
    relatedDownload: {
      label: 'Download 3D–7D BIM Executive Brief (.pdf)',
      href: briefBimPdf,
      filename: 'Brief-BIM-3D-to-7D-Informatics.pdf',
    },
  },
]
