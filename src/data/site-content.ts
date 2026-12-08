import type { CaseStudyVariant, HeroArtworkVariant } from "@/components/visuals/CrossNowVisuals";

export interface NavMegaCategory {
  id: string;
  label: string;
  heading: string;
  summary: string;
  items: {
    title: string;
    desc: string;
    href: string;
  }[];
}

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  description: string;
  primaryCtaLabel: string;
  primaryCtaAction: "consult" | "link";
  primaryCtaHref?: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
  variant: HeroArtworkVariant;
}

export interface AiStage {
  id: string;
  stageTag: string;
  title: string;
  subtitle: string;
  badge: string;
  flowNodes: { label: string; role: string }[];
  description: string;
}

export interface PharmaClient {
  name: string;
  enName: string;
  category: string;
}

export interface OperationalChainStep {
  id: string;
  num: string;
  title: string;
  subtitle: string;
  highlights: string[];
  badge: string;
}

export interface CaseStudyItem {
  id: string;
  company: string;
  subtitle: string;
  description: string;
  variant: CaseStudyVariant;
  tags: string[];
  outcomes: string[];
}

export interface ResourceItem {
  id: string;
  category: string;
  title: string;
  date?: string;
  summary: string;
  highlights: string[];
  isWarmTag?: boolean;
}

export interface NewsItem {
  id: string;
  date: string;
  category: string;
  title: string;
  summary: string;
  highlights: string[];
}

export const BRAND_INFO = {
  companyCn: "踏雪科技",
  companyEn: "CrossNow",
  legalEntity: "北京踏雪科技有限公司",
  founded: "2022年3月",
  firstRelease: "2023年9月",
  missionTitle: "AI赋能有临床价值的好药，让优秀的药企更卓越",
  missionSub: "好药不被埋没，生命不再等待",
  missionDesc:
    "踏雪科技打造面向医药行业的 AI CRM 与智能体套件，以数据与智能体赋能高临床价值管线的医学与商业化执行。",
  address: "北京市朝阳区霄云路28号国樽赢地中心910",
  phone: "18531829771",
  email: "Service@crossnow.cn",
  icpPrimary: "京ICP备2022016206号-1",
  icpSecondary: "京ICP备2022016206号-5",
  icpUrl: "https://beian.miit.gov.cn/",
};

export const TOP_MEGA_MENU: NavMegaCategory[] = [
  {
    id: "ai-suite",
    label: "CrossNow 平台",
    heading: "CrossNow 企业业务应用与 Agentic AI 平台",
    summary: "支持企业搭建、运行与持续调整业务应用，并通过 SmartBuilder 与业务本体/MCP 智能体释放生产力。",
    items: [
      {
        title: "平台基础能力与多端访问",
        desc: "业务模型与本体、RecordType、三层权限及 PC/平板/手机同源同步",
        href: "/crossnow#foundation",
      },
      {
        title: "SmartBuilder 可视化配置",
        desc: "从零搭建或敏捷扩展模型字段、页面布局、业务按钮与环境迁移",
        href: "/crossnow#smartbuilder",
      },
      {
        title: "Agentic AI 业务本体与 MCP 调用",
        desc: "业务按钮触发智能体，组合业务本体与外部 MCP 工具生成结构化建议",
        href: "/crossnow#agentic-ai",
      },
      {
        title: "应用示例：生成拜访准备",
        desc: "联合会议纪要、拜访记录与知识库输出可核对、可编辑的 6 维清单",
        href: "/crossnow#visit-prep-demo",
      },
    ],
  },
  {
    id: "zhuoying-crm",
    label: "卓盈 Zoyine CRM",
    heading: "医药企业商业运营智能化平台",
    summary: "贴合普药、肿瘤、罕见病等药企真实场景，打通 6 大角色工作台与 12 大核心业务域。",
    items: [
      {
        title: "卓盈 CRM 产品全景",
        desc: "6 大商业化角色专属工作台与移动/PC 双端体验",
        href: "/zhuoying",
      },
      {
        title: "12 大核心业务域",
        desc: "组织、辖区、客户、目标、拜访、销量、进院、审批全覆盖",
        href: "/zhuoying#domains",
      },
      {
        title: "多端统一门户认证",
        desc: "无缝集成企业微信、钉钉、飞书与企业统一门户",
        href: "/zhuoying#portals",
      },
      {
        title: "AI 助手「小夏」",
        desc: "深度嵌入日常拜访、复盘与学术材料生成的智能副驾",
        href: "/zhuoying#ai-assistant",
      },
    ],
  },
  {
    id: "access-data",
    label: "市场准入与主数据",
    heading: "从准入到增量的全链条运营闭环",
    summary: "统一医院、医生与辖区主数据，建立准入进攻线与存量防守线双线作战体系。",
    items: [
      {
        title: "市场准入与进院管理",
        desc: "准入前盘点、进院准备、上量决议到安全运营全把控",
        href: "/solutions#access",
      },
      {
        title: "医院与医生主数据服务",
        desc: "统一医院潜力评估、HCP 分类分级与学术标签体系",
        href: "/solutions#master-data",
      },
      {
        title: "五步运营全链条闭环",
        desc: "市场策略、阶段主线、两条战线、角色协同与系统能力",
        href: "/solutions#chain",
      },
    ],
  },
  {
    id: "medical-bi",
    label: "医学循证与 BI 洞察",
    heading: "合规学术运营与数据智能决策",
    summary: "整合内外数据资产与 BI 大屏，以医学循证驱动高临床价值管线高效放量。",
    items: [
      {
        title: "受控智能问数（Governed Ask-Data）",
        desc: "统一语义层与行列权限控制，直连 20 种数据源、零搬家且全量审计",
        href: "/governed-ask-data",
      },
      {
        title: "医学循证与合规学术会议",
        desc: "学术会议规范管理、资源投入监控与全程合规留痕",
        href: "/solutions#medical",
      },
      {
        title: "BI 洞察与智能决策大屏",
        desc: "SFE 漏斗复盘、区域潜力热力与管理层实时决策",
        href: "/solutions#bi",
      },
      {
        title: "500+ 企业级开放 API",
        desc: "灵活对接药企 ERP、流向数据与合规审计系统",
        href: "/crossnow#architecture",
      },
    ],
  },
];

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "ai-platform",
    eyebrow: "踏雪科技 CROSSNOW · 医药商业化全链路智能操作系统",
    title: "AI赋能有临床价值的好药，让优秀的药企更卓越",
    subtitle: "好药不被埋没，生命不再等待",
    description:
      "踏雪科技打造面向医药行业的 AI CRM 与智能体套件，以数据与智能体赋能高临床价值管线的医学与商业化执行。",
    primaryCtaLabel: "预约产品演示",
    primaryCtaAction: "consult",
    secondaryCtaLabel: "探索 CrossNow 平台",
    secondaryCtaHref: "/crossnow",
    variant: "ai-platform",
  },
  {
    id: "zhuoying-crm",
    eyebrow: "卓盈 ZOYINE CRM · 医药企业商业运营智能化平台",
    title: "6 大商业化角色工作台，打通 12 大核心业务域",
    subtitle: "2023年9月首款产品发布并持续每月迭代至今",
    description:
      "更贴合中国药企普药、肿瘤及创新药真实应用场景，原生融入 AI 助手与企业微信/钉钉/飞书多端认证，沉淀商业化数据资产。",
    primaryCtaLabel: "了解卓盈 CRM",
    primaryCtaAction: "link",
    primaryCtaHref: "/zhuoying",
    secondaryCtaLabel: "预约产品演示",
    secondaryCtaHref: "/contact",
    variant: "zhuoying-crm",
  },
  {
    id: "agent-era",
    eyebrow: "AI TO AGENT 时代 · 双智能体深度协同",
    title: "回归学术本源，重塑药企与医生的深度连接价值",
    subtitle: "在合规授权前提下，实现药企与医生侧的智能触达",
    description:
      "从服务医药代表效率起步，借助 500+ 开放 API 与 100+ 行业 MCP 工具，迈向企业智能体与医生智能体协同进化的新范式。",
    primaryCtaLabel: "查看 AI 演进架构",
    primaryCtaAction: "link",
    primaryCtaHref: "/crossnow#ai-evolution",
    secondaryCtaLabel: "咨询行业方案",
    secondaryCtaHref: "/solutions",
    variant: "agent-era",
  },
];

export const AI_PLATFORM_CARDS = [
  {
    id: "ontology-foundation",
    title: "业务模型与业务本体",
    description:
      "支持创建和扩展客户、拜访、会议、跟进事项等模型，定义对象关系与 RecordType，配合模型/行/列三层权限管控。",
    href: "/crossnow#foundation",
  },
  {
    id: "smartbuilder",
    title: "SmartBuilder 可视化配置",
    description:
      "业务管理员可可视化搭建应用入口、模型字段、页面布局、自动化审批与业务按钮，并支持跨环境配置迁移。",
    href: "/crossnow#smartbuilder",
  },
  {
    id: "agentic-dual-engine",
    title: "Agentic AI 双引擎调用",
    description:
      "同一次任务中组合「业务本体调用」与「MCP 调用」，综合内部历史记录与企业知识库等外部资料。",
    href: "/crossnow#agentic-ai",
  },
  {
    id: "action-button-prep",
    title: "业务按钮驱动结构化建议",
    description:
      "点击「生成拜访准备」「提取会议待办」等按钮，即时生成可核对、可编辑、可回填字段的 6 维智能建议。",
    href: "/crossnow#visit-prep-demo",
  },
];

export const AI_EVOLUTION_STAGES: AiStage[] = [
  {
    id: "saas-crm",
    stageTag: "阶段 1",
    title: "SaaS CRM 时代",
    subtitle: "数据与管理底座 · 拜访记录与合规管控",
    badge: "基础沉淀",
    flowNodes: [
      { label: "医药代表 (Rep)", role: "日常拜访与计划" },
      { label: "SaaS CRM", role: "流程与合规留痕" },
      { label: "医生 (HCP)", role: "目标分级档案" },
    ],
    description:
      "实现医院主数据、医生档案、拜访行为与学术会议的数字化沉淀，为药企构建统一透明的数据基础与严密的合规保障。",
  },
  {
    id: "ai-assist",
    stageTag: "阶段 2",
    title: "AI 辅助工作流",
    subtitle: "辅助代表工作流 · 自动生成医学沟通素材",
    badge: "效率跃升",
    flowNodes: [
      { label: "医药代表 (Rep)", role: "人机协同决策" },
      { label: "AI 智能助手", role: "医学知识实时生成" },
      { label: "医生 (HCP)", role: "精准学术传递" },
    ],
    description:
      "基于企业循证知识库与客户场景理解，协助代表高效梳理患者特征、临床文献摘要与拜访议程，显著缩短准备时间。",
  },
  {
    id: "ai-to-agent",
    stageTag: "阶段 3",
    title: "AI to Agent 时代",
    subtitle: "智能体深度协同 · 企业智能体 ↔ 医生智能体 (A2A)",
    badge: "智能闭环",
    flowNodes: [
      { label: "企业智能体 (EA)", role: "代表协同与监督" },
      { label: "A2A 合规协议", role: "授权下智能协同" },
      { label: "医生智能体 (HCP)", role: "医学专业侧响应" },
    ],
    description:
      "通过企业智能体与医生智能体的合规双向协同，自主处理临床文献解答、会议邀约与随访支持，构建持续进化的商业化智能闭环。",
  },
];

export const AI_KPI_STRIP = [
  {
    value: "500+",
    label: "开放企业级 API 接口，无缝打通药企 ERP、主数据、流向与审批系统",
  },
  {
    value: "100+",
    label: "医药商业化专用 MCP 工具，支持多模型调度与智能体低成本编排",
  },
  {
    value: "12大",
    label: "核心业务域全流程闭环，全面覆盖普药、肿瘤及高临床价值管线",
  },
];

export const WHY_STATS_SLIDES = [
  [
    {
      value: "2022",
      suffix: "年",
      desc: "成立于北京，核心团队由医药行业资深从业者创办，专注生命科学数字化",
    },
    {
      value: "月度",
      suffix: "迭代",
      desc: "自 2023 年 9 月首款产品发布以来持续每月迭代，在高合规场景中打磨",
    },
    {
      value: "11+",
      suffix: "领先药企",
      desc: "服务跨国原研药企与本土创新生物制药龙头，共同推进商业化升级",
    },
    {
      value: "6大",
      suffix: "角色工作台",
      desc: "专为医药代表、地区/大区经理、SFE 运营、管理层与管理员打造",
    },
  ],
  [
    {
      value: "12大",
      suffix: "业务域",
      desc: "贯通组织、辖区、客户、目标、拜访、销量、医院潜力、进院与审批管理",
    },
    {
      value: "500+",
      suffix: "开放 API",
      desc: "支持企业微信、钉钉、飞书与企业统一门户多认证体系深度融合",
    },
    {
      value: "100+",
      suffix: "MCP 工具",
      desc: "支撑企业智能体调度与行业专业大模型预训练，降低企业 AI 落地门槛",
    },
    {
      value: "100%",
      suffix: "合规留痕",
      desc: "以医药合规为底线，全流程权限管控与授权审计支撑高标准药企要求",
    },
  ],
];

export const VALUE_PILLARS = [
  {
    id: "clinical-mission",
    title: "聚焦高临床价值管线",
    description:
      "始终秉持「好药不被埋没，生命不再等待」的初心，让真正具备临床获益的创新药物更高效触达医生与患者。",
  },
  {
    id: "pharma-native",
    title: "源自医药一线的深厚积淀",
    description:
      "由生命科学行业资深从业者创办，深刻理解普药广覆盖、肿瘤及罕见病精细化准入与学术运营差异。",
  },
  {
    id: "ai-crm-fusion",
    title: "AI CRM 与智能体原生融合",
    description:
      "不止于传统表格化记录工具，将大模型能力、MCP 工具链与双智能体协同原生嵌入每日商业化工作流。",
  },
  {
    id: "compliance-first",
    title: "严守医药行业高合规标准",
    description:
      "从主数据分级、拜访与学术会议预算审批到授权触达，全流程合规可审计，确保安全稳健运营。",
  },
];

export const PRACTICE_PILLARS = [
  {
    title: "商业化数据沉淀",
    description:
      "以统一主数据、医院潜力盘点与日常行为留痕为基础，构建跨部门共享的可信数据资产。",
  },
  {
    title: "AI 辅助与多智能体协同",
    description:
      "以 AI 赋能医学循证检索与拜访筹备，并通过企业智能体协同加速多角色执行效率。",
  },
  {
    title: "合规授权智能触达",
    description:
      "在严格遵守医药合规与医生授权的前提下，构建药企与医生侧高质量、可持续的学术交互。",
  },
];

export const SOLUTIONS_LIST = [
  {
    id: "zoyine-crm",
    title: "卓盈 Zoyine CRM",
    description:
      "新一代医药行业 AI CRM 平台，打通 6 大角色专属工作台与 12 大业务域，无缝对接企业微信、钉钉与飞书。",
    href: "/zhuoying",
    iconKey: "crm",
  },
  {
    id: "access",
    title: "市场准入与进院管理",
    description:
      "全流程管控准入前盘点、进院材料齐套、提单审核决议与上量阶段复盘，助力药企实现多部门协同提效。",
    href: "/solutions#access",
    iconKey: "access",
  },
  {
    id: "master-data",
    title: "主数据与医生洞察",
    description:
      "构建统一医院主数据、医生分类分级与潜力评估体系，打破业务部门间数据孤岛，精准锁定目标客户。",
    href: "/solutions#master-data",
    iconKey: "data",
  },
  {
    id: "medical",
    title: "医学循证与合规学术",
    description:
      "串联医学循证内容库与学术会议全生命周期管理，规范资源投入与审批流程，让学术价值精准传递。",
    href: "/solutions#medical",
    iconKey: "medical",
  },
  {
    id: "bi",
    title: "BI 洞察与智能决策",
    description:
      "集成可视化 BI 仪表盘与经营大屏，汇聚内外流向、漏斗与拜访成效数据，驱动 SFE 与管理层明智决策。",
    href: "/solutions#bi",
    iconKey: "bi",
  },
  {
    id: "governed-ask-data",
    title: "受控智能问数（Governed Ask-Data）",
    description:
      "同一张数据表，千人千权。统一语义层沉淀认证口径与行/列级角色权限，原生直连 20 种数据源、零迁移，全量血缘溯源与审计留痕。",
    href: "/governed-ask-data",
    iconKey: "ask-data",
  },
];

export const OPERATIONAL_CHAIN_STEPS: OperationalChainStep[] = [
  {
    id: "strategy",
    num: "01",
    title: "市场策略",
    subtitle: "洞察机会，聚焦资源，制定策略",
    badge: "聚焦资源 · 提升准入效率",
    highlights: [
      "潜力与可及性分级名单：精准识别高临床潜力医院与目标科室",
      "市场机会与区域潜力评估：动态配置一线学术与商业化资源",
      "一线准入与基层覆盖分层布局：适配不同管线生命周期目标",
    ],
  },
  {
    id: "phases",
    num: "02",
    title: "阶段主线",
    subtitle: "进院全流程关键节点把控",
    badge: "从立项到增长的标准化路径",
    highlights: [
      "① 准入前：完成目标医院立项盘点与名单分级",
      "② 准入后：进院准备与药事材料齐套协同校验",
      "③ 上量阶段：提单 → 合规审核 → 药事会决议全过程追踪",
      "④ 持续增长：销量结算回款与存量安全运营巩固",
    ],
  },
  {
    id: "fronts",
    num: "03",
    title: "两条战线",
    subtitle: "准入与增量并重，双线作战",
    badge: "攻守兼备 · 全程留痕",
    highlights: [
      "进攻线 · 新增准入：选得准、进得快，缩短核心医院进院周期",
      "防守线 · 存量保全：销量高、守得稳，防止已进院标杆市场流失",
      "医生洞察：围绕目标医生开展持续性学术经营，全动作合规留痕",
    ],
  },
  {
    id: "roles",
    num: "04",
    title: "角色协同",
    subtitle: "跨部门多角色围绕同一数据底座协作",
    badge: "打破部门墙 · 同步推进",
    highlights: [
      "代表 / 地区经理：负责日常拜访执行与临床处方观念建立",
      "KA 经理：主导重点医院准入推进与安全运营协调",
      "市场 & 医学：输出准入学术材料与最新临床循证证据",
      "商务 & 运营：把控配送回款库存、名单漏斗与策略复盘",
    ],
  },
  {
    id: "system",
    num: "05",
    title: "系统能力",
    subtitle: "数字化支撑与 AI 能力持续进化",
    badge: "数据资产 + AI 智能闭环",
    highlights: [
      "CRM 与数据资产：目标导入、客户档案、目标管理与分级管理",
      "统一数据基础：医院、医生、多维标签与流向结构化沉淀",
      "协作与任务管理：跨角色任务流转、学术会议协同与效果分析",
      "AI 与 BI 深度应用：结合智能体检索与 BI 大屏持续优化执行",
    ],
  },
];

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    id: "oncology-access",
    company: "创新肿瘤管线 · 医院准入闭环实践",
    subtitle: "从立项分级到药事决议的全流程数字化加速",
    description:
      "针对高临床价值肿瘤管线准入周期长、多部门材料协同复杂的痛点，依托 CrossNow 准入管理模块建立「准入前盘点—材料齐套—提单审批—上量保全」四阶段主线，让 KA、医学与市场团队在同一数据底座上协同推进。",
    variant: "oncology-access",
    tags: ["卓盈 Zoyine CRM", "市场准入管理", "两条战线双线协同"],
    outcomes: ["准入进度可视化追踪", "跨部门材料齐套协同", "目标医院漏斗精细复盘"],
  },
  {
    id: "commercial-crm",
    company: "跨国与本土药企 · 中国区新一代 AI CRM 升级",
    subtitle: "贴合中国多端办公生态与多样化产品管线",
    description:
      "打通企业微信、钉钉与飞书统一认证门户，覆盖普药广覆盖与专科精细化双场景。通过 6 大角色专属工作台与 AI 助手「小夏」，一线代表无需繁琐表单录入即可完成拜访记录与合规筹备。",
    variant: "commercial-crm",
    tags: ["卓盈 Zoyine CRM", "AI 助手小夏", "多端门户统一集成"],
    outcomes: ["6大角色专属工作台", "12大业务域开箱即用", "企业微信/钉钉/飞书直连"],
  },
  {
    id: "sfe-masterdata",
    company: "商业运营与 SFE · 统一主数据与 BI 智能决策",
    subtitle: "消除医院、医生与辖区指标间的信息孤岛",
    description:
      "围绕医院潜力、HCP 分级分类及多维度学术标签建设企业级主数据资产，联合内置 BI 仪表盘实时呈现区域潜力、进院漏斗与学术资源投入产出比，助力总部 SFE 与一线经理敏捷调优策略。",
    variant: "sfe-masterdata",
    tags: ["主数据服务", "BI 洞察大屏", "500+ 开放 API"],
    outcomes: ["统一医院与医生主数据", "辖区指标灵活调整", "管理驾驶舱实时穿透"],
  },
  {
    id: "medical-agent",
    company: "医学与商业化融合 · 双智能体合规协同探索",
    subtitle: "在合规授权前提下迈向 AI to Agent 新范式",
    description:
      "基于 100+ 医药行业 MCP 工具与低成本专业领域模型微调能力，串联企业医学知识库与学术合规规则，让企业智能体辅助代表完成高质量医学沟通筹备，并在合规授权下探索医生侧智能体精准学术支持。",
    variant: "medical-agent",
    tags: ["CrossNow AI 套件", "100+ MCP 工具", "A2A 合规协同"],
    outcomes: ["循证医学内容智能生成", "合规规则前置自动校验", "低成本专属模型调度"],
  },
];

export const FEATURED_RESOURCE: ResourceItem = {
  id: "whitepaper-2026",
  category: "行业白皮书",
  title: "从 SaaS CRM 到 AI to Agent：高临床价值管线商业化演进指南",
  date: "2026 · 深度专刊",
  summary:
    "系统拆解医药行业商业化数字化三阶段演进路径，深入阐述如何通过 AI CRM 沉淀数据资产，并以企业智能体与医生智能体协同释放医学循证价值。",
  highlights: [
    "深度解析阶段 1 至阶段 3（SaaS → AI 辅助 → AI to Agent）落地路径",
    "完整呈现「市场策略—阶段主线—两条战线—角色协同—系统能力」五步闭环",
    "包含高合规药企落地 AI 与 MCP 工具链的架构与风控清单",
  ],
};

export const RESOURCE_CARDS: ResourceItem[] = [
  {
    id: "res-zhuoying-manual",
    category: "产品手册",
    title: "卓盈 Zoyine CRM 6大工作台与12大业务域全景手册",
    summary:
      "全面介绍医药代表、地区经理、大区经理、SFE、管理层与管理员六大角色交互体验及 12 域配置能力。",
    highlights: [
      "覆盖组织、辖区、客户、目标、拜访、销量、进院、审批等 12 大核心域",
      "支持普药、肿瘤及创新药多样化商业模式快速配置",
      "内置企业微信、钉钉、飞书与 SSO 认证集成方案",
    ],
  },
  {
    id: "res-access-playbook",
    category: "实战指南",
    title: "药企市场准入双线作战与医院潜力分级方法论",
    summary:
      "面向 KA 与商业化管理团队，解析准入前盘点、进院材料齐套与存量安全运营的数字化实操要点。",
    highlights: [
      "进攻线新增准入与防守线存量保全双维度 KPI 指标拆解",
      "多角色（代表、KA、医学、市场、商务）联动机制与表单流设计",
      "医院潜力矩阵与分级名单动态更新策略",
    ],
    isWarmTag: true,
  },
  {
    id: "res-ai-mcp",
    category: "技术架构",
    title: "CrossNow 开放 API 与 100+ 医药 MCP 工具技术白皮书",
    summary:
      "面向药企 IT 与数字化团队，详述 500+ 开放接口、大模型多源调度与低成本专业模型预训练方案。",
    highlights: [
      "500+ 标准化 REST API 接口涵盖主数据、拜访流与流向回传",
      "100+ 开箱即用医药业务 MCP 工具加速内部智能体编排",
      "高可用云原生安全隔离与合规日志审计体系",
    ],
  },
  {
    id: "res-aws-saas",
    category: "云上部署",
    title: "CrossNow CRM 亚马逊云科技中国区 SaaS 订阅与合规说明",
    summary:
      "了解 CrossNow CRM 如何通过标准化云市场订阅与灵活的年度授权模式，快速服务跨国及本土药企。",
    highlights: [
      "提供按月及 12 个月 / 24 个月企业级灵活合约订阅模式",
      "开箱即用快速部署，兼顾本土云基础设施合规与数据安全",
      "配备专业原厂实施与月度版本持续演进服务",
    ],
    isWarmTag: true,
  },
];

export const NEWS_LIST: NewsItem[] = [
  {
    id: "news-agent-suite",
    date: "2026-03",
    category: "产品进化",
    title: "CrossNow AI 智能体套件全面升级：开放 100+ 医药商业化 MCP 工具",
    summary:
      "踏雪科技正式向生态与药企客户开放面向医药商业化场景的 MCP 工具集与多模型调度能力，助力高临床价值管线构建专属智能体。",
    highlights: [
      "将 CRM 核心数据能力封装为标准化 MCP Tool，支持企业级智能体安全调用",
      "支持多家主流基座大模型调度与低成本医学/商业化领域模型微调",
      "在严格权限隔离与人工复核机制下保障每一次学术内容输出合规可靠",
    ],
  },
  {
    id: "news-monthly-iteration",
    date: "2025-11",
    category: "研发里程碑",
    title: "自2023年9月首款产品发布以来坚持每月迭代，打磨高合规药企体验",
    summary:
      "两年多来，踏雪科技研发团队紧密贴合十余家合作药企一线反馈，持续以月度节奏迭代卓盈 CRM 与 AI 能力，覆盖普药至肿瘤创新药全场景。",
    highlights: [
      "已服务涵盖跨国原研与本土头部生物制药在内的十余家领先医药企业",
      "新增市场准入全流程看板、学术会议全周期合规风控与移动端 AI 语音速记",
      "持续扩展至 500+ 开放 API 接口，大幅缩短新项目上线集成周期",
    ],
  },
  {
    id: "news-zoyine-portals",
    date: "2025-06",
    category: "生态融合",
    title: "卓盈 Zoyine CRM 深度打通企业微信、钉钉与飞书统一认证体系",
    summary:
      "进一步降低一线医药代表与医学团队的使用门槛，实现组织架构实时同步、单点登录与移动端消息待办一键直达。",
    highlights: [
      "无需切换多个繁杂客户端，在日常工作入口即可完成拜访打卡与 AI 筹备",
      "审批流（会议、进院、费用、主数据变更）秒级推送至对应主管桌面",
      "支持复杂多级辖区权限隔离，满足大型药企多事业部独立运营需求",
    ],
  },
];

export const VERIFIED_CLIENTS: PharmaClient[] = [
  { name: "华润双鹤", enName: "CR Double-Crane", category: "大型医药产业集团" },
  { name: "华东医药", enName: "Huadong Medicine", category: "综合创新医药龙头" },
  { name: "施维雅", enName: "Servier", category: "法国跨国制药企业" },
  { name: "辉瑞", enName: "Pfizer", category: "全球领先生物制药" },
  { name: "恒瑞医药", enName: "Hengrui Pharma", category: "中国创新药领军企业" },
  { name: "神州细胞", enName: "SinoCellTech", category: "生物药研发与产业化" },
  { name: "麓鹏制药", enName: "Lupeng Pharma", category: "专注肿瘤创新药研发" },
  { name: "上海医药（科园）", enName: "SPH Keyuan", category: "医药商业与创新服务" },
  { name: "艾尔建", enName: "Allergan", category: "全球专科医药品牌" },
  { name: "复星凯瑞", enName: "Fosun Kairos", category: "细胞免疫治疗先锋" },
  { name: "梯瓦", enName: "Teva", category: "全球知名制药企业" },
];

export const ZOYINE_ROLE_WORKBENCHES = [
  {
    id: "rep",
    role: "医药代表",
    tagline: "聚焦一线学术拜访与目标医生高效经营",
    capabilities: [
      "智能日程规划与高潜力目标医院/医生精准定位",
      "AI 助手「小夏」拜访前自动整理临床循证要点",
      "移动端语音速记一键生成规范拜访小结与待办",
      "随时随地发起学术会议申请与准入进度更新",
    ],
  },
  {
    id: "dsm",
    role: "地区经理 (DSM)",
    tagline: "团队辅导、辖区协访与高频合规审批中心",
    capabilities: [
      "实时查看所辖区域目标覆盖率、拜访频次与合规指标",
      "一键开展随访辅导评估（Coaching）并沉淀成长记录",
      "移动端快速处理会议预算、进院申请与主数据变更审批",
      "直观识别准入卡点医院，协调医学与 KA 定向支持",
    ],
  },
  {
    id: "rsm",
    role: "大区经理 (RSM)",
    tagline: "区域攻守全局把控与资源动态调配",
    capabilities: [
      "跨省区准入漏斗全景对比与增量达标趋势追踪",
      "统筹进攻线新增进院目标与防守线重点标杆医院保全",
      "监控大区学术活动资源投入产出与区域合规红线",
      "跨部门（KA、医学、商务）联合战役任务调度",
    ],
  },
  {
    id: "sfe",
    role: "SFE / 市场运营",
    tagline: "精细化辖区划分、主数据治理与商业策略落地",
    capabilities: [
      "医院潜力评估模型配置与多维医生分类分级管理",
      "可视化辖区架构调整、目标定额拆解与 KPI 考核核算",
      "准入及学术市场活动执行漏斗深度复盘与策略调优",
      "500+ 开放 API 无缝对接流向数据、主数据与 ERP 系统",
    ],
  },
  {
    id: "exec",
    role: "企业管理层",
    tagline: "全景 BI 驾驶舱与高临床价值管线商业决策",
    capabilities: [
      "实时穿透全国各管线、各大区销量与准入达成大屏",
      "量化评估医学循证投入对核心医院放量的真实拉动",
      "洞察一线学术沟通高频痛点，反哺医学与市场策略",
      "掌控全企业数字化与 AI 提效成果与合规健康度",
    ],
  },
  {
    id: "admin",
    role: "系统管理员",
    tagline: "企业级安全隔离、权限配置与模型调度中枢",
    capabilities: [
      "多事业部组织架构、角色字段级与数据行级权限精细管控",
      "快速对接企业微信、钉钉、飞书与企业 SSO 统一身份认证",
      "低代码敏捷扩展业务表单与复杂多分支审批流引擎",
      "统一配置大模型调度策略、MCP 工具权限与合规审计日志",
    ],
  },
];

export const ZOYINE_DOMAINS = [
  { code: "01", name: "组织管理", desc: "多事业部层级架构、岗位编制与汇报关系灵活映射" },
  { code: "02", name: "辖区管理", desc: "省市区县医院网格划分与历史调区数据平滑继承" },
  { code: "03", name: "客户管理", desc: "统一医院与医生主数据档案、多维学术标签体系" },
  { code: "04", name: "目标客户", desc: "潜力与可及性分级名单、双线作战目标动态锁定" },
  { code: "05", name: "拜访管理", desc: "拜访计划、AI 筹备、合规打卡与结构化复盘留痕" },
  { code: "06", name: "销量管理", desc: "商业流向对接、纯销追踪与指标达成实时核算" },
  { code: "07", name: "医院潜力", desc: "分科室诊疗潜力评估模型与开发空间量化排序" },
  { code: "08", name: "进院准入", desc: "立项盘点、材料齐套、提单审批与药事决议追踪" },
  { code: "09", name: "产品管理", desc: "多管线目录、适应症学术物料与合规知识库绑定" },
  { code: "10", name: "审批流转", desc: "学术会议、准入立项、客户变更等自定义审批引擎" },
  { code: "11", name: "权限合规", desc: "字段级/行级访问控制、操作水印与全链路审计日志" },
  { code: "12", name: "系统集成", desc: "500+ 开放 API、企微/钉钉/飞书直连与 MCP 调度" },
];

// ============================================================
// CrossNow 平台功能介绍（完整结构化数据）
// ============================================================

export interface PlatformCapabilityItem {
  id: string;
  title: string;
  summary: string;
  tags: string[];
}

export interface MultiDeviceItem {
  id: "pc" | "tablet" | "mobile";
  terminal: string;
  badge: string;
  description: string;
  scenarios: string[];
}

export interface VisitPrepDimension {
  key:
    | "doctor"
    | "timing"
    | "materials"
    | "preference"
    | "next_advice"
    | "basis";
  label: string;
  content: string;
}

export const CROSSNOW_PLATFORM_OVERVIEW = {
  eyebrow: "CROSSNOW PLATFORM · 企业业务应用与 Agentic AI 平台",
  title: "CrossNow 平台：搭建、运行并持续进化的智能业务平台",
  lead: "CrossNow 平台支持企业搭建、运行和持续调整业务应用。管理员可以通过 SmartBuilder 可视化配置业务模型、字段、页面和流程，员工可以在 PC、平板和手机上使用同一套业务数据。平台还支持将 Agentic AI 接入业务按钮，让智能体通过业务本体调用与 MCP 调用综合业务记录和外部资料，生成可核对、可编辑的结构化建议。",
  chapters: [
    { id: "foundation", num: "01", label: "平台基础能力与三端访问" },
    { id: "smartbuilder", num: "02", label: "SmartBuilder 可视化配置" },
    { id: "agentic-ai", num: "03", label: "Agentic AI 能力" },
    { id: "visit-prep-demo", num: "04", label: "应用示例：生成拜访准备" },
  ],
};

export const PLATFORM_FOUNDATION_CAPABILITIES: PlatformCapabilityItem[] = [
  {
    id: "model-ontology",
    title: "业务模型与业务本体",
    summary:
      "支持创建和扩展客户、拜访、会议、跟进事项等业务模型。业务本体描述这些对象的含义、相互关系和可执行操作。例如，拜访和会议可以关联同一个客户，会议可以产生多条跟进事项，每条事项都有负责人和截止日期。",
    tags: ["客户", "拜访", "会议", "跟进事项"],
  },
  {
    id: "fields-controls",
    title: "字段与控件",
    summary:
      "支持文本、数字、金额、日期时间、选项、关联记录、附件、图片和富文本等字段。可配置默认值、必填、只读和显示条件，并按需使用手写签名、PDF 预览等控件。",
    tags: ["默认值/必填/只读", "显示条件", "手写签名", "PDF 预览"],
  },
  {
    id: "master-detail",
    title: "主表与明细",
    summary:
      "一条业务记录可以包含多条明细。例如，一场会议可以记录多项待办，每项分别填写内容、负责人和完成期限。",
    tags: ["一对多明细", "待办拆解", "负责人与期限"],
  },
  {
    id: "record-type",
    title: "记录类型（RecordType）",
    summary:
      "同一模型可以配置多个记录类型，并按类型呈现相应的表单内容和填写要求。例如，「首次拜访」记录客户需求和关键联系人，「项目跟进」记录项目进展和下一步计划，「售后回访」记录使用反馈和待解决问题。各类型记录可统一查询，并按类型筛选和统计。",
    tags: ["首次拜访", "项目跟进", "售后回访"],
  },
  {
    id: "business-pages",
    title: "业务页面",
    summary:
      "支持表单、列表、看板和日历。员工可以用表单录入详情，用列表搜索、筛选和排序，用看板查看跟进进度，用日历安排拜访和会议。",
    tags: ["表单", "列表", "看板", "日历"],
  },
  {
    id: "three-layer-perms",
    title: "模型权限、行权限与列权限",
    summary:
      "模型权限控制能否查看、新建、修改或删除某类记录。行权限控制能访问哪些记录，例如销售人员查看自己负责的拜访，主管查看团队的拜访记录。列权限控制能访问或编辑哪些字段，例如仅向获授权人员开放商务报价字段。",
    tags: ["模型权限", "行权限", "列权限"],
  },
  {
    id: "workflow-notify",
    title: "流程与通知",
    summary:
      "员工可通过业务按钮办理指定操作，并结合自动化规则或审批模块推进流程。平台可向相关人员发送系统通知，移动端支持查看未读通知，并点击正文链接打开相关记录。",
    tags: ["业务按钮", "自动化与审批", "未读通知直达"],
  },
  {
    id: "business-reports",
    title: "业务报表",
    summary:
      "启用相应报表模块后，可展示拜访次数、会议数量、待跟进事项等指标，帮助团队了解业务进展和变化趋势。",
    tags: ["拜访次数", "会议数量", "待跟进事项"],
  },
];

export const MULTI_DEVICE_ACCESS: {
  tagline: string;
  devices: MultiDeviceItem[];
} = {
  tagline: "三个终端共享业务数据与权限，页面和控件按终端适配。",
  devices: [
    {
      id: "pc",
      terminal: "PC 桌面端",
      badge: "配置 · 集中处理 · 分析",
      description:
        "适合用 SmartBuilder 配置应用、集中处理记录和查看报表。",
      scenarios: ["SmartBuilder 可视化编排", "批量记录筛选与核对", "业务指标与趋势报表"],
    },
    {
      id: "tablet",
      terminal: "平板端",
      badge: "现场查阅 · 录入 · 核对",
      description:
        "适合在拜访和会议现场查阅资料、录入内容和核对记录。",
      scenarios: ["PDF 资料现场演示预览", "会议明细与待办录入", "手写签名与现场记录核对"],
    },
    {
      id: "mobile",
      terminal: "手机端",
      badge: "随时登记 · 通知 · AI 助手",
      description:
        "适合随时登记拜访、补充跟进情况、接收通知和使用 AI 助手。",
      scenarios: ["即时拜访登记与跟进补充", "未读通知点击链接直达记录", "随时触发 Agentic AI 助手"],
    },
  ],
};

export const SMARTBUILDER_CAPABILITIES: PlatformCapabilityItem[] = [
  {
    id: "sb-app-entry",
    title: "创建应用与入口",
    summary:
      "配置应用菜单和默认打开的页面，把拜访记录、会议安排和跟进事项组织到同一个工作入口。",
    tags: ["应用菜单编排", "默认首页", "统一工作入口"],
  },
  {
    id: "sb-model-field",
    title: "配置模型与字段",
    summary:
      "创建业务模型、建立记录关联、配置记录类型，并为不同场景设置字段和填写规则。例如，会议需要跟进时显示负责人和截止日期。",
    tags: ["模型关联", "RecordType 配置", "动态显隐规则"],
  },
  {
    id: "sb-layout",
    title: "调整页面布局",
    summary:
      "编排表单字段、分组、页签和明细区域，也可以调整列表展示的列、搜索项及筛选项。",
    tags: ["分组与页签", "明细区布局", "列表列与筛选项"],
  },
  {
    id: "sb-buttons",
    title: "配置业务按钮",
    summary:
      "在业务页面上添加「提交拜访记录」「生成拜访准备」「提取会议待办」等按钮，让员工在当前记录中直接办理业务或调用智能体。",
    tags: ["提交拜访记录", "生成拜访准备", "提取会议待办"],
  },
  {
    id: "sb-automation",
    title: "配置自动化与审批",
    summary:
      "根据记录创建、字段变化或指定条件触发通知等自动化处理。启用相应审批能力后，可为关键业务操作配置审批要求。",
    tags: ["事件触发器", "自动系统通知", "关键操作审批"],
  },
  {
    id: "sb-migrate",
    title: "迁移应用配置",
    summary:
      "支持导出 SmartBuilder 自定义配置，便于在测试和生产等环境之间迁移。",
    tags: ["配置导出", "测试环境", "生产环境迁移"],
  },
];

export const AGENTIC_AI_CAPABILITIES: PlatformCapabilityItem[] = [
  {
    id: "ai-role-agent",
    title: "配置岗位智能体",
    summary:
      "按销售、客服、运营等场景配置智能体的职责、提示词、知识来源和可用工具。",
    tags: ["岗位职责与提示词", "知识来源", "可用工具集"],
  },
  {
    id: "ai-ontology-call",
    title: "业务本体调用",
    summary:
      "智能体依据平台内业务对象及其关系，通过已配置的工具查询记录或执行授权操作。例如，从一条拜访计划找到对应医院与目标医生，再读取该医生的历史拜访、学术会议纪要、沟通偏好和未完成的跟进事项。",
    tags: ["对象关系穿透", "历史拜访与偏好", "会议与待办检索"],
  },
  {
    id: "ai-mcp-call",
    title: "MCP 调用",
    summary:
      "智能体通过 MCP（模型上下文协议）调用已接入的外部工具。例如，从企业医学知识库检索合规临床文献与产品资料，或从日程排班工具查询医生出诊与可拜访时段。可用能力取决于工具配置和授权范围。",
    tags: ["医学知识库检索", "出诊与日程查询", "按授权范围执行"],
  },
  {
    id: "ai-structured-output",
    title: "多维结构化推荐",
    summary:
      "将业务记录与外部资料综合起来，按目标医生、建议拜访时间、所需资料、医生偏好、下一次拜访建议和推荐依据等维度输出。结果可展示为清单，或按配置填入业务字段供代表核对。",
    tags: ["医生拜访 6 维清单", "字段自动回填", "可核对与可编辑"],
  },
  {
    id: "ai-action-button",
    title: "通过业务按钮使用",
    summary:
      "在业务页面上配置「生成拜访准备」「提取会议待办」等按钮。员工在当前记录中点击按钮即可发起相应任务，并对结果进行核对和补充。",
    tags: ["当前记录上下文", "一键触发任务", "人工核对补充"],
  },
];

export const VISIT_PREP_SCENARIO: {
  background: string;
  processNote: string;
  closingNote: string;
  dimensions: VisitPrepDimension[];
} = {
  background:
    "药企通过 SmartBuilder 搭建医生拜访与学术会议管理应用，把医院、医生档案、拜访记录、学术会议和跟进事项关联到同一业务本体，并在拜访计划表单上配置「生成拜访准备」按钮。",
  processNote:
    "医药代表点击按钮后，智能体先通过业务本体调用查看目标医生的历史拜访、学术会议纪要与沟通偏好，发现医生在上次科室会上关注一线联合方案的安全性数据，且习惯周四门诊后 15 分钟精炼沟通；随后通过 MCP 调用检索医学知识库中的最新临床文献，并核对医生本周出诊排班，生成下一次拜访准备清单：",
  closingNote:
    "医药代表可以在 PC 上核对清单，在平板或手机上随时查阅资料与要点，并在拜访结束后记录医生反馈和后续事项，持续反哺下一次拜访建议。",
  dimensions: [
    {
      key: "doctor",
      label: "目标拜访医生",
      content:
        "肿瘤内科 · 张主任（A 类核心目标医生，近期重点推进一线联合方案学术渗透，距上次有效拜访已间隔 14 天）。",
    },
    {
      key: "timing",
      label: "建议拜访时间",
      content:
        "本周四 11:40 – 12:00（结合 MCP 排班查询，避开周二专家门诊高峰，衔接周四上午查房与门诊结束后的空闲时段）。",
    },
    {
      key: "materials",
      label: "所需学术资料",
      content:
        "准备 III 期临床研究安全性亚组对比单页（PDF）、不良反应规范化管理卡片，以及最新指南更新摘要幻灯片。",
    },
    {
      key: "preference",
      label: "医生偏好画像",
      content:
        "偏好循证数据直入主题、少冗长铺垫；习惯通过平板端快速浏览核心图表，对真实世界长期随访病例与用药便利性关注度高。",
    },
    {
      key: "next_advice",
      label: "下一次拜访建议",
      content:
        "先回应上次科室会提出的安全性疑问并展示真实世界病例，顺势确认下月多学科（MDT）病例讨论会参会意向，预约 2 周后随访反馈。",
    },
    {
      key: "basis",
      label: "推荐依据",
      content:
        "关联 3 月科室学术会纪要、近 3 次历史拜访记录、医生学术标签及企业医学知识库合规文献编号，支持代表逐项溯源核对。",
    },
  ],
};
