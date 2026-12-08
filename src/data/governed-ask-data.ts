import type { Lang } from "@/components/layout/LanguageContext";

export interface ComparisonRow {
  dimension: string;
  ordinary: string;
  janus: string;
}

export interface CoreHighlight {
  num: string;
  title: string;
  description: string;
  tag: string;
}

export interface RoleMetricResult {
  label: string;
  value: string;
  status: "allowed" | "denied";
  note: string;
}

export interface RoleScenarioProfile {
  id: "regional_analyst" | "business_manager";
  roleTitle: string;
  persona: string;
  tokenBadge: string;
  scopeBadge: string;
  rlacRule: string;
  clacRule: string;
  summary: string;
  metrics: RoleMetricResult[];
  auditStatus: string;
  lineageModel: string;
  compiledSql: string;
}

export interface TrustMetric {
  value: string;
  label: string;
}

export interface GovernedAskDataContent {
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    anchors: { id: string; num: string; label: string }[];
  };
  comparison: {
    eyebrow: string;
    title: string;
    subtitle: string;
    colDimension: string;
    colOrdinary: string;
    colJanus: string;
    rows: ComparisonRow[];
  };
  architecture: {
    eyebrow: string;
    title: string;
    subtitle: string;
  };
  highlights: {
    eyebrow: string;
    title: string;
    items: CoreHighlight[];
  };
  scenario: {
    eyebrow: string;
    title: string;
    subtitle: string;
    promptLabel: string;
    question: string;
    viewAnalystLabel: string;
    viewManagerLabel: string;
    viewBothLabel: string;
    rlacLabel: string;
    clacLabel: string;
    allowedLabel: string;
    deniedLabel: string;
    auditToggleShow: string;
    auditToggleHide: string;
    lineageModelLabel: string;
    auditDecisionLabel: string;
    compiledSqlLabel: string;
    profiles: RoleScenarioProfile[];
  };
  trustBar: {
    eyebrow: string;
    title: string;
    metrics: TrustMetric[];
  };
  bottomCta: {
    eyebrow: string;
    title: string;
    subtitle: string;
    primaryBtn: string;
    secondaryBtn: string;
  };
}

export const GOVERNED_ASK_DATA_ZH: GovernedAskDataContent = {
  hero: {
    eyebrow: "企业级受控智能问数 · GOVERNED ASK-DATA",
    title: "同一张数据表，千人千权。让 AI 像懂业务、守规矩的同事一样答数。",
    subtitle:
      "把业务口径与数据权限沉淀在统一语义层，告别“大模型猜表”和“靠提示词防泄密”。无论谁来提问、从哪个 AI 工具接入，回答都准确、合规、有据可查。",
    primaryCta: "预约演示",
    secondaryCta: "5 分钟在线体验",
    anchors: [
      { id: "comparison", num: "01", label: "痛点对比" },
      { id: "architecture", num: "02", label: "Janus 受控架构" },
      { id: "highlights", num: "03", label: "四大核心亮点" },
      { id: "interactive-demo", num: "04", label: "千人千权体验" },
    ],
  },
  comparison: {
    eyebrow: "PAIN-POINT COMPARISON · 痛点对比",
    title: "为什么普通 AI 问数不敢在企业上线？",
    subtitle:
      "直连底层库表的文本转 SQL 缺乏语义约束与硬性权限护栏，难以满足企业生产级准确性与安全审计要求。",
    colDimension: "对比维度",
    colOrdinary: "普通 AI 问数（直连数据库）",
    colJanus: "JanusAI 受控智能问数",
    rows: [
      {
        dimension: "口径准确性",
        ordinary: "AI 自行猜表、猜关联，看似合理却容易算错",
        janus: "仅基于团队审核认证的业务模型取数，指标口径唯一",
      },
      {
        dimension: "权限安全性",
        ordinary: "靠提示词“提醒”模型别看敏感字段，极易被绕过",
        janus: "身份与角色在系统层强制校验，敏感行自动过滤、敏感列直接拦截",
      },
      {
        dimension: "多入口治理",
        ordinary: "聊天助手、编码代理、内部应用各自为政",
        janus: "规则配置一次，全平台 AI 入口共享同一套口径与权限",
      },
      {
        dimension: "合规与审计",
        ordinary: "不知道 AI 查了什么、数据怎么算出来的",
        janus: "每次回答附带完整计算路径与血缘溯源，放行与拒绝全量留痕",
      },
    ],
  },
  architecture: {
    eyebrow: "JANUS ARCHITECTURE · 核心技术路径",
    title: "从提问到数据的受控路径",
    subtitle:
      "无论员工通过编码代理、聊天助手还是 MCP 应用发起提问，请求均经由可审阅、可版本管理的开放上下文层，并由 janus-core（Rust）规划引擎在生成 SQL CTE 阶段强制完成语义展开、行/列权限裁剪与审计写入。",
  },
  highlights: {
    eyebrow: "CORE HIGHLIGHTS · 四大核心亮点",
    title: "让业务方敢用、数据团队敢放权的四大基石",
    items: [
      {
        num: "01",
        title: "01｜认证口径，告别 AI 幻觉",
        description:
          "只有经业务与数据团队确认过的指标和模型才会开放给 AI。不再直接暴露复杂凌乱的底层原始表，确保每一句业务提问都落在可信定义上。",
        tag: "开放上下文层 · 本体 (MDL)",
      },
      {
        num: "02",
        title: "02｜千人千权，权限说了算",
        description:
          "按身份自动生效行级与列级访问控制，无需为不同部门复制数据或维护多套视图。权限在查询生成阶段强制执行，不依赖大模型的“自觉”。",
        tag: "服务端身份 · RLAC 行 + CLAC 列",
      },
      {
        num: "03",
        title: "03｜数据不搬家，跨库统一问数",
        description:
          "直接连接企业现有的 20 种主流数据库与数据仓库，数据留在原地、零迁移成本；同时兼容内部问数应用、聊天助手与主流 AI 智能体，一处治理，处处生效。",
        tag: "20 种数据源 · 零迁移原生直连",
      },
      {
        num: "04",
        title: "04｜结果可验证，全程可审计",
        description:
          "每一次问数结果都透明呈现所用模型、生效角色与实际查询逻辑，让业务方敢用、数据团队敢放权；所有访问与越权拦截自动记录，满足企业安全审计要求。",
        tag: "计算路径溯源 · 放行与拒绝全留痕",
      },
    ],
  },
  scenario: {
    eyebrow: "LIVE ROLE SCENARIO · 千人千权实景推演",
    title: "同一张数据表，千人千权：实时对比不同角色问答结果",
    subtitle:
      "面对同一个自然语言问题，JanusAI 根据调用令牌绑定的服务端角色（janus_access.yml）自动完成行过滤与列拦截，绝不泄露越权指标。",
    promptLabel: "同一个问题",
    question: "“帮我看看本月订单总额和利润率”",
    viewAnalystLabel: "区域分析师视角",
    viewManagerLabel: "业务经理视角",
    viewBothLabel: "双视角同屏对比",
    rlacLabel: "RLAC 行级策略",
    clacLabel: "CLAC 列级策略",
    allowedLabel: "已放行",
    deniedLabel: "已拦截 · 写审计",
    auditToggleShow: "查看底层模型、SQL 改写与审计留痕",
    auditToggleHide: "收起底层执行详情",
    lineageModelLabel: "认证业务模型",
    auditDecisionLabel: "审计决策状态",
    compiledSqlLabel: "janus-core（Rust）改写后下推 SQL（CTE）",
    profiles: [
      {
        id: "regional_analyst",
        roleTitle: "区域分析师视角",
        persona: "华东大区商业分析专员 · 张明（role: east_analyst）",
        tokenBadge: "Bearer · 绑定服务端角色 east_analyst",
        scopeBadge: "受控放行 + 敏感列拦截",
        rlacRule: "RLAC 行过滤：region = '华东区'",
        clacRule: "CLAC 列拦截：profit_margin（受限敏感列 → DENY）",
        summary:
          "系统自动识别身份，仅统计其负责区域的订单数据；针对“利润率”等受限敏感指标，直接拒绝访问并记录审计日志。",
        metrics: [
          {
            label: "本月订单总额（仅华东区）",
            value: "¥12,480,000",
            status: "allowed",
            note: "经 MDL 模型 certified_orders 汇总，已自动叠加区域行权限过滤条件",
          },
          {
            label: "利润率（profit_margin）",
            value: "访问已拒绝",
            status: "denied",
            note: "当前角色无权读取毛利/成本及利润率指标，拦截事件已同步写入审计文件",
          },
        ],
        auditStatus: "PARTIAL_DENIED · 放行 region_order_amount，拦截 profit_margin",
        lineageModel: "certified_sales_orders (MDL v2.4)",
        compiledSql: `WITH scoped_orders AS (
  SELECT order_id, region, order_amount
  FROM dw.fact_commercial_orders
  WHERE region = '华东区' -- [RLAC 服务端强制注入]
    AND order_month = DATE_TRUNC('month', CURRENT_DATE)
)
SELECT
  SUM(order_amount) AS order_total_east
  /* [CLAC BLOCKED] column 'profit_margin' denied for role 'east_analyst' */
FROM scoped_orders;`,
      },
      {
        id: "business_manager",
        roleTitle: "业务经理视角",
        persona: "全国商业化运营经理 · 李华（role: commercial_manager）",
        tokenBadge: "Bearer · 绑定服务端角色 commercial_manager",
        scopeBadge: "全量合规放行 + 血缘可溯源",
        rlacRule: "RLAC 行过滤：ALL_REGIONS（全量授权区域）",
        clacRule: "CLAC 列策略：order_amount & profit_margin → ALLOW",
        summary:
          "同一入口、同一张底层表，即时返回全量区域订单与完整利润指标，并附带清晰的数据来源说明。",
        metrics: [
          {
            label: "本月订单总额（全量区域）",
            value: "¥68,920,000",
            status: "allowed",
            note: "涵盖全国 6 大战区，关联认证口径：含税已确认出库商业订单",
          },
          {
            label: "综合利润率",
            value: "31.4%",
            status: "allowed",
            note: "认证公式：(SUM(net_revenue) - SUM(cogs_cost)) / SUM(net_revenue)",
          },
        ],
        auditStatus: "ALLOWED · 全字段合规放行，完整计算路径已落盘",
        lineageModel: "certified_sales_orders (MDL v2.4)",
        compiledSql: `WITH scoped_orders AS (
  SELECT order_id, region, order_amount, net_revenue, cogs_cost
  FROM dw.fact_commercial_orders
  WHERE order_month = DATE_TRUNC('month', CURRENT_DATE) -- [RLAC: ALL_REGIONS]
)
SELECT
  SUM(order_amount) AS order_total_all,
  ROUND((SUM(net_revenue) - SUM(cogs_cost)) / NULLIF(SUM(net_revenue), 0), 4) AS profit_margin
FROM scoped_orders;`,
      },
    ],
  },
  trustBar: {
    eyebrow: "ENTERPRISE TRUST METRICS · 关键卖点",
    title: "面向企业生产环境的四大硬核承诺",
    metrics: [
      { value: "20 种数据源", label: "原生直连，数据零搬家" },
      { value: "1 套治理规则", label: "多端 AI 智能体统一复用" },
      { value: "行级 + 列级", label: "细粒度角色权限强制隔离" },
      { value: "100% 可溯源", label: "每次查询自带血缘与审计记录" },
    ],
  },
  bottomCta: {
    eyebrow: "GOVERNED ASK-DATA · 开启安全问数",
    title: "让企业的每一个 AI 智能体，都按同一套业务规则安全取数。",
    subtitle:
      "支持接入现有 20 种数据库与数据仓库，快速将 JanusAI 受控语义层与 CrossNow / 卓盈 CRM 及外部编码/对话智能体打通。",
    primaryBtn: "免费体验",
    secondaryBtn: "联系我们定制部署",
  },
};

export const GOVERNED_ASK_DATA_EN: GovernedAskDataContent = {
  hero: {
    eyebrow: "ENTERPRISE GOVERNED ASK-DATA · JANUSAI",
    title:
      "One Data Table, Granular Per-User Access. AI That Knows Your Metrics and Obeys Your Rules.",
    subtitle:
      "Codify business metric definitions and row/column permissions inside one unified semantic layer—ending LLM table-guessing and fragile prompt-based guardrails. Every answer is accurate, compliant, and fully traceable across every AI entrypoint.",
    primaryCta: "Book a Live Demo",
    secondaryCta: "5-Min Interactive Demo",
    anchors: [
      { id: "comparison", num: "01", label: "Why Governed AI" },
      { id: "architecture", num: "02", label: "Janus Architecture" },
      { id: "highlights", num: "03", label: "4 Core Highlights" },
      { id: "interactive-demo", num: "04", label: "Per-Role Demo" },
    ],
  },
  comparison: {
    eyebrow: "PAIN-POINT COMPARISON",
    title: "Why Generic AI Text-to-SQL Cannot Ship to Production",
    subtitle:
      "Direct-to-database LLM queries lack certified business semantics and deterministic access enforcement.",
    colDimension: "Dimension",
    colOrdinary: "Generic AI Ask-Data (Direct DB)",
    colJanus: "JanusAI Governed Ask-Data",
    rows: [
      {
        dimension: "Metric Accuracy",
        ordinary:
          "AI guesses tables and joins independently—plausible-looking SQL that frequently miscalculates",
        janus:
          "Queries strictly against team-reviewed certified business models with one canonical metric definition",
      },
      {
        dimension: "Access Security",
        ordinary:
          "Relies on system prompts asking the LLM to ignore sensitive columns—easily bypassed",
        janus:
          "Server-enforced identity & roles auto-filter sensitive rows (RLAC) and block restricted columns (CLAC)",
      },
      {
        dimension: "Multi-Entry Governance",
        ordinary:
          "Chat copilots, coding agents, and internal apps each maintain fragmented logic",
        janus:
          "Configure rules once and enforce identical metrics and permissions across every AI surface",
      },
      {
        dimension: "Compliance & Audit",
        ordinary:
          "No visibility into what AI queried or how figures were derived",
        janus:
          "Every response carries full calculation lineage; both allowed and denied calls are written to audit logs",
      },
    ],
  },
  architecture: {
    eyebrow: "JANUS ARCHITECTURE",
    title: "Governed Execution Path: From Question to Data",
    subtitle:
      "Whether triggered from coding agents, chat assistants, or MCP hosts, every request passes through the versioned Open Context Layer and janus-core (Rust) planning engine for MDL expansion, CTE rewriting, RLAC/CLAC enforcement, and audit logging.",
  },
  highlights: {
    eyebrow: "FOUR CORE HIGHLIGHTS",
    title: "Built So Business Teams Trust Every Number and Data Teams Safely Delegate",
    items: [
      {
        num: "01",
        title: "01 | Certified Metrics, Zero Hallucinations",
        description:
          "Only business-verified models and metrics are exposed to AI. Raw cryptic warehouse schemas remain shielded so every question resolves onto approved definitions.",
        tag: "Open Context Layer · MDL",
      },
      {
        num: "02",
        title: "02 | Per-User Row & Column Permissions",
        description:
          "Enforce row-level and column-level controls automatically by caller identity—no duplicated datasets or parallel views. Security executes at query planning time, never by LLM goodwill.",
        tag: "Server Identity · RLAC + CLAC",
      },
      {
        num: "03",
        title: "03 | Zero Data Movement Across 20 Sources",
        description:
          "Natively connect 20 enterprise databases and data warehouses where data lives with zero migration cost—governing internal BI apps, chat copilots, and coding agents identically.",
        tag: "20 Sources · Zero Migration",
      },
      {
        num: "04",
        title: "04 | Verifiable Results & Full Auditability",
        description:
          "Inspect the exact certified model, active role, and compiled SQL behind every figure, while all permitted queries and blocked access attempts are logged automatically for audit.",
        tag: "SQL Lineage · Allow & Deny Logs",
      },
    ],
  },
  scenario: {
    eyebrow: "INTERACTIVE ROLE SHOWCASE",
    title: "Same Table, Same Question — Different Authorized Outcomes",
    subtitle:
      "Inspect how JanusAI resolves server-bound roles from Bearer tokens (janus_access.yml) to filter rows and deny restricted columns deterministically.",
    promptLabel: "Identical User Prompt",
    question: '"Show me this month\'s total order revenue and profit margin"',
    viewAnalystLabel: "Regional Analyst",
    viewManagerLabel: "Business Manager",
    viewBothLabel: "Side-by-Side Compare",
    rlacLabel: "RLAC Row Policy",
    clacLabel: "CLAC Column Policy",
    allowedLabel: "Allowed",
    deniedLabel: "Denied · Audited",
    auditToggleShow: "Inspect Certified Model, Compiled SQL & Audit Trace",
    auditToggleHide: "Hide Execution Trace",
    lineageModelLabel: "Certified Business Model",
    auditDecisionLabel: "Audit Decision",
    compiledSqlLabel: "janus-core (Rust) Compiled CTE SQL",
    profiles: [
      {
        id: "regional_analyst",
        roleTitle: "Regional Analyst View",
        persona: "East Region Commercial Analyst · Zhang Ming (role: east_analyst)",
        tokenBadge: "Bearer Token → Server Role: east_analyst",
        scopeBadge: "Scoped Data + Sensitive Column Blocked",
        rlacRule: "RLAC Row Filter: region = 'East China'",
        clacRule: "CLAC Column Block: profit_margin (Restricted → DENY)",
        summary:
          "Caller identity resolves automatically to aggregate East China orders only; requests touching restricted profit margin metrics are blocked cleanly and recorded to the audit file.",
        metrics: [
          {
            label: "Monthly Order Total (East China Only)",
            value: "¥12,480,000",
            status: "allowed",
            note: "Aggregated from MDL model certified_orders with server-injected region predicate",
          },
          {
            label: "Profit Margin (profit_margin)",
            value: "ACCESS DENIED",
            status: "denied",
            note: "Restricted metric blocked by CLAC before SQL execution; denial event logged to audit",
          },
        ],
        auditStatus: "PARTIAL_DENIED · Returned order_total_east, blocked profit_margin",
        lineageModel: "certified_sales_orders (MDL v2.4)",
        compiledSql: `WITH scoped_orders AS (
  SELECT order_id, region, order_amount
  FROM dw.fact_commercial_orders
  WHERE region = 'East China' -- [RLAC server-enforced]
    AND order_month = DATE_TRUNC('month', CURRENT_DATE)
)
SELECT
  SUM(order_amount) AS order_total_east
  /* [CLAC BLOCKED] column 'profit_margin' denied for role 'east_analyst' */
FROM scoped_orders;`,
      },
      {
        id: "business_manager",
        roleTitle: "Business Manager View",
        persona: "National Commercial Manager · Li Hua (role: commercial_manager)",
        tokenBadge: "Bearer Token → Server Role: commercial_manager",
        scopeBadge: "Full Authorized Metrics + Formula Lineage",
        rlacRule: "RLAC Row Scope: ALL_REGIONS",
        clacRule: "CLAC Column Policy: order_amount & profit_margin → ALLOW",
        summary:
          "Through the exact same entrypoint and underlying table, returns national order totals and certified profit margin along with transparent model lineage.",
        metrics: [
          {
            label: "Monthly Order Total (All Regions)",
            value: "¥68,920,000",
            status: "allowed",
            note: "Covers all 6 commercial regions under canonical confirmed invoiced order definition",
          },
          {
            label: "Net Profit Margin",
            value: "31.4%",
            status: "allowed",
            note: "Certified formula: (SUM(net_revenue) - SUM(cogs_cost)) / SUM(net_revenue)",
          },
        ],
        auditStatus: "ALLOWED · Full query lineage and SQL hash recorded",
        lineageModel: "certified_sales_orders (MDL v2.4)",
        compiledSql: `WITH scoped_orders AS (
  SELECT order_id, region, order_amount, net_revenue, cogs_cost
  FROM dw.fact_commercial_orders
  WHERE order_month = DATE_TRUNC('month', CURRENT_DATE) -- [RLAC: ALL_REGIONS]
)
SELECT
  SUM(order_amount) AS order_total_all,
  ROUND((SUM(net_revenue) - SUM(cogs_cost)) / NULLIF(SUM(net_revenue), 0), 4) AS profit_margin
FROM scoped_orders;`,
      },
    ],
  },
  trustBar: {
    eyebrow: "ENTERPRISE GUARANTEES",
    title: "Production-Ready Governance Metrics",
    metrics: [
      { value: "20 Sources", label: "Native connectors, zero data movement" },
      { value: "1 Rule Set", label: "Unified across every AI agent & app" },
      { value: "Row + Column", label: "Strict identity-enforced isolation" },
      { value: "100% Traceable", label: "Lineage & audit log on every call" },
    ],
  },
  bottomCta: {
    eyebrow: "DEPLOY GOVERNED ASK-DATA",
    title: "Ensure Every Enterprise AI Agent Queries Data Under One Governed Rulebook.",
    subtitle:
      "Connect directly to 20 databases and warehouses without copying data, bringing deterministic semantics and RBAC to your BI copilots and coding agents.",
    primaryBtn: "Try Free Demo",
    secondaryBtn: "Contact Us for Custom Deployment",
  },
};

export function getGovernedAskData(lang: Lang): GovernedAskDataContent {
  return lang === "en" ? GOVERNED_ASK_DATA_EN : GOVERNED_ASK_DATA_ZH;
}
