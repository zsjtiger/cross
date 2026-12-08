import type {
  AiStage,
  CaseStudyItem,
  MultiDeviceItem,
  NavMegaCategory,
  NewsItem,
  OperationalChainStep,
  PharmaClient,
  PlatformCapabilityItem,
  ResourceItem,
  VisitPrepDimension,
  HeroSlide,
} from "./site-content";

export const BRAND_INFO_EN = {
  companyCn: "CrossNow",
  companyEn: "CrossNow",
  legalEntity: "Beijing CrossNow Technology Co., Ltd.",
  founded: "March 2022",
  firstRelease: "September 2023",
  missionTitle:
    "Empowering Clinically Valuable Therapies with AI, Elevating Leading Pharma Enterprises",
  missionSub: "Great medicines deserve to be seen. Patients cannot wait.",
  missionDesc:
    "CrossNow builds the AI CRM and Agentic AI platform tailored for life sciences, connecting medical evidence with commercial execution for high-value clinical pipelines.",
  address: "Suite 910, Guozun Yingdi Center, 28 Xiaoyun Road, Chaoyang District, Beijing",
  phone: "+86 185-3182-9771",
  email: "Service@crossnow.cn",
  icpPrimary: "京ICP备2022016206号-1",
  icpSecondary: "京ICP备2022016206号-5",
  icpUrl: "https://beian.miit.gov.cn/",
};

export const TOP_MEGA_MENU_EN: NavMegaCategory[] = [
  {
    id: "ai-suite",
    label: "CrossNow Platform",
    heading: "Enterprise Business Applications & Agentic AI Platform",
    summary:
      "Build, run, and continuously adapt enterprise applications with SmartBuilder and dual-engine Ontology + MCP agents.",
    items: [
      {
        title: "Core Foundation & Multi-Device Access",
        desc: "Models, business ontology, RecordType, 3-layer permissions & PC/Tablet/Mobile sync",
        href: "/crossnow#foundation",
      },
      {
        title: "SmartBuilder Visual Configuration",
        desc: "Visually configure models, layouts, action buttons, automation & environment migration",
        href: "/crossnow#smartbuilder",
      },
      {
        title: "Agentic AI: Ontology & MCP Calls",
        desc: "Invoke AI from business buttons combining CRM ontology and external MCP tools",
        href: "/crossnow#agentic-ai",
      },
      {
        title: "Use Case: AI Visit Prep Checklist",
        desc: "Synthesize meetings, call history & knowledge base into a 6-dimension editable brief",
        href: "/crossnow#visit-prep-demo",
      },
    ],
  },
  {
    id: "zhuoying-crm",
    label: "Zoyine CRM",
    heading: "Intelligent Commercial Operations CRM for Pharma",
    summary:
      "Tailored for primary care, oncology, and specialty therapies with 6 role workbenches and 12 core business domains.",
    items: [
      {
        title: "Zoyine CRM Overview",
        desc: "Dedicated desktop and mobile workbenches across 6 commercial roles",
        href: "/zhuoying",
      },
      {
        title: "12 Core Business Domains",
        desc: "Organization, territory, accounts, targets, calls, sales, access & approvals",
        href: "/zhuoying#domains",
      },
      {
        title: "Unified Portal Authentication",
        desc: "Native integration with WeCom, DingTalk, Feishu, and Enterprise SSO",
        href: "/zhuoying#portals",
      },
      {
        title: "AI Copilot 'XiaoXia'",
        desc: "Embedded copilot for pre-call medical prep, voice notes, and coaching insights",
        href: "/zhuoying#ai-assistant",
      },
    ],
  },
  {
    id: "access-data",
    label: "Market Access & Master Data",
    heading: "End-to-End Commercial Loop from Access to Growth",
    summary:
      "Unify hospital, HCP, and territory master data across offensive hospital listing and defensive retention tracks.",
    items: [
      {
        title: "Hospital Listing & Access Management",
        desc: "Track pre-access screening, dossier readiness, formulary approval & ramp-up",
        href: "/solutions#access",
      },
      {
        title: "Hospital & HCP Master Data",
        desc: "Unified hospital potential scoring, HCP tiering, and academic profiling",
        href: "/solutions#master-data",
      },
      {
        title: "5-Step Commercial Execution Loop",
        desc: "Strategy, stage milestones, dual fronts, cross-role synergy & AI capabilities",
        href: "/solutions#chain",
      },
    ],
  },
  {
    id: "medical-bi",
    label: "Medical Evidence & BI Insights",
    heading: "Compliant Scientific Engagement & Data-Driven Decisions",
    summary:
      "Unify compliant medical events, resource allocation, and BI dashboards for high-value clinical pipelines.",
    items: [
      {
        title: "Governed Ask-Data (JanusAI)",
        desc: "Unified semantic metrics with deterministic row/column RBAC across 20 sources",
        href: "/governed-ask-data",
      },
      {
        title: "Medical Evidence & Compliant Events",
        desc: "End-to-end academic event compliance, budget oversight & audit trails",
        href: "/solutions#medical",
      },
      {
        title: "BI Analytics & Executive Cockpit",
        desc: "SFE funnel reviews, regional potential heatmaps & leadership decision support",
        href: "/solutions#bi",
      },
      {
        title: "500+ Open Enterprise APIs",
        desc: "Seamless connectivity with ERP, channel sell-out feeds & compliance systems",
        href: "/crossnow#architecture",
      },
    ],
  },
];

export const HERO_SLIDES_EN: HeroSlide[] = [
  {
    id: "ai-platform",
    eyebrow: "CROSSNOW · INTELLIGENT OPERATING PLATFORM FOR PHARMA",
    title: "Empowering Clinically Valuable Therapies with AI",
    subtitle: "Great medicines deserve to be seen. Patients cannot wait.",
    description:
      "CrossNow delivers an AI CRM and Agentic AI platform designed for life sciences, elevating medical evidence and commercial execution.",
    primaryCtaLabel: "Book a Live Demo",
    primaryCtaAction: "consult",
    secondaryCtaLabel: "Explore CrossNow Platform",
    secondaryCtaHref: "/crossnow",
    variant: "ai-platform",
  },
  {
    id: "zhuoying-crm",
    eyebrow: "ZOYINE CRM · INTELLIGENT COMMERCIAL OPERATIONS",
    title: "6 Commercial Role Workbenches Across 12 Core Domains",
    subtitle: "Monthly product iterations since September 2023",
    description:
      "Built for real-world pharma workflows across primary care and oncology, with embedded AI copilot and WeCom, DingTalk & Feishu integration.",
    primaryCtaLabel: "Explore Zoyine CRM",
    primaryCtaAction: "link",
    primaryCtaHref: "/zhuoying",
    secondaryCtaLabel: "Book a Live Demo",
    secondaryCtaHref: "/contact",
    variant: "zhuoying-crm",
  },
  {
    id: "agent-era",
    eyebrow: "AI TO AGENT ERA · DUAL-AGENT COLLABORATION",
    title: "Returning to Scientific Value Between Pharma and HCPs",
    subtitle: "Authorized, compliant intelligent engagement powered by Ontology & MCP",
    description:
      "From field rep productivity to Agentic AI workflows via 500+ open APIs and 100+ life-science MCP tools.",
    primaryCtaLabel: "View AI Architecture",
    primaryCtaAction: "link",
    primaryCtaHref: "/crossnow#ai-evolution",
    secondaryCtaLabel: "Explore Solutions",
    secondaryCtaHref: "/solutions",
    variant: "agent-era",
  },
];

export const AI_PLATFORM_CARDS_EN = [
  {
    id: "ontology-foundation",
    title: "Models & Business Ontology",
    description:
      "Create and extend Account, Call, Meeting, and Follow-up models with RecordType layouts and Model/Row/Column permissions.",
    href: "/crossnow#foundation",
  },
  {
    id: "smartbuilder",
    title: "SmartBuilder Visual Studio",
    description:
      "Visually configure app menus, fields, page tabs, business action buttons, automated approvals, and cross-environment migration.",
    href: "/crossnow#smartbuilder",
  },
  {
    id: "agentic-dual-engine",
    title: "Dual-Engine Agentic AI",
    description:
      "Combine Business Ontology calls and external MCP tool calls within one task to unify CRM records and enterprise knowledge.",
    href: "/crossnow#agentic-ai",
  },
  {
    id: "action-button-prep",
    title: "Action-Button Structured Briefs",
    description:
      "Click buttons like 'Generate Visit Prep' or 'Extract Meeting Tasks' for 6-dimension editable suggestions ready to review.",
    href: "/crossnow#visit-prep-demo",
  },
];

export const AI_EVOLUTION_STAGES_EN: AiStage[] = [
  {
    id: "saas-crm",
    stageTag: "Stage 1",
    title: "SaaS CRM Foundation",
    subtitle: "Data & Compliance Backbone · Call Tracking & Governance",
    badge: "Data Foundation",
    flowNodes: [
      { label: "Field Rep", role: "Visit Planning & Calls" },
      { label: "SaaS CRM", role: "Compliant Audit Trail" },
      { label: "Physician (HCP)", role: "Tiered Profile Assets" },
    ],
    description:
      "Digitize hospital master data, physician profiles, calls, and scientific events to build a unified, compliant data foundation.",
  },
  {
    id: "ai-assist",
    stageTag: "Stage 2",
    title: "AI-Assisted Workflows",
    subtitle: "Rep Copilot · Automated Medical Brief Generation",
    badge: "Productivity Leap",
    flowNodes: [
      { label: "Field Rep", role: "Human-AI Collaboration" },
      { label: "AI Copilot", role: "Medical Knowledge Prep" },
      { label: "Physician (HCP)", role: "Tailored Scientific Brief" },
    ],
    description:
      "Leverage enterprise medical knowledge bases and customer context to prepare tailored clinical literature summaries and visit agendas.",
  },
  {
    id: "ai-to-agent",
    stageTag: "Stage 3",
    title: "AI to Agent Collaboration",
    subtitle: "Enterprise Agent ↔ HCP Agent Compliant Synergy (A2A)",
    badge: "Intelligent Loop",
    flowNodes: [
      { label: "Enterprise Agent", role: "Rep Supervision & Prep" },
      { label: "A2A Protocol", role: "Authorized Exchange" },
      { label: "HCP Agent", role: "Clinical Side Response" },
    ],
    description:
      "Enable Enterprise Agents and HCP Agents to coordinate medical evidence Q&A, meeting follow-ups, and compliant outreach.",
  },
];

export const AI_KPI_STRIP_EN = [
  {
    value: "500+",
    label: "Open enterprise REST APIs seamlessly connecting ERP, channel sell-out, and approval workflows",
  },
  {
    value: "100+",
    label: "Pharma-ready MCP tools enabling multi-model routing and low-cost agent orchestration",
  },
  {
    value: "12",
    label: "Core business domains covering primary care, specialty, oncology, and innovative pipelines",
  },
];

export const WHY_STATS_SLIDES_EN = [
  [
    {
      value: "2022",
      suffix: "Founded",
      desc: "Established in Beijing by life-sciences veterans dedicated to pharma commercialization",
    },
    {
      value: "Monthly",
      suffix: "Releases",
      desc: "Continuous monthly product updates since September 2023 in high-compliance pharma environments",
    },
    {
      value: "11+",
      suffix: "Pharma Leaders",
      desc: "Trusted by multinational innovators and leading domestic biopharma enterprises",
    },
    {
      value: "6",
      suffix: "Role Workbenches",
      desc: "Purpose-built for Reps, DSMs, RSMs, SFE Ops, Executives, and System Admins",
    },
  ],
  [
    {
      value: "12",
      suffix: "Core Domains",
      desc: "Unified org, territory, accounts, targets, calls, sales, hospital potential, access & approvals",
    },
    {
      value: "500+",
      suffix: "Open APIs",
      desc: "Deeply integrated with WeCom, DingTalk, Feishu, and enterprise SSO portals",
    },
    {
      value: "100+",
      suffix: "MCP Tools",
      desc: "Ready-to-use agent toolkits lowering the barrier to enterprise pharma AI adoption",
    },
    {
      value: "100%",
      suffix: "Audit Trail",
      desc: "Strict adherence to pharmaceutical compliance, consent, and multi-tier access control",
    },
  ],
];

export const VALUE_PILLARS_EN = [
  {
    id: "clinical-mission",
    title: "Focused on High-Value Pipelines",
    description:
      "Guided by our mission that great medicines should never be buried, we accelerate clinically meaningful therapies to physicians and patients.",
  },
  {
    id: "pharma-native",
    title: "Built by Life-Science Veterans",
    description:
      "Founded by seasoned industry practitioners who understand the nuances of primary care scale and oncology precision access.",
  },
  {
    id: "ai-crm-fusion",
    title: "Native AI CRM & Agent Fusion",
    description:
      "Far beyond static forms—embedding LLM workflows, MCP toolchains, and business ontology directly into daily commercial buttons.",
  },
  {
    id: "compliance-first",
    title: "Pharma-Grade Compliance First",
    description:
      "Model, row, and column-level permissions alongside full approval audit trails safeguard every commercial and medical interaction.",
  },
];

export const PRACTICE_PILLARS_EN = [
  {
    title: "Commercial Data Foundation",
    description:
      "Unify master data, hospital potential scoring, and call/event histories into trusted cross-functional enterprise assets.",
  },
  {
    title: "AI Copilot & Multi-Agent Synergy",
    description:
      "Streamline medical evidence synthesis and pre-call prep while accelerating cross-team execution through enterprise agents.",
  },
  {
    title: "Authorized Scientific Outreach",
    description:
      "Deliver high-quality, compliant academic communication between pharma teams and HCPs under explicit authorization.",
  },
];

export const SOLUTIONS_LIST_EN = [
  {
    id: "zoyine-crm",
    title: "Zoyine AI CRM",
    description:
      "Next-generation pharma CRM spanning 6 role workbenches and 12 business domains with WeCom, DingTalk & Feishu integration.",
    href: "/zhuoying",
    iconKey: "crm",
  },
  {
    id: "access",
    title: "Market Access & Hospital Listing",
    description:
      "Track pre-access screening, formulary dossier readiness, approval milestones, and post-listing volume ramp-up end to end.",
    href: "/solutions#access",
    iconKey: "access",
  },
  {
    id: "master-data",
    title: "Master Data & HCP Insights",
    description:
      "Standardize hospital hierarchies, potential tiers, and physician segmentation to eliminate cross-department data silos.",
    href: "/solutions#master-data",
    iconKey: "data",
  },
  {
    id: "medical",
    title: "Medical Evidence & Compliant Events",
    description:
      "Connect clinical knowledge bases with academic symposium workflows, budget governance, and complete compliance records.",
    href: "/solutions#medical",
    iconKey: "medical",
  },
  {
    id: "bi",
    title: "BI Analytics & Executive Cockpit",
    description:
      "Combine internal call/event metrics with channel sell-out flows in live dashboards for agile SFE and leadership decisions.",
    href: "/solutions#bi",
    iconKey: "bi",
  },
  {
    id: "governed-ask-data",
    title: "Governed Ask-Data (JanusAI)",
    description:
      "One data table, per-user access. Codify certified metrics and row/column permissions in one semantic layer across 20 native data sources with full audit lineage.",
    href: "/governed-ask-data",
    iconKey: "ask-data",
  },
];

export const OPERATIONAL_CHAIN_STEPS_EN: OperationalChainStep[] = [
  {
    id: "strategy",
    num: "01",
    title: "Market Strategy",
    subtitle: "Identify opportunities, focus resources, shape targeting",
    badge: "Focused Targeting · Access Velocity",
    highlights: [
      "Potential & accessibility tiered lists for high-value hospitals and departments",
      "Regional opportunity sizing to dynamically allocate medical and commercial teams",
      "Tiered coverage strategy balancing flagship access and broad market reach",
    ],
  },
  {
    id: "phases",
    num: "02",
    title: "Stage Milestones",
    subtitle: "Standardized gate control across the hospital lifecycle",
    badge: "Pre-Listing to Sustained Growth",
    highlights: [
      "1. Pre-Access: Target hospital screening and readiness inventory",
      "2. Pre-Listing: Formulary dossier preparation and cross-team checks",
      "3. Ramp-Up: Submission, review, and pharmacy committee resolution tracking",
      "4. Sustained Growth: Sell-out reconciliation and key-account retention",
    ],
  },
  {
    id: "fronts",
    num: "03",
    title: "Dual Battlefronts",
    subtitle: "Balance new hospital wins with incumbent volume protection",
    badge: "Offense & Defense · Full Audit",
    highlights: [
      "Offense · New Access: Target accurately and accelerate hospital onboarding",
      "Defense · Volume Retention: Protect flagship shares and steady growth",
      "HCP Insights: Continuous academic engagement with full compliance logs",
    ],
  },
  {
    id: "roles",
    num: "04",
    title: "Role Synergy",
    subtitle: "Cross-functional teams aligned on one shared data spine",
    badge: "Zero Silos · Real-Time Sync",
    highlights: [
      "Reps & DSMs: Field calls, scientific messaging, and coaching execution",
      "KA Managers: Key hospital listing campaigns and safety governance",
      "Marketing & Medical: Access dossiers and up-to-date clinical evidence",
      "Commercial & Ops: Inventory tracking, funnel reviews, and SFE tuning",
    ],
  },
  {
    id: "system",
    num: "05",
    title: "Platform Capabilities",
    subtitle: "Digital backbone and continuous Agentic AI evolution",
    badge: "Data Assets + AI Loop",
    highlights: [
      "CRM & Data Assets: Target imports, account records, quota & tier management",
      "Unified Foundation: Structured hospital, HCP, tagging, and flow metrics",
      "Task & Workflow Sync: Cross-role follow-ups and event budget approvals",
      "AI & BI Intelligence: Agentic prep checklists plus executive BI cockpits",
    ],
  },
];

export const CASE_STUDIES_EN: CaseStudyItem[] = [
  {
    id: "oncology-access",
    company: "Oncology Pipelines · Closed-Loop Hospital Access",
    subtitle: "End-to-end digital acceleration from screening to formulary listing",
    description:
      "To solve long hospital listing cycles and cross-team dossier friction for oncology therapies, CrossNow unifies pre-access screening, dossier checklists, committee approvals, and post-listing ramp-up for KA, Medical, and Marketing teams.",
    variant: "oncology-access",
    tags: ["Zoyine CRM", "Market Access", "Dual-Front Execution"],
    outcomes: [
      "Visualized listing funnel tracking",
      "Cross-team dossier readiness",
      "Account-level retention reviews",
    ],
  },
  {
    id: "commercial-crm",
    company: "MNC & Domestic Biopharma · Next-Gen AI CRM Rollout",
    subtitle: "Seamless mobile ecosystem & multi-pipeline adaptability",
    description:
      "Integrating directly with WeCom, DingTalk, Feishu, and SSO portals, CrossNow supports both primary care breadth and specialty depth through 6 role workbenches and embedded AI Copilot 'XiaoXia'.",
    variant: "commercial-crm",
    tags: ["Zoyine CRM", "AI Copilot XiaoXia", "Unified Portal SSO"],
    outcomes: [
      "6 role-based workbenches",
      "12 out-of-the-box modules",
      "WeCom / DingTalk / Feishu native",
    ],
  },
  {
    id: "sfe-masterdata",
    company: "Commercial Ops & SFE · Unified Master Data & BI",
    subtitle: "Eliminating silos across hospital, HCP, and territory metrics",
    description:
      "Standardize hospital potential scoring, HCP tiering, and academic tags alongside live BI dashboards tracking regional potential, listing conversion funnels, and commercial ROI.",
    variant: "sfe-masterdata",
    tags: ["Master Data Service", "BI Analytics Cockpit", "500+ Open APIs"],
    outcomes: [
      "Unified hospital & HCP master data",
      "Agile territory realignment",
      "Real-time executive drill-downs",
    ],
  },
  {
    id: "medical-agent",
    company: "Medical & Commercial Synergy · Dual-Agent Exploration",
    subtitle: "Advancing toward authorized AI-to-Agent medical engagement",
    description:
      "Powered by 100+ pharma MCP tools and low-cost domain model routing, Enterprise Agents help reps synthesize approved medical briefs while enabling authorized, compliant physician agent support.",
    variant: "medical-agent",
    tags: ["CrossNow Agentic AI", "100+ MCP Tools", "Authorized A2A"],
    outcomes: [
      "Evidence-based brief synthesis",
      "Automated pre-call compliance check",
      "Multi-model enterprise routing",
    ],
  },
];

export const FEATURED_RESOURCE_EN: ResourceItem = {
  id: "whitepaper-2026",
  category: "Whitepaper",
  title: "From SaaS CRM to AI to Agent: Commercializing High-Value Clinical Pipelines",
  date: "2026 · Special Edition",
  summary:
    "A practical framework covering the three stages from compliant CRM data foundations to SmartBuilder agility and Ontology + MCP Agentic AI.",
  highlights: [
    "Stage 1 to Stage 3 roadmap: SaaS CRM → AI Copilot → Agentic AI synergy",
    "Complete 5-step commercial loop from targeting to hospital retention",
    "Enterprise governance checklist for Ontology, MCP tools & 3-layer permissions",
  ],
};

export const RESOURCE_CARDS_EN: ResourceItem[] = [
  {
    id: "res-zhuoying-manual",
    category: "Product Guide",
    title: "Zoyine CRM: 6 Role Workbenches & 12 Core Domains Panorama",
    summary:
      "Explore tailored workflows for Reps, DSMs, RSMs, SFE Ops, Executives, and Admins across desktop and mobile.",
    highlights: [
      "12 core domains: org, territory, accounts, calls, sales, access & approvals",
      "Rapid configuration for primary care, oncology, and rare disease lines",
      "Native WeCom, DingTalk, Feishu, and SSO authentication guide",
    ],
  },
  {
    id: "res-access-playbook",
    category: "Playbook",
    title: "Dual-Front Market Access & Hospital Potential Tiering Guide",
    summary:
      "Best practices for KA and commercial leaders on pre-access inventory, dossier readiness, and volume retention.",
    highlights: [
      "Dual-front KPI frameworks for new listings and incumbent protection",
      "Cross-role handoffs across KA, Medical, Marketing, and Commercial teams",
      "Dynamic hospital potential scoring and target list governance",
    ],
    isWarmTag: true,
  },
  {
    id: "res-ai-mcp",
    category: "Architecture",
    title: "CrossNow SmartBuilder, Business Ontology & MCP Architecture Brief",
    summary:
      "Technical overview for pharma IT teams covering SmartBuilder configuration, 500+ REST APIs, and 100+ MCP tools.",
    highlights: [
      "Business Ontology graph connecting Accounts, Visits, Meetings, and Follow-ups",
      "Model, Row, and Column-level permissions with full auditability",
      "Cross-environment SmartBuilder config export from test to production",
    ],
  },
  {
    id: "res-aws-saas",
    category: "Cloud SaaS",
    title: "CrossNow CRM Deployment & Compliance on AWS China Marketplace",
    summary:
      "Learn how multinational and domestic biopharma deploy CrossNow SaaS rapidly with standardized cloud compliance.",
    highlights: [
      "Flexible monthly, 12-month, and 24-month enterprise SaaS subscriptions",
      "Tenant isolation, encrypted storage, and local cloud compliance",
      "Dedicated implementation consulting and continuous monthly iterations",
    ],
    isWarmTag: true,
  },
];

export const NEWS_LIST_EN: NewsItem[] = [
  {
    id: "news-agent-suite",
    date: "2026-03",
    category: "Product Release",
    title: "CrossNow Platform Adds SmartBuilder & Dual-Engine Ontology + MCP Agents",
    summary:
      "Enterprise admins can now visually configure models, RecordTypes, and action buttons that trigger agents combining CRM ontology with external MCP tools.",
    highlights: [
      "Bind 'Generate Visit Prep' and 'Extract Meeting Tasks' directly to form buttons",
      "Synthesize historical call/meeting records with enterprise knowledge bases",
      "Output 6-dimension checklists ready for rep review and inline field editing",
    ],
  },
  {
    id: "news-monthly-iteration",
    date: "2025-11",
    category: "Milestone",
    title: "Continuous Monthly Releases Since Sept 2023 Across Leading Pharma Teams",
    summary:
      "Refined alongside more than a dozen multinational and domestic biopharma leaders across primary care, specialty, and oncology pipelines.",
    highlights: [
      "Trusted by leading innovators including Pfizer, Servier, Hengrui, and CR Double-Crane",
      "Enhanced hospital access pipelines, event compliance controls, and voice AI notes",
      "Expanded open ecosystem to 500+ enterprise APIs for rapid ERP/data integration",
    ],
  },
  {
    id: "news-zoyine-portals",
    date: "2025-06",
    category: "Ecosystem",
    title: "Deep WeCom, DingTalk & Feishu Unified Portal Integration in Zoyine CRM",
    summary:
      "Eliminate app switching for field medical and sales teams with real-time org sync, SSO login, and actionable mobile notifications.",
    highlights: [
      "Open visit records directly from unread mobile notification links",
      "Instant manager approval cards inside WeCom, DingTalk, and Feishu",
      "Multi-business-unit row and column isolation for enterprise security",
    ],
  },
];

export const VERIFIED_CLIENTS_EN: PharmaClient[] = [
  { name: "CR Double-Crane", enName: "华润双鹤", category: "Major Pharma Group" },
  { name: "Huadong Medicine", enName: "华东医药", category: "Integrated Biopharma" },
  { name: "Servier", enName: "施维雅", category: "Global Pharma Innovator" },
  { name: "Pfizer", enName: "辉瑞", category: "Global Biopharmaceuticals" },
  { name: "Hengrui Pharma", enName: "恒瑞医药", category: "Innovative Oncology Leader" },
  { name: "SinoCellTech", enName: "神州细胞", category: "Biologics & R&D" },
  { name: "Lupeng Pharma", enName: "麓鹏制药", category: "Oncology Biotech" },
  { name: "SPH Keyuan", enName: "上海医药（科园）", category: "Commercial & Healthcare" },
  { name: "Allergan", enName: "艾尔建", category: "Specialty Aesthetics & Pharma" },
  { name: "Fosun Kairos", enName: "复星凯瑞", category: "Cell Immunotherapy" },
  { name: "Teva", enName: "梯瓦", category: "Global Specialty & Generics" },
];

export const ZOYINE_ROLE_WORKBENCHES_EN = [
  {
    id: "rep",
    role: "Field Rep",
    tagline: "Focused scientific calls and high-value physician engagement",
    capabilities: [
      "Smart call routing and tiered target hospital/HCP prioritization",
      "AI Copilot 'XiaoXia' prepares clinical evidence points prior to visits",
      "Voice-to-structured call notes and instant follow-up task capture",
      "Mobile event requests and real-time hospital listing updates",
    ],
  },
  {
    id: "dsm",
    role: "District Manager (DSM)",
    tagline: "Team coaching, field ride-alongs, and agile compliance approvals",
    capabilities: [
      "Track district target coverage, call frequency, and compliance KPIs",
      "Structured field coaching evaluations with historical growth tracking",
      "Mobile approvals for event budgets, hospital listings, and account edits",
      "Spot access bottlenecks early and coordinate Medical / KA support",
    ],
  },
  {
    id: "rsm",
    role: "Regional Manager (RSM)",
    tagline: "Regional offense/defense oversight and resource orchestration",
    capabilities: [
      "Cross-province hospital access funnel comparison and volume pacing",
      "Balance offensive new hospital listings with defensive share protection",
      "Monitor regional medical event ROI and compliance boundaries",
      "Align KA, Medical, and Commercial teams on unified strategic campaigns",
    ],
  },
  {
    id: "sfe",
    role: "SFE / Commercial Ops",
    tagline: "Precision territory mapping, master data governance & strategy execution",
    capabilities: [
      "Hospital potential scoring models and multi-dimensional HCP tiering",
      "Visual territory alignment, quota allocation, and KPI calculation",
      "Execution funnel diagnostics across access and medical initiatives",
      "500+ open APIs connecting sell-out flows, master data, and ERP",
    ],
  },
  {
    id: "exec",
    role: "Executive Leadership",
    tagline: "Enterprise BI cockpit for high-value clinical pipeline decisions",
    capabilities: [
      "Drill down into national sales, pipeline velocity, and hospital access",
      "Quantify how medical evidence engagement drives core hospital ramp-up",
      "Capture frontline scientific feedback to refine market strategy",
      "Monitor organization-wide AI productivity and compliance health",
    ],
  },
  {
    id: "admin",
    role: "System Admin",
    tagline: "Enterprise governance, SmartBuilder studio & model routing hub",
    capabilities: [
      "Model, Row, and Column-level access control across business units",
      "Turnkey WeCom, DingTalk, Feishu, and Enterprise SSO integration",
      "SmartBuilder visual forms, RecordTypes, and multi-branch approvals",
      "Configure LLM routing policies, MCP tool permissions, and audit logs",
    ],
  },
];

export const ZOYINE_DOMAINS_EN = [
  { code: "01", name: "Organization", desc: "Multi-BU hierarchies, roles, and reporting lines" },
  { code: "02", name: "Territories", desc: "Hospital grid alignment with smooth historical history" },
  { code: "03", name: "Accounts & HCPs", desc: "Unified hospital/physician master data & academic tags" },
  { code: "04", name: "Targeting", desc: "Potential & accessibility tiered target lists" },
  { code: "05", name: "Call Execution", desc: "Planning, AI pre-call prep, check-in & audit trail" },
  { code: "06", name: "Sales & Flows", desc: "Sell-out feed integration & quota achievement tracking" },
  { code: "07", name: "Hospital Potential", desc: "Department-level clinical sizing & scoring models" },
  { code: "08", name: "Market Access", desc: "Screening, dossier checks, submissions & formulary wins" },
  { code: "09", name: "Products", desc: "Multi-pipeline catalogs linked to approved medical content" },
  { code: "10", name: "Approvals", desc: "Configurable engines for events, access & master edits" },
  { code: "11", name: "Permissions", desc: "Model, row, and column isolation with audit watermarks" },
  { code: "12", name: "Integrations", desc: "500+ REST APIs, WeCom/DingTalk/Feishu & MCP tools" },
];

export const CROSSNOW_PLATFORM_OVERVIEW_EN = {
  eyebrow: "CROSSNOW PLATFORM · BUSINESS APPS & AGENTIC AI PLATFORM",
  title: "CrossNow Platform: Build, Run & Continuously Adapt Business Apps",
  lead: "CrossNow enables enterprises to build, run, and continuously adapt business applications. Administrators visually configure business models, fields, pages, and workflows with SmartBuilder, while teams share one unified dataset across PC, tablet, and mobile. Embedding Agentic AI into business action buttons allows agents to combine Business Ontology and MCP calls across CRM records and external knowledge to produce reviewable, editable recommendations.",
  chapters: [
    { id: "foundation", num: "01", label: "Core Foundation & Multi-Device" },
    { id: "smartbuilder", num: "02", label: "SmartBuilder Visual Config" },
    { id: "agentic-ai", num: "03", label: "Agentic AI Capabilities" },
    { id: "visit-prep-demo", num: "04", label: "Use Case: Visit Prep" },
  ],
};

export const PLATFORM_FOUNDATION_CAPABILITIES_EN: PlatformCapabilityItem[] = [
  {
    id: "model-ontology",
    title: "Business Models & Ontology",
    summary:
      "Create and extend Account, Visit, Meeting, and Follow-up models. The business ontology defines object semantics, relationships, and actions—linking visits and meetings to one account while spawning multiple follow-ups with owners and due dates.",
    tags: ["Account", "Visit", "Meeting", "Follow-up"],
  },
  {
    id: "fields-controls",
    title: "Fields & UI Controls",
    summary:
      "Supports text, number, currency, datetime, picklist, lookup, attachment, image, and rich text fields with defaults, required/read-only rules, visibility conditions, handwritten signatures, and PDF preview controls.",
    tags: ["Visibility Rules", "Required/Read-Only", "Signature", "PDF Preview"],
  },
  {
    id: "master-detail",
    title: "Master & Detail Records",
    summary:
      "A single business record can embed multiple detail rows. For instance, one meeting record can capture multiple action items, each with its own description, assignee, and deadline.",
    tags: ["1:N Detail Rows", "Task Breakdown", "Owner & Due Date"],
  },
  {
    id: "record-type",
    title: "RecordType Configurations",
    summary:
      "Configure multiple RecordTypes on one model to tailor form layouts and rules by scenario: 'Initial Visit' (needs & contacts), 'Project Follow-up' (milestones & next steps), and 'After-Sales Review' (feedback & open issues)—all searchable and reportable together.",
    tags: ["Initial Visit", "Project Follow-up", "After-Sales Review"],
  },
  {
    id: "business-pages",
    title: "Multi-View Business Pages",
    summary:
      "Supports Forms, Lists, Kanban boards, and Calendars. Teams enter details via forms, search/filter/sort in lists, track stages in Kanban boards, and schedule visits and meetings in calendars.",
    tags: ["Form", "List", "Kanban", "Calendar"],
  },
  {
    id: "three-layer-perms",
    title: "Model, Row & Column Permissions",
    summary:
      "Model permissions govern view/create/edit/delete; Row permissions scope records (reps see own calls, managers see team calls); Column permissions safeguard sensitive fields such as commercial pricing.",
    tags: ["Model Level", "Row Level", "Column Level"],
  },
  {
    id: "workflow-notify",
    title: "Workflows & Notifications",
    summary:
      "Execute actions via business buttons backed by automation rules or approvals. System notifications alert stakeholders—mobile users can browse unread alerts and tap inline links to open records directly.",
    tags: ["Action Buttons", "Automation & Approvals", "Deep-Link Alerts"],
  },
  {
    id: "business-reports",
    title: "Business Analytics Reports",
    summary:
      "Enable reporting modules to visualize call counts, meeting volume, and pending follow-ups, giving commercial leaders clear visibility into execution momentum and trends.",
    tags: ["Call Counts", "Meeting Volume", "Open Follow-ups"],
  },
];

export const MULTI_DEVICE_ACCESS_EN: {
  tagline: string;
  devices: MultiDeviceItem[];
} = {
  tagline:
    "All three terminals share identical business data and permissions, with layouts and controls tailored to each form factor.",
  devices: [
    {
      id: "pc",
      terminal: "Desktop (PC)",
      badge: "Configure · Process · Report",
      description:
        "Ideal for configuring applications in SmartBuilder, processing records in bulk, and analyzing dashboards.",
      scenarios: [
        "SmartBuilder visual app configuration",
        "Batch record filtering & reconciliation",
        "Business KPI & trend dashboards",
      ],
    },
    {
      id: "tablet",
      terminal: "Tablet",
      badge: "Present · Capture · Verify",
      description:
        "Ideal for reviewing reference decks, capturing structured notes, and verifying records during live visits and meetings.",
      scenarios: [
        "Live PDF presentation preview",
        "Meeting detail & task capture",
        "Handwritten sign-off & record verification",
      ],
    },
    {
      id: "mobile",
      terminal: "Mobile",
      badge: "Log · Alerts · AI Copilot",
      description:
        "Ideal for logging calls on the go, updating follow-ups, receiving notifications, and invoking AI assistants anytime.",
      scenarios: [
        "Quick visit logging & status updates",
        "Tap unread notifications to open records",
        "On-demand Agentic AI assistance",
      ],
    },
  ],
};

export const SMARTBUILDER_CAPABILITIES_EN: PlatformCapabilityItem[] = [
  {
    id: "sb-app-entry",
    title: "Create Apps & Navigation",
    summary:
      "Configure application menus and default landing pages, organizing visits, meetings, and follow-up items inside one unified workspace.",
    tags: ["App Menus", "Default Landing", "Unified Entry"],
  },
  {
    id: "sb-model-field",
    title: "Configure Models & Fields",
    summary:
      "Create business models, define record lookups, configure RecordTypes, and set conditional field rules—such as displaying assignee and due date whenever follow-up is required.",
    tags: ["Model Lookups", "RecordTypes", "Conditional Rules"],
  },
  {
    id: "sb-layout",
    title: "Design Page Layouts",
    summary:
      "Arrange form field groups, tabs, and detail sections, and customize list columns, searchable fields, and filter panels.",
    tags: ["Sections & Tabs", "Detail Grids", "List Filters"],
  },
  {
    id: "sb-buttons",
    title: "Configure Business Buttons",
    summary:
      "Add buttons such as 'Submit Visit Log', 'Generate Visit Prep', and 'Extract Meeting Tasks' so employees act or invoke AI agents directly from the current record.",
    tags: ["Submit Visit", "Generate Prep", "Extract Tasks"],
  },
  {
    id: "sb-automation",
    title: "Automation & Approvals",
    summary:
      "Trigger notifications and automated actions on record creation, field updates, or custom rules, plus configurable approval gates for critical operations.",
    tags: ["Event Triggers", "Auto Alerts", "Approval Gates"],
  },
  {
    id: "sb-migrate",
    title: "Migrate App Configurations",
    summary:
      "Export SmartBuilder customizations as portable configurations to migrate smoothly between sandbox, staging, and production environments.",
    tags: ["Config Export", "Staging QA", "Production Rollout"],
  },
];

export const AGENTIC_AI_CAPABILITIES_EN: PlatformCapabilityItem[] = [
  {
    id: "ai-role-agent",
    title: "Role-Specific AI Agents",
    summary:
      "Configure agent responsibilities, system prompts, knowledge sources, and authorized toolsets tailored to sales, service, or commercial operations.",
    tags: ["Role Prompts", "Knowledge Sources", "Tool Scoping"],
  },
  {
    id: "ai-ontology-call",
    title: "Business Ontology Calls",
    summary:
      "Navigate platform objects and relations through authorized tools—for example, tracing from a visit plan to the target hospital and physician, then reading historical calls, conference minutes, communication preferences, and open follow-ups.",
    tags: ["Graph Traversal", "Call & HCP Prefs", "Meetings & Tasks"],
  },
  {
    id: "ai-mcp-call",
    title: "External MCP Tool Calls",
    summary:
      "Invoke external tools via Model Context Protocol (MCP)—such as retrieving compliant clinical literature and product decks from the enterprise medical library, or checking physician clinic hours and available visit slots within authorized scopes.",
    tags: ["Medical Library", "Clinic Slot Lookup", "Scoped Auth"],
  },
  {
    id: "ai-structured-output",
    title: "Multi-Dimensional Briefs",
    summary:
      "Synthesize CRM history and external docs across Target Physician, Visit Timing, Required Materials, Physician Preferences, Next-Visit Recommendations, and Supporting Evidence—as checklists or editable form fields.",
    tags: ["6-Dim Visit Brief", "Field Auto-Fill", "Review & Edit"],
  },
  {
    id: "ai-action-button",
    title: "Triggered via Action Buttons",
    summary:
      "Click 'Generate Visit Prep' or 'Extract Meeting Tasks' right inside a record to launch the agent in context, then verify and refine the output.",
    tags: ["In-Context Trigger", "One-Click Execution", "Human Verification"],
  },
];

export const VISIT_PREP_SCENARIO_EN: {
  background: string;
  processNote: string;
  closingNote: string;
  dimensions: VisitPrepDimension[];
} = {
  background:
    "A pharma enterprise uses SmartBuilder to build an HCP Visit & Scientific Meeting app linking hospitals, physician profiles, call logs, meetings, and follow-ups on one Business Ontology, adding a 'Generate Visit Prep' button directly to the visit plan form.",
  processNote:
    "When the medical rep clicks the button, the agent first uses Business Ontology calls to review the physician's past visits, scientific meeting minutes, and communication preferences—noting prior questions on first-line combination safety data and a preference for concise 15-minute post-clinic briefings—then invokes MCP tools to pull compliant clinical literature and verify clinic schedules, generating the next-visit brief:",
  closingNote:
    "The rep verifies the brief on PC, references decks and talking points on Tablet or Mobile at the hospital, and logs physician feedback afterward to enrich the next call recommendation.",
  dimensions: [
    {
      key: "doctor",
      label: "Target Physician",
      content:
        "Dr. Zhang, Chief of Medical Oncology (Tier-A priority HCP; focus on first-line combination regimen education; 14 days since last call).",
    },
    {
      key: "timing",
      label: "Recommended Visit Time",
      content:
        "Thursday 11:40 – 12:00 (matched via MCP clinic schedule lookup to avoid Tuesday peak outpatient hours and align with post-clinic availability).",
    },
    {
      key: "materials",
      label: "Required Materials",
      content:
        "Phase III safety subgroup comparison one-pager (PDF), adverse-event management reference card, and latest guideline update slide deck.",
    },
    {
      key: "preference",
      label: "Physician Preferences",
      content:
        "Prefers concise, evidence-first discussions with clear data visuals on a tablet; strongly interested in real-world follow-up cases and dosing convenience.",
    },
    {
      key: "next_advice",
      label: "Next-Visit Recommendation",
      content:
        "Address the safety question raised at the last department seminar with real-world cases, confirm interest in next month's MDT case symposium, and schedule a 2-week follow-up.",
    },
    {
      key: "basis",
      label: "Supporting Evidence",
      content:
        "Links March department meeting minutes, the last 3 call logs, HCP academic tags, and approved medical library document IDs for line-by-line verification.",
    },
  ],
};
