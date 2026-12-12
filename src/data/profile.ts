import resumePdfUrl from '../assets/downloads/Vidhyasagar_Vijayaraj_Resume.pdf'
import portraitImageUrl from '../assets/images/profile.jpg'

export interface ExperienceItem {
  id: string;
  role: string;
  organisation: string;
  location: string;
  period: string;
  projectScale?: string;
  badge: string;
  summary: string;
  highlights: {
    label: string;
    detail: string;
  }[];
  tools: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
  highlight: string;
  distinctions?: {
    code: string;
    course: string;
    mark: number;
    grade: string;
  }[];
}

export interface LeadershipItem {
  role: string;
  organisation: string;
  period: string;
  impact: string;
}

export interface ReferenceItem {
  name: string;
  title: string;
  organisation: string;
  note: string;
}

export const PROFILE = {
  fullName: 'Vidhyasagar Vijayaraj',
  initials: 'VV',
  credentialsSuffix: 'CAPM®',
  headline: 'Delivering Construction Projects with Engineering Discipline & Commercial Clarity.',
  subheadline:
    'Civil Engineer and UNSW Sydney Master of Construction Project Management & Property Development graduate combining AUD 35M multi-residential delivery with hands-on Australian site coordination, 3D–7D BIM, and project controls.',
  location: 'Sydney, NSW, Australia',
  email: 'Vidhyasagarvijayaraj@gmail.com',
  phoneDisplay: '+61 421 069 414',
  phoneHref: '+61421069414',
  linkedinUrl: 'https://www.linkedin.com/in/vidhyasagar-vijayaraj/',
  linkedinLabel: 'linkedin.com/in/vidhyasagar-vijayaraj',
  resumePdfUrl,
  resumeFilename: 'Vidhyasagar_Vijayaraj_Resume.pdf',
  portraitImageUrl,
  // Optional: paste your Formspree endpoint (e.g. "https://formspree.io/f/yourid") for instant web form delivery.
  // When left empty, the Contact form seamlessly composes a pre-filled email via mailto.
  formspreeEndpoint: '',
  targetRoles: [
    'Project Coordinator',
    'Project Engineer',
    'Assistant Project Manager',
    'Development Coordinator',
  ],
  workRights: {
    visa: 'Temporary Graduate Visa (Subclass 485)',
    status: 'Full-Time, Unrestricted Work Rights until 2030',
    shortBadge: 'Subclass 485 · Unrestricted to 2030',
  },
  heroMetrics: [
    { value: 'AUD 35M', label: 'Multi-Res Project Delivered', accent: 'amber' as const },
    { value: '79.75 WAM', label: 'UNSW · 5 High Distinctions', accent: 'blue' as const },
    { value: '90 HD', label: '3D–7D BIM Informatics', accent: 'blue' as const },
    { value: 'CAPM®', label: 'PMI Certified · NSW White Card', accent: 'amber' as const },
  ],
  certifications: [
    {
      name: 'Certified Associate in Project Management (CAPM®)',
      issuer: 'Project Management Institute (PMI)',
      detail: 'Issued Oct 2025',
      highlight: true,
    },
    {
      name: 'NSW Construction Induction (White Card)',
      issuer: 'SafeWork NSW',
      detail: 'Active · Site Ready',
      highlight: false,
    },
    {
      name: 'NSW Full Driver Licence',
      issuer: 'Transport for NSW',
      detail: 'Site-to-Site Mobility',
      highlight: false,
    },
    {
      name: 'Subclass 485 Full-Time Work Rights',
      issuer: 'Australian Government',
      detail: 'Unrestricted until 2030',
      highlight: true,
    },
  ],
  skillGroups: [
    {
      title: 'Project Controls & Scheduling',
      code: 'CTRL-01',
      skills: [
        'Planning & Scheduling',
        'Work Breakdown Structure (WBS)',
        'Critical Path Method (CPM)',
        'Baseline & Forecast Tracking',
        'Hold-Point Quality Control',
        'Delay & Variance Analysis',
      ],
    },
    {
      title: 'Contract & Commercial Delivery',
      code: 'COMM-02',
      skills: [
        'Document Control & Registers',
        'RFI Management & Constructability',
        'Progress Claims & Variations',
        'Cost Reporting & BoQ',
        'Contract Administration',
        'Feasibility & DCF Modelling',
      ],
    },
    {
      title: 'Engineering & Digital Software',
      code: 'TECH-03',
      skills: [
        'MS Project',
        'Procore',
        'Primavera P6',
        'CostX (5D BoQ)',
        'Autodesk Revit & Navisworks',
        'AutoCAD & Advanced Excel',
      ],
    },
  ],
  education: [
    {
      degree: 'Master of Construction Project Management & Property Development',
      institution: 'University of New South Wales (UNSW)',
      location: 'Sydney, Australia',
      period: '2024 – Dec 2026',
      highlight: 'WAM 79.75 (Distinction) · 5 High Distinctions · Construction Project Management Specialisation',
      distinctions: [
        { code: 'CONS0005', course: 'Construction Informatics (3D–7D BIM)', mark: 90, grade: 'HD' },
        { code: 'CONS0009', course: 'Construction Planning & Control', mark: 86, grade: 'HD' },
        { code: 'REST0004', course: 'Property Investment & Finance', mark: 86, grade: 'HD' },
        { code: 'CONS0010', course: 'Construction Contract Administration', mark: 85, grade: 'HD' },
        { code: 'REST0005', course: 'Property Valuation', mark: 85, grade: 'HD' },
      ],
    },
    {
      degree: 'Bachelor of Civil Engineering',
      institution: 'National Institute of Technology Tiruchirappalli (NIT Trichy)',
      location: 'Tamil Nadu, India',
      period: '2018 – 2022',
      highlight: 'Premier Indian Institute of National Importance · Structural, Civil & Infrastructure Foundations',
    },
  ] as EducationItem[],
  experience: [
    {
      id: 'dream-craft',
      role: 'Project Coordinator (Part-Time & UNSW FADA6700 Placement)',
      organisation: 'Dream Craft Construction',
      location: 'Sydney, NSW',
      period: 'Sep 2026 – Present',
      projectScale: 'NSW Residential Delivery',
      badge: 'CURRENT · AUSTRALIA',
      summary:
        'Supporting live residential construction operations across Sydney—combining daily trade coordination and NSW safety compliance with the design of a standardised Master Project Tracker for scheduling and hold-point control.',
      highlights: [
        {
          label: 'Site Coordination & Logistics',
          detail:
            'Liaise daily with site supervisors, subcontractors, certifiers, and clients to sequence site activities, coordinate deliveries, and maintain build momentum.',
        },
        {
          label: 'Master Project Tracker System',
          detail:
            'Engineered a 66+ task dynamic Master Project Tracker integrating predecessor-driven forecasting, NSW public holiday/shutdown logic, statutory hold-point sign-offs, and a 34-week Gantt schedule.',
        },
        {
          label: 'Safety & NSW Compliance',
          detail:
            'Manage subcontractor onboarding, site inductions, and Safe Work Method Statements (SWMS) aligned with SafeWork NSW construction standards.',
        },
        {
          label: 'Project Administration',
          detail:
            'Maintain structured project registers, inspection schedules, and compliance documentation to streamline handover reporting.',
        },
      ],
      tools: ['MS Excel (WORKDAY Forecasting)', 'SWMS & Inductions', 'Hold-Point Registers', 'Site Logistics'],
    },
    {
      id: 'total-environment',
      role: 'Project Engineer',
      organisation: 'Total Environment',
      location: 'India',
      period: 'Jul 2022 – Jul 2024',
      projectScale: 'AUD 35M Multi-Residential',
      badge: '2 YEARS · FULL-TIME',
      summary:
        'Delivered day-to-day field engineering, consultant coordination, commercial administration, and site civil infrastructure across a high-spec AUD 35M multi-residential development.',
      highlights: [
        {
          label: 'Stakeholder & Consultant Liaison',
          detail:
            'Coordinated daily between on-site construction teams and external architectural/structural consultants to resolve build queries and maintain design compliance.',
        },
        {
          label: 'Constructability & RFI Control',
          detail:
            'Reviewed design documentation ahead of execution to surface clashes early and maintained structured RFI logs to prevent costly site rework.',
        },
        {
          label: 'Contract Administration & Cost Reporting',
          detail:
            'Assisted in assessing subcontractor progress claims and variations, ensuring accurate cost verification and strict adherence to project budgets.',
        },
        {
          label: 'Civil Works & Infrastructure Leadership',
          detail:
            'Ideated and led the installation of precast water supply trenches and project road works to design specification and civil engineering standards.',
        },
      ],
      tools: ['AutoCAD', 'RFI & Drawing Control', 'Progress Claims & Variations', 'Precast Civil Works'],
    },
  ] as ExperienceItem[],
  leadership: [
    {
      role: 'Active Member',
      organisation: 'Project Management Institute Sydney Chapter (PMISC)',
      period: 'Jul 2025 – Present',
      impact:
        'Engage regularly with Sydney project directors and practitioners on Australian infrastructure delivery, governance, and modern project controls.',
    },
    {
      role: 'President',
      organisation: 'Task Force — NIT Trichy',
      period: 'Jun 2020 – May 2022',
      impact:
        'Led NIT Trichy’s largest student-run social organisation, directing a 60+ member team to execute 10+ campus infrastructure and student welfare initiatives annually.',
    },
    {
      role: 'Operations Volunteer',
      organisation: 'TCS Sydney Marathon',
      period: 'Sep 2024',
      impact:
        'Coordinated rapid logistics and crowd-flow operations at a high-volume runner hydration station during Sydney’s flagship international marathon.',
    },
  ] as LeadershipItem[],
  references: [
    {
      name: 'Olufemi T. Ogunsiji',
      title: 'Associate Director',
      organisation: 'PMI Sydney Chapter, Australia',
      note: 'Contact details available upon request',
    },
    {
      name: 'Deepak Prabhakara',
      title: 'Assistant General Manager',
      organisation: 'Total Environment, India',
      note: 'Contact details available upon request',
    },
  ] as ReferenceItem[],
}
