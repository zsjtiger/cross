import {
  AGENTIC_AI_CAPABILITIES,
  AI_EVOLUTION_STAGES,
  AI_KPI_STRIP,
  BRAND_INFO,
  CASE_STUDIES,
  CROSSNOW_PLATFORM_OVERVIEW,
  FEATURED_RESOURCE,
  MULTI_DEVICE_ACCESS,
  NEWS_LIST,
  OPERATIONAL_CHAIN_STEPS,
  PLATFORM_FOUNDATION_CAPABILITIES,
  PRACTICE_PILLARS,
  RESOURCE_CARDS,
  SMARTBUILDER_CAPABILITIES,
  SOLUTIONS_LIST,
  VALUE_PILLARS,
  VERIFIED_CLIENTS,
  VISIT_PREP_SCENARIO,
  ZOYINE_DOMAINS,
  ZOYINE_ROLE_WORKBENCHES,
} from "@/data/site-content";
import {
  AGENTIC_AI_CAPABILITIES_EN,
  AI_EVOLUTION_STAGES_EN,
  BRAND_INFO_EN,
  CASE_STUDIES_EN,
  CROSSNOW_PLATFORM_OVERVIEW_EN,
  FEATURED_RESOURCE_EN,
  MULTI_DEVICE_ACCESS_EN,
  NEWS_LIST_EN,
  OPERATIONAL_CHAIN_STEPS_EN,
  PLATFORM_FOUNDATION_CAPABILITIES_EN,
  RESOURCE_CARDS_EN,
  SMARTBUILDER_CAPABILITIES_EN,
  SOLUTIONS_LIST_EN,
  VERIFIED_CLIENTS_EN,
  VISIT_PREP_SCENARIO_EN,
  ZOYINE_DOMAINS_EN,
  ZOYINE_ROLE_WORKBENCHES_EN,
} from "@/data/site-content-en";
import {
  GOVERNED_ASK_DATA_EN,
  GOVERNED_ASK_DATA_ZH,
} from "@/data/governed-ask-data";
import { UI_STRINGS } from "@/data/i18n";
import { absoluteUrl, GEO_FAQS, SITE_URL } from "@/lib/seo";

export function buildLlmsTxt(): string {
  const resources = [FEATURED_RESOURCE, ...RESOURCE_CARDS];
  const resourcesEn = [FEATURED_RESOURCE_EN, ...RESOURCE_CARDS_EN];

  return `# ${BRAND_INFO.companyCn} ${BRAND_INFO.companyEn} — 医药行业 AI CRM 与智能体套件 (Pharma AI CRM & Agentic AI Platform)

> ${BRAND_INFO.missionTitle} · ${BRAND_INFO.missionSub}
> ${BRAND_INFO_EN.missionTitle}. ${BRAND_INFO_EN.missionSub}

- Canonical URL: ${absoluteUrl("/")}
- Legal Entity: ${BRAND_INFO.legalEntity} (${BRAND_INFO_EN.legalEntity})
- Founded: 2022-03 | First Product Release: 2023-09 (continuous monthly updates)
- Headquarters: ${BRAND_INFO.address} (${BRAND_INFO_EN.address})
- Contact: ${BRAND_INFO.email} | ${BRAND_INFO_EN.phone}
- ICP Filing: ${BRAND_INFO.icpPrimary} / ${BRAND_INFO.icpSecondary}
- Full LLM Corpus: ${absoluteUrl("/llms-full.txt")}
- Structured Entity Graph: ${absoluteUrl("/entity.json")}
- JSON Feed 1.1: ${absoluteUrl("/feed.json")}
- XML Sitemap: ${absoluteUrl("/sitemap.xml")}

## Core Pages

- [首页 Home](${absoluteUrl("/")}): 踏雪科技 CrossNow 官方网站首页，概览 CrossNow AI 与智能体套件、AI 演进三阶段、6 大商业化解决方案及合作药企。
- [CrossNow 平台 CrossNow Platform](${absoluteUrl("/crossnow")}): 企业业务应用与 Agentic AI 平台，含业务模型与本体、RecordType、三层权限、PC/平板/手机三端同步、SmartBuilder 可视化配置与「生成拜访准备」应用示例。
- [卓盈 Zoyine CRM](${absoluteUrl("/zhuoying")}): 专为中国药企打造的新一代 AI CRM，涵盖 6 大商业化角色工作台、12 大核心业务域、AI 助手「小夏」及企业微信/钉钉/飞书/SSO 统一门户集成。
- [受控智能问数 Governed Ask-Data (JanusAI)](${absoluteUrl("/governed-ask-data")}): 基于统一语义层（MDL）与 janus-core（Rust）引擎的自然语言智能问数平台，在 SQL CTE 规划阶段强制执行行级（RLAC）与列级（CLAC）权限隔离，原生直连 20 种数据源、零迁移且全量审计。
- [解决方案 Solutions](${absoluteUrl("/solutions")}): 全链条医药商业化解决方案矩阵（卓盈 CRM、市场准入、主数据与医生洞察、医学循证与合规学术、BI 洞察、受控智能问数）与五步运营闭环。
- [客户与实践 Customers & Practices](${absoluteUrl("/customers")}): 11+ 领先跨国原研与本土创新药企合作名录及 4 大行业商业化标杆实践场景。
- [资源中心 Resources & News](${absoluteUrl("/resources")}): 行业白皮书、卓盈 CRM 全景手册、市场准入方法论、MCP 开放架构白皮书及月度产品发布动态。
- [关于踏雪科技 About CrossNow](${absoluteUrl("/about")}): 企业使命、发展历程里程碑（2022–2026+）、业务实践支柱及北京总部联系信息。
- [联系与预约演示 Contact & Book Demo](${absoluteUrl("/contact")}): 在线预约产品演示、商业化咨询与官方直联通道。

## Key Products & Technical Differentiators

- **CrossNow Platform & SmartBuilder**: Visual low-code business app builder with Business Ontology, RecordTypes, master-detail records, Form/List/Kanban/Calendar views, Model/Row/Column ACLs, cross-environment export/migration, and unified PC/Tablet/Mobile execution.
- **Agentic AI (Dual-Engine Ontology + MCP)**: Action buttons (e.g., "生成拜访准备 / Generate Visit Prep", "提取会议待办 / Extract Meeting Tasks") trigger agents that combine internal Business Ontology graph traversal with external MCP tool calls (medical knowledge library, physician clinic schedules) to output verifiable, editable 6-dimension recommendations.
- **卓盈 Zoyine AI CRM**: Tailored for primary care, oncology, and rare-disease commercialization across 6 role workbenches (医药代表 / Rep, 地区经理 / DSM, 大区经理 / RSM, SFE / Commercial Ops, 企业管理层 / Executive, 系统管理员 / Admin), 12 business domains, embedded AI Copilot 「小夏」(XiaoXia), 500+ enterprise REST APIs, and 100+ pharmaceutical MCP tools.
- **受控智能问数 Governed Ask-Data (JanusAI)**: Deterministic semantic-layer natural-language analytics powered by \`janus-core\` (Rust). Enforces server-side identity-bound RLAC (row-level) and CLAC (column-level) controls at SQL CTE planning time across 20 native database/warehouse connectors with zero data movement and 100% SQL lineage + allow/deny audit logging.

## Featured Pharmaceutical Clients

${VERIFIED_CLIENTS.map(
  (c) => `- **${c.name}** (${c.enName}) — ${c.category}`
).join("\n")}

## Whitepapers, Guides & Releases

${resources
  .map((r, i) => `- **${r.title}** (${r.category} | ${resourcesEn[i]?.title ?? ""}): ${r.summary}`)
  .join("\n")}
${NEWS_LIST.map(
  (n, i) => `- **${n.title}** (${n.date}, ${n.category} | ${NEWS_LIST_EN[i]?.title ?? ""}): ${n.summary}`
).join("\n")}

## Optional

- [Full Bilingual LLM Dossier (\`llms-full.txt\`)](${absoluteUrl("/llms-full.txt")}): Complete plain-text Markdown specification of all products, capabilities, 5-step operational chain, JanusAI SQL/RBAC walkthrough, case studies, resources, news, and FAQs in Chinese and English.
- [Structured Entity Profile (\`entity.json\`)](${absoluteUrl("/entity.json")}): Machine-readable JSON profile of CrossNow organization, products, solutions, clients, case studies, resources, news, and FAQ.
- [JSON Feed (\`feed.json\`)](${absoluteUrl("/feed.json")}): JSON Feed 1.1 stream of CrossNow product releases and whitepapers.
- [XML Sitemap (\`sitemap.xml\`)](${absoluteUrl("/sitemap.xml")}): Complete sitemap of all public pages.
`;
}

export function buildLlmsFullTxt(): string {
  const resources = [FEATURED_RESOURCE, ...RESOURCE_CARDS];
  const resourcesEn = [FEATURED_RESOURCE_EN, ...RESOURCE_CARDS_EN];
  const allFaqs = [
    ...GEO_FAQS.home,
    ...GEO_FAQS.crossnow,
    ...GEO_FAQS.zhuoying,
    ...GEO_FAQS.governedAskData,
  ];

  return `# ${BRAND_INFO.companyCn} ${BRAND_INFO.companyEn} — Full Bilingual Context for LLMs

> ${BRAND_INFO.missionTitle} · ${BRAND_INFO.missionSub}
> ${BRAND_INFO_EN.missionTitle}. ${BRAND_INFO_EN.missionSub}

Canonical URL: ${absoluteUrl("/")}
LLM Index: ${absoluteUrl("/llms.txt")}
Structured Entity JSON: ${absoluteUrl("/entity.json")}
JSON Feed: ${absoluteUrl("/feed.json")}
XML Sitemap: ${absoluteUrl("/sitemap.xml")}

---

## 1. Company Overview & Mission (企业概览与使命)

### 中文
- 企业全称：${BRAND_INFO.legalEntity}（简称：${BRAND_INFO.companyCn} / ${BRAND_INFO.companyEn}）
- 成立时间：${BRAND_INFO.founded} | 首款产品发布：${BRAND_INFO.firstRelease}（持续月度迭代至今）
- 核心使命：${BRAND_INFO.missionTitle}（${BRAND_INFO.missionSub}）
- 简介：${BRAND_INFO.missionDesc}
- 总部地址：${BRAND_INFO.address}
- 官方热线：${BRAND_INFO.phone} | 咨询邮箱：${BRAND_INFO.email}
- 备案信息：${BRAND_INFO.icpPrimary} / ${BRAND_INFO.icpSecondary}

### English
- Legal Entity: ${BRAND_INFO_EN.legalEntity} (${BRAND_INFO_EN.companyEn})
- Founded: ${BRAND_INFO_EN.founded} | First Product Release: ${BRAND_INFO_EN.firstRelease} (continuous monthly updates)
- Mission: ${BRAND_INFO_EN.missionTitle} — ${BRAND_INFO_EN.missionSub}
- Overview: ${BRAND_INFO_EN.missionDesc}
- Headquarters: ${BRAND_INFO_EN.address}
- Phone: ${BRAND_INFO_EN.phone} | Email: ${BRAND_INFO_EN.email}

### Value Pillars & Operational Practice (价值主张与业务实践)
${VALUE_PILLARS.map((v) => `- **${v.title}**: ${v.description}`).join("\n")}
${PRACTICE_PILLARS.map((p) => `- **${p.title}**: ${p.description}`).join("\n")}

---

## 2. CrossNow Platform: Business Apps, SmartBuilder & Agentic AI

URL: ${absoluteUrl("/crossnow")}

### Overview
- **ZH**: ${CROSSNOW_PLATFORM_OVERVIEW.lead}
- **EN**: ${CROSSNOW_PLATFORM_OVERVIEW_EN.lead}

### Key Platform KPIs
${AI_KPI_STRIP.map((k) => `- **${k.value}**: ${k.label}`).join("\n")}

### 2.1 Core Foundation Capabilities (平台基础能力)
${PLATFORM_FOUNDATION_CAPABILITIES.map(
  (c, i) =>
    `- **${c.title}** (${PLATFORM_FOUNDATION_CAPABILITIES_EN[i]?.title ?? ""}): ${c.summary} [Tags: ${c.tags.join(", ")}]`
).join("\n")}

### 2.2 Unified Multi-Device Access (PC / Tablet / Mobile 三端同源协同)
- Tagline (ZH): ${MULTI_DEVICE_ACCESS.tagline}
- Tagline (EN): ${MULTI_DEVICE_ACCESS_EN.tagline}
${MULTI_DEVICE_ACCESS.devices
  .map(
    (d, i) =>
      `- **${d.terminal} (${MULTI_DEVICE_ACCESS_EN.devices[i]?.terminal ?? ""})** [${d.badge}]: ${d.description} — Scenarios: ${d.scenarios.join(" | ")}`
  )
  .join("\n")}

### 2.3 SmartBuilder Visual Configuration Studio (可视化配置平台)
${SMARTBUILDER_CAPABILITIES.map(
  (c, i) =>
    `- **${c.title}** (${SMARTBUILDER_CAPABILITIES_EN[i]?.title ?? ""}): ${c.summary}`
).join("\n")}

### 2.4 Agentic AI Capabilities & 3-Stage Evolution (智能体能力与三阶段演进)
${AGENTIC_AI_CAPABILITIES.map(
  (c, i) =>
    `- **${c.title}** (${AGENTIC_AI_CAPABILITIES_EN[i]?.title ?? ""}): ${c.summary}`
).join("\n")}

#### Three-Stage Industry Evolution (从 SaaS CRM 到 AI to Agent)
${AI_EVOLUTION_STAGES.map(
  (s, i) =>
    `- **${s.stageTag}: ${s.title}** (${AI_EVOLUTION_STAGES_EN[i]?.title ?? ""}) — ${s.subtitle}: ${s.description}`
).join("\n")}

### 2.5 Application Example: AI Visit Prep Checklist (「生成拜访准备」应用示例)
- Background (ZH): ${VISIT_PREP_SCENARIO.background}
- Process (ZH): ${VISIT_PREP_SCENARIO.processNote}
- Background (EN): ${VISIT_PREP_SCENARIO_EN.background}
${VISIT_PREP_SCENARIO.dimensions
  .map(
    (d, i) =>
      `- **${d.label}** (${VISIT_PREP_SCENARIO_EN.dimensions[i]?.label ?? ""}): ${d.content}`
  )
  .join("\n")}

---

## 3. 卓盈 Zoyine AI CRM

URL: ${absoluteUrl("/zhuoying")}

### 3.1 Six Dedicated Commercial Role Workbenches (6 大角色工作台)
${ZOYINE_ROLE_WORKBENCHES.map(
  (w, i) =>
    `#### ${w.role} (${ZOYINE_ROLE_WORKBENCHES_EN[i]?.role ?? ""}) — ${w.tagline}\n${w.capabilities
      .map((cap) => `- ${cap}`)
      .join("\n")}`
).join("\n\n")}

### 3.2 Twelve Core Business Domains (12 大核心业务域)
${ZOYINE_DOMAINS.map(
  (d, i) =>
    `- **${d.code}. ${d.name}** (${ZOYINE_DOMAINS_EN[i]?.name ?? ""}): ${d.desc}`
).join("\n")}

### 3.3 AI Copilot「小夏」(XiaoXia) & Multi-Portal Integration
${UI_STRINGS.zh.zhuoyingPage.aiPoints.map((p) => `- ${p}`).join("\n")}
${UI_STRINGS.zh.zhuoyingPage.portals
  .map((p) => `- **${p.name}**: ${p.desc}`)
  .join("\n")}

---

## 4. 受控智能问数 Governed Ask-Data (JanusAI)

URL: ${absoluteUrl("/governed-ask-data")}

- **ZH**: ${GOVERNED_ASK_DATA_ZH.hero.title} — ${GOVERNED_ASK_DATA_ZH.hero.subtitle}
- **EN**: ${GOVERNED_ASK_DATA_EN.hero.title} — ${GOVERNED_ASK_DATA_EN.hero.subtitle}

### 4.1 Comparison vs Generic Direct-DB Text-to-SQL
${GOVERNED_ASK_DATA_ZH.comparison.rows
  .map(
    (r, i) =>
      `- **${r.dimension} (${GOVERNED_ASK_DATA_EN.comparison.rows[i]?.dimension ?? ""})**: Ordinary AI = "${r.ordinary}" vs JanusAI = "${r.janus}"`
  )
  .join("\n")}

### 4.2 Architecture & Four Core Highlights
- Architecture (ZH): ${GOVERNED_ASK_DATA_ZH.architecture.subtitle}
- Architecture (EN): ${GOVERNED_ASK_DATA_EN.architecture.subtitle}
${GOVERNED_ASK_DATA_ZH.highlights.items
  .map((h) => `- **${h.title}** [${h.tag}]: ${h.description}`)
  .join("\n")}

### 4.3 Enterprise Trust Metrics
${GOVERNED_ASK_DATA_ZH.trustBar.metrics
  .map((m) => `- **${m.value}**: ${m.label}`)
  .join("\n")}

### 4.4 Live Per-Role Scenario Walkthrough (${GOVERNED_ASK_DATA_ZH.scenario.question})
${GOVERNED_ASK_DATA_ZH.scenario.profiles
  .map(
    (p) =>
      `#### ${p.roleTitle} (${p.persona})\n- ${p.rlacRule}\n- ${p.clacRule}\n- Summary: ${p.summary}\n- Lineage Model: ${p.lineageModel} | Audit: ${p.auditStatus}\n- Metrics: ${p.metrics
        .map((m) => `${m.label}: ${m.value} (${m.status})`)
        .join("; ")}\n\`\`\`sql\n${p.compiledSql}\n\`\`\``
  )
  .join("\n\n")}

---

## 5. Full-Chain Pharma Commercialization Solutions (全链条解决方案)

URL: ${absoluteUrl("/solutions")}

### Six Core Solution Pillars
${SOLUTIONS_LIST.map(
  (s, i) =>
    `- **${s.title}** (${SOLUTIONS_LIST_EN[i]?.title ?? ""}) [${absoluteUrl(s.href)}]: ${s.description}`
).join("\n")}

### Five-Step End-to-End Operational Chain (五步端到端执行闭环)
${OPERATIONAL_CHAIN_STEPS.map(
  (step, i) =>
    `#### ${step.num} ${step.title} (${OPERATIONAL_CHAIN_STEPS_EN[i]?.title ?? ""}) — ${step.subtitle}\n${step.highlights
      .map((h) => `- ${h}`)
      .join("\n")}`
).join("\n\n")}

---

## 6. Verified Pharmaceutical Clients & Case Studies (合作客户与行业实践)

URL: ${absoluteUrl("/customers")}

### Verified Pharma Partners (${VERIFIED_CLIENTS.length}+ Leading Enterprises)
${VERIFIED_CLIENTS.map(
  (c, i) =>
    `- **${c.name}** (${VERIFIED_CLIENTS_EN[i]?.name ?? c.enName}) — ${c.category}`
).join("\n")}

### Four Commercialization Practice Scenarios
${CASE_STUDIES.map(
  (cs, i) =>
    `#### ${cs.company} (${CASE_STUDIES_EN[i]?.company ?? ""})\n- Subtitle: ${cs.subtitle}\n- Description: ${cs.description}\n- Tags: ${cs.tags.join(", ")}\n- Outcomes: ${cs.outcomes.join(" | ")}`
).join("\n\n")}

---

## 7. Whitepapers, Guides & Product Releases (资源中心与动态)

URL: ${absoluteUrl("/resources")}

### Whitepapers & Guides
${resources
  .map(
    (r, i) =>
      `#### ${r.title} (${resourcesEn[i]?.title ?? ""})\n- Category: ${r.category}${r.date ? ` | Date: ${r.date}` : ""}\n- Summary: ${r.summary}\n- Highlights:\n${r.highlights
        .map((h) => `  - ${h}`)
        .join("\n")}`
  )
  .join("\n\n")}

### News & Product Releases
${NEWS_LIST.map(
  (n, i) =>
    `#### [${n.date}] ${n.title} (${NEWS_LIST_EN[i]?.title ?? ""})\n- Category: ${n.category}\n- Summary: ${n.summary}\n- Highlights:\n${n.highlights
      .map((h) => `  - ${h}`)
      .join("\n")}`
).join("\n\n")}

---

## 8. Frequently Asked Questions (常见问题)

${allFaqs.map((f) => `### Q: ${f.question}\n${f.answer}`).join("\n\n")}
`;
}

export function buildEntityJson() {
  const resources = [FEATURED_RESOURCE, ...RESOURCE_CARDS];
  const resourcesEn = [FEATURED_RESOURCE_EN, ...RESOURCE_CARDS_EN];

  return {
    schema_version: "1.0",
    generated_for: "Generative Engine Optimization (GEO)",
    site_url: SITE_URL,
    canonical_url: absoluteUrl("/"),
    llms_txt: absoluteUrl("/llms.txt"),
    llms_full_txt: absoluteUrl("/llms-full.txt"),
    feed_json: absoluteUrl("/feed.json"),
    sitemap_xml: absoluteUrl("/sitemap.xml"),
    organization: {
      name_zh: BRAND_INFO.legalEntity,
      short_name_zh: BRAND_INFO.companyCn,
      name_en: BRAND_INFO_EN.legalEntity,
      brand: BRAND_INFO.companyEn,
      founded: "2022-03",
      first_product_release: "2023-09",
      release_cadence: "Monthly continuous iteration",
      mission_zh: `${BRAND_INFO.missionTitle}（${BRAND_INFO.missionSub}）`,
      mission_en: `${BRAND_INFO_EN.missionTitle} — ${BRAND_INFO_EN.missionSub}`,
      description_zh: BRAND_INFO.missionDesc,
      description_en: BRAND_INFO_EN.missionDesc,
      address_zh: BRAND_INFO.address,
      address_en: BRAND_INFO_EN.address,
      phone: BRAND_INFO_EN.phone,
      email: BRAND_INFO.email,
      icp_filings: [BRAND_INFO.icpPrimary, BRAND_INFO.icpSecondary],
    },
    pages: [
      { path: "/", url: absoluteUrl("/"), title: "首页 | 踏雪科技 CrossNow" },
      {
        path: "/crossnow",
        url: absoluteUrl("/crossnow"),
        title: "CrossNow 平台 | SmartBuilder & Agentic AI",
      },
      {
        path: "/zhuoying",
        url: absoluteUrl("/zhuoying"),
        title: "卓盈 Zoyine CRM | 医药企业商业运营智能化平台",
      },
      {
        path: "/governed-ask-data",
        url: absoluteUrl("/governed-ask-data"),
        title: "受控智能问数 (Governed Ask-Data / JanusAI)",
      },
      {
        path: "/solutions",
        url: absoluteUrl("/solutions"),
        title: "全链条医药商业化解决方案",
      },
      {
        path: "/customers",
        url: absoluteUrl("/customers"),
        title: "合作客户与行业实践",
      },
      {
        path: "/resources",
        url: absoluteUrl("/resources"),
        title: "资源中心与产品动态",
      },
      {
        path: "/about",
        url: absoluteUrl("/about"),
        title: "关于踏雪科技 CrossNow",
      },
      {
        path: "/contact",
        url: absoluteUrl("/contact"),
        title: "联系我们与预约演示",
      },
    ],
    products: [
      {
        id: "crossnow-platform",
        name_zh: "CrossNow 平台（SmartBuilder 与 Agentic AI）",
        name_en: "CrossNow Platform (SmartBuilder & Agentic AI)",
        url: absoluteUrl("/crossnow"),
        summary_zh: CROSSNOW_PLATFORM_OVERVIEW.lead,
        summary_en: CROSSNOW_PLATFORM_OVERVIEW_EN.lead,
        foundation_capabilities: PLATFORM_FOUNDATION_CAPABILITIES.map((c) => c.title),
        smartbuilder_capabilities: SMARTBUILDER_CAPABILITIES.map((c) => c.title),
        agentic_ai_capabilities: AGENTIC_AI_CAPABILITIES.map((c) => c.title),
        metrics: {
          open_apis: "500+",
          pharma_mcp_tools: "100+",
          terminals: ["PC", "Tablet", "Mobile"],
        },
      },
      {
        id: "zoyine-crm",
        name_zh: "卓盈 Zoyine CRM",
        name_en: "Zoyine AI CRM",
        url: absoluteUrl("/zhuoying"),
        summary_zh: UI_STRINGS.zh.zhuoyingPage.desc,
        summary_en: UI_STRINGS.en.zhuoyingPage.desc,
        workbenches: ZOYINE_ROLE_WORKBENCHES.map((w) => w.role),
        business_domains: ZOYINE_DOMAINS.map((d) => `${d.code} ${d.name}`),
        ai_copilot: "小夏 (XiaoXia)",
        portals: ["WeCom (企业微信)", "DingTalk (钉钉)", "Feishu (飞书)", "Enterprise SSO"],
      },
      {
        id: "governed-ask-data",
        name_zh: "JanusAI 受控智能问数 (Governed Ask-Data)",
        name_en: "JanusAI Governed Ask-Data",
        url: absoluteUrl("/governed-ask-data"),
        summary_zh: GOVERNED_ASK_DATA_ZH.hero.subtitle,
        summary_en: GOVERNED_ASK_DATA_EN.hero.subtitle,
        engine: "janus-core (Rust)",
        semantic_layer: "Open Context Layer / Certified MDL",
        security_controls: ["RLAC (Row-Level Access Control)", "CLAC (Column-Level Access Control)"],
        native_connectors: 20,
        zero_data_migration: true,
        audit_and_lineage: true,
      },
    ],
    solutions: SOLUTIONS_LIST.map((s, i) => ({
      id: s.id,
      title_zh: s.title,
      title_en: SOLUTIONS_LIST_EN[i]?.title ?? "",
      description_zh: s.description,
      description_en: SOLUTIONS_LIST_EN[i]?.description ?? "",
      url: absoluteUrl(s.href),
    })),
    operational_chain: OPERATIONAL_CHAIN_STEPS,
    clients: VERIFIED_CLIENTS,
    case_studies: CASE_STUDIES,
    resources: resources.map((r, i) => ({
      id: r.id,
      category: r.category,
      title_zh: r.title,
      title_en: resourcesEn[i]?.title ?? "",
      summary_zh: r.summary,
      summary_en: resourcesEn[i]?.summary ?? "",
      highlights_zh: r.highlights,
      url: absoluteUrl("/resources"),
    })),
    news: NEWS_LIST.map((n, i) => ({
      id: n.id,
      date: n.date,
      category: n.category,
      title_zh: n.title,
      title_en: NEWS_LIST_EN[i]?.title ?? "",
      summary_zh: n.summary,
      summary_en: NEWS_LIST_EN[i]?.summary ?? "",
      highlights_zh: n.highlights,
      url: absoluteUrl("/resources#news"),
    })),
    faq: [
      ...GEO_FAQS.home,
      ...GEO_FAQS.crossnow,
      ...GEO_FAQS.zhuoying,
      ...GEO_FAQS.governedAskData,
    ],
  };
}

export function buildFeedJson() {
  const resources = [FEATURED_RESOURCE, ...RESOURCE_CARDS];
  const resourcesEn = [FEATURED_RESOURCE_EN, ...RESOURCE_CARDS_EN];

  return {
    version: "https://jsonfeed.org/version/1.1",
    title: "踏雪科技 CrossNow — 产品动态与行业资源",
    home_page_url: absoluteUrl("/"),
    feed_url: absoluteUrl("/feed.json"),
    description: `${BRAND_INFO.missionDesc} ${BRAND_INFO_EN.missionDesc}`,
    authors: [
      {
        name: BRAND_INFO.legalEntity,
        url: absoluteUrl("/"),
      },
    ],
    items: [
      ...NEWS_LIST.map((news, idx) => ({
        id: `${absoluteUrl("/resources")}#${news.id}`,
        url: absoluteUrl(`/resources#news`),
        title: `${news.title} (${NEWS_LIST_EN[idx]?.title ?? ""})`,
        summary: news.summary,
        content_text: [
          news.summary,
          ...news.highlights,
          NEWS_LIST_EN[idx]?.summary ?? "",
          ...(NEWS_LIST_EN[idx]?.highlights ?? []),
        ]
          .filter(Boolean)
          .join("\n"),
        date_published: `${news.date}-01T00:00:00+08:00`,
        language: "zh-CN",
        tags: ["CrossNow", news.category],
      })),
      ...resources.map((res, idx) => ({
        id: `${absoluteUrl("/resources")}#${res.id}`,
        url: absoluteUrl("/resources"),
        title: `${res.title} (${resourcesEn[idx]?.title ?? ""})`,
        summary: res.summary,
        content_text: [
          res.summary,
          ...res.highlights,
          resourcesEn[idx]?.summary ?? "",
          ...(resourcesEn[idx]?.highlights ?? []),
        ]
          .filter(Boolean)
          .join("\n"),
        language: "zh-CN",
        tags: ["CrossNow", res.category],
      })),
    ],
  };
}
