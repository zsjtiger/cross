import type { Metadata } from "next";
import { BASE_PATH } from "@/lib/utils";
import {
  BRAND_INFO,
  CASE_STUDIES,
  FEATURED_RESOURCE,
  NEWS_LIST,
  OPERATIONAL_CHAIN_STEPS,
  RESOURCE_CARDS,
  SOLUTIONS_LIST,
  VERIFIED_CLIENTS,
  ZOYINE_DOMAINS,
  ZOYINE_ROLE_WORKBENCHES,
} from "@/data/site-content";
import { BRAND_INFO_EN } from "@/data/site-content-en";
import { GOVERNED_ASK_DATA_ZH } from "@/data/governed-ask-data";

const DEFAULT_SITE_URL = "https://zsjtiger.github.io/cross";
const rawSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();

export const SITE_URL = rawSiteUrl
  ? rawSiteUrl.replace(/\/+$/, "")
  : BASE_PATH
    ? `https://zsjtiger.github.io${BASE_PATH}`
    : DEFAULT_SITE_URL;

export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

const FILE_EXTENSION_RE = /\.[a-z0-9]+$/i;

export function absoluteUrl(path = "/"): string {
  if (!path || path === "/") {
    return `${SITE_URL}/`;
  }
  const [pathnameAndQuery, hash = ""] = path.split("#");
  const [rawPathname, query = ""] = pathnameAndQuery.split("?");
  const normalizedPathname = rawPathname.startsWith("/")
    ? rawPathname
    : `/${rawPathname}`;

  const withTrailing = FILE_EXTENSION_RE.test(normalizedPathname)
    ? normalizedPathname
    : normalizedPathname.endsWith("/")
      ? normalizedPathname
      : `${normalizedPathname}/`;

  const queryPart = query ? `?${query}` : "";
  const hashPart = hash ? `#${hash}` : "";
  return `${SITE_URL}${withTrailing}${queryPart}${hashPart}`;
}

export interface GeoFaqItem {
  question: string;
  answer: string;
}

export const GEO_FAQS: Record<
  "home" | "crossnow" | "zhuoying" | "governedAskData",
  GeoFaqItem[]
> = {
  home: [
    {
      question: "踏雪科技 CrossNow 是什么公司？主要提供什么产品？",
      answer:
        "北京踏雪科技有限公司（CrossNow）成立于 2022 年 3 月，专注于生命科学与医药商业化智能化。核心产品包括面向医药行业的新一代 AI CRM「卓盈 Zoyine CRM」、企业业务应用与 Agentic AI 平台「CrossNow 平台（含 SmartBuilder）」以及受控智能问数平台「JanusAI（Governed Ask-Data）」。",
    },
    {
      question: "What is CrossNow and who uses it?",
      answer:
        "CrossNow (Beijing CrossNow Technology Co., Ltd.) builds enterprise AI CRM and Agentic AI software for pharmaceutical commercialization and medical affairs. Since its first release in September 2023 with continuous monthly updates, it has served 11+ leading multinational and domestic pharma enterprises including Pfizer, Servier, Allergan, Teva, CR Double-Crane, Huadong Medicine, and Hengrui Pharma.",
    },
    {
      question: "CrossNow 的 Agentic AI 如何保障医药行业高合规要求？",
      answer:
        "CrossNow 在平台层内置模型权限、行权限与列权限三层管控，在受控智能问数（JanusAI）中通过服务端角色与语义层（MDL）在 SQL 规划期强制执行 RLAC 行级过滤与 CLAC 列级拦截，并保留完整血缘溯源与审计日志。",
    },
  ],
  crossnow: [
    {
      question: "CrossNow 平台和 SmartBuilder 的核心能力是什么？",
      answer:
        "CrossNow 平台提供业务模型与业务本体、RecordType 记录类型、主表明细、表单/列表/看板/日历视图及模型/行/列三层权限，支持 PC、平板和手机三端共享同一套数据。管理员可通过 SmartBuilder 可视化配置菜单、字段、页面布局、自动化审批和业务按钮，并支持测试与生产环境导出迁移。",
    },
    {
      question: "How does Agentic AI work inside CrossNow Platform?",
      answer:
        "Employees click business action buttons such as 'Generate Visit Prep' or 'Extract Meeting Tasks' inside a record. The agent combines Business Ontology calls (reading CRM accounts, past visits, conference minutes, preferences, and follow-ups) with external MCP tool calls (medical literature library and clinic schedules) to generate a reviewable, editable 6-dimension checklist.",
    },
  ],
  zhuoying: [
    {
      question: "卓盈 Zoyine CRM 覆盖哪些商业化角色和业务域？",
      answer:
        "卓盈 Zoyine CRM 提供医药代表、地区经理（DSM）、大区经理（RSM）、SFE/市场运营、企业管理层与系统管理员 6 大专属工作台，打通组织、辖区、客户、目标客户、拜访、销量、医院潜力、进院准入、产品、审批流转、权限合规与系统集成 12 大核心业务域。",
    },
    {
      question: "卓盈 Zoyine CRM 支持哪些办公门户与 AI 能力？",
      answer:
        "卓盈 Zoyine CRM 原生集成企业微信、钉钉、飞书与企业统一认证（OAuth2/SAML/LDAP），内置 AI 助手「小夏」支持拜访前循证汇总、拜访后语音速记结构化回填与管理层自然语言问数，并开放 500+ 企业级 REST API 与 100+ 医药商业化 MCP 工具。",
    },
  ],
  governedAskData: [
    {
      question: "什么是受控智能问数（Governed Ask-Data / JanusAI）？",
      answer:
        "JanusAI 受控智能问数将团队审核认证的业务指标口径与行级/列级访问控制（RLAC + CLAC）沉淀在开放上下文语义层（MDL），由 janus-core（Rust）在 SQL CTE 规划阶段强制改写下推，直连 20 种企业数据源、零数据迁移，并对每次放行与拦截写入审计日志。",
    },
    {
      question: "Why is JanusAI safer than direct database text-to-SQL?",
      answer:
        "Direct text-to-SQL relies on LLMs guessing raw tables and system prompts to hide sensitive fields, which can miscalculate metrics or be bypassed. JanusAI restricts queries strictly to certified semantic models and enforces server-side identity-bound RLAC row filters and CLAC column blocks at SQL planning time with full calculation lineage.",
    },
  ],
};

export interface PageMetaInput {
  path: string;
  title: string;
  description: string;
  keywords: string[];
  type?: "website" | "article";
}

export function buildPageMetadata({
  path,
  title,
  description,
  keywords,
  type = "website",
}: PageMetaInput): Metadata {
  const url = absoluteUrl(path);
  const ogImage = absoluteUrl("/crossnow_logo.png");
  const enPath = path === "/" ? "/?lang=en" : `${path}?lang=en`;

  return {
    title,
    description,
    keywords,
    authors: [{ name: BRAND_INFO.legalEntity, url: absoluteUrl("/") }],
    creator: BRAND_INFO.legalEntity,
    publisher: BRAND_INFO.legalEntity,
    category: "Enterprise Software / Life Sciences AI CRM",
    alternates: {
      canonical: url,
      languages: {
        "zh-CN": url,
        en: absoluteUrl(enPath),
        "x-default": url,
      },
      types: {
        "text/plain": [
          { url: absoluteUrl("/llms.txt"), title: "CrossNow LLMs Context Index" },
          {
            url: absoluteUrl("/llms-full.txt"),
            title: "CrossNow Full Bilingual LLM Dossier",
          },
        ],
        "application/feed+json": [
          { url: absoluteUrl("/feed.json"), title: "CrossNow JSON Feed 1.1" },
        ],
        "application/ld+json": [
          {
            url: absoluteUrl("/entity.json"),
            title: "CrossNow Structured Entity Profile",
          },
        ],
      },
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-snippet": -1,
        "max-image-preview": "large",
        "max-video-preview": -1,
      },
    },
    openGraph: {
      type,
      locale: "zh_CN",
      alternateLocale: ["en_US"],
      siteName: "踏雪科技 CrossNow",
      title,
      description,
      url,
      images: [
        {
          url: ogImage,
          width: 538,
          height: 109,
          alt: "踏雪科技 CrossNow — 医药行业 AI CRM 与智能体套件",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}

export function buildRootJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ORG_ID,
        name: BRAND_INFO.legalEntity,
        alternateName: [
          BRAND_INFO.companyCn,
          BRAND_INFO.companyEn,
          BRAND_INFO_EN.legalEntity,
        ],
        url: absoluteUrl("/"),
        logo: {
          "@type": "ImageObject",
          url: absoluteUrl("/crossnow_logo.png"),
          width: 538,
          height: 109,
        },
        image: absoluteUrl("/crossnow_logo.png"),
        foundingDate: "2022-03",
        slogan: `${BRAND_INFO.missionTitle} · ${BRAND_INFO.missionSub}`,
        description: `${BRAND_INFO.missionDesc} ${BRAND_INFO_EN.missionDesc}`,
        email: BRAND_INFO.email,
        telephone: "+86-185-3182-9771",
        address: {
          "@type": "PostalAddress",
          streetAddress: BRAND_INFO.address,
          addressLocality: "北京市朝阳区",
          addressRegion: "Beijing",
          addressCountry: "CN",
        },
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "sales",
            telephone: "+86-185-3182-9771",
            email: BRAND_INFO.email,
            availableLanguage: ["zh-CN", "en"],
            areaServed: "CN",
          },
        ],
        knowsAbout: [
          "Pharmaceutical Commercialization CRM",
          "Life Sciences AI CRM",
          "Agentic AI",
          "SmartBuilder Low-Code Configuration",
          "Business Ontology",
          "Model Context Protocol (MCP)",
          "Governed Ask-Data (JanusAI)",
          "Semantic Layer RLAC and CLAC",
          "Hospital Market Access Management",
          "Sales Force Effectiveness (SFE)",
        ],
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        name: "踏雪科技 CrossNow — 医药行业 AI CRM 与智能体套件",
        alternateName: "CrossNow — Pharma AI CRM & Agentic AI Platform",
        url: absoluteUrl("/"),
        description: BRAND_INFO.missionDesc,
        inLanguage: ["zh-CN", "en"],
        publisher: { "@id": ORG_ID },
      },
    ],
  };
}

function buildBreadcrumb(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

function buildFaqSchema(items: GeoFaqItem[]) {
  return {
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function buildHomeJsonLd() {
  const url = absoluteUrl("/");
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: "踏雪科技 CrossNow — 医药行业 AI CRM 与智能体套件",
        description: BRAND_INFO.missionDesc,
        inLanguage: ["zh-CN", "en"],
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": ORG_ID },
      },
      {
        "@type": "ItemList",
        name: "CrossNow Core Products & Solutions",
        itemListElement: SOLUTIONS_LIST.map((sol, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: sol.title,
          description: sol.description,
          url: absoluteUrl(sol.href),
        })),
      },
      buildFaqSchema(GEO_FAQS.home),
    ],
  };
}

export function buildCrossNowPlatformJsonLd() {
  const url = absoluteUrl("/crossnow");
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: "CrossNow 平台功能介绍 — SmartBuilder 与 Agentic AI 业务平台",
        description:
          "CrossNow 平台支持企业搭建、运行和持续调整业务应用，提供 SmartBuilder 可视化配置、PC/平板/手机三端协同与业务本体 + MCP 双引擎 Agentic AI。",
        inLanguage: ["zh-CN", "en"],
        isPartOf: { "@id": WEBSITE_ID },
      },
      {
        "@type": "SoftwareApplication",
        name: "CrossNow Platform (SmartBuilder & Agentic AI)",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web, iOS, Android, Windows, macOS",
        url,
        provider: { "@id": ORG_ID },
        description:
          "Enterprise low-code business application and Agentic AI platform for life sciences featuring Business Ontology, RecordTypes, model/row/column ACLs, SmartBuilder studio, 500+ APIs, and 100+ pharma MCP tools.",
        featureList: [
          "Business Models & Ontology",
          "RecordType Scenario Configurations",
          "Model, Row, and Column-Level Access Control",
          "SmartBuilder Visual Application Studio",
          "Unified PC, Tablet, and Mobile Sync",
          "Dual-Engine Agentic AI (Business Ontology + MCP)",
          "6-Dimension AI Physician Visit Prep",
          "500+ Open Enterprise REST APIs",
          "100+ Pharmaceutical MCP Tools",
        ],
      },
      buildBreadcrumb([
        { name: "首页", path: "/" },
        { name: "CrossNow 平台", path: "/crossnow" },
      ]),
      buildFaqSchema(GEO_FAQS.crossnow),
    ],
  };
}

export function buildZhuoyingJsonLd() {
  const url = absoluteUrl("/zhuoying");
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: "卓盈 Zoyine CRM — 医药企业商业运营智能化平台",
        description:
          "专为中国药企打造的新一代 AI CRM，包含 6 大商业化角色工作台、12 大核心业务域、AI 助手「小夏」与企微/钉钉/飞书统一门户集成。",
        inLanguage: ["zh-CN", "en"],
        isPartOf: { "@id": WEBSITE_ID },
      },
      {
        "@type": "SoftwareApplication",
        name: "卓盈 Zoyine AI CRM",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web, iOS, Android, WeCom, DingTalk, Feishu",
        url,
        provider: { "@id": ORG_ID },
        description:
          "Pharmaceutical commercial operations AI CRM covering primary care, oncology, and specialty therapies across 6 role workbenches and 12 core business domains.",
        featureList: [
          ...ZOYINE_ROLE_WORKBENCHES.map((r) => `${r.role}: ${r.tagline}`),
          ...ZOYINE_DOMAINS.map((d) => `${d.name}: ${d.desc}`),
          "AI Copilot 小夏 (XiaoXia)",
          "WeCom / DingTalk / Feishu / Enterprise SSO",
        ],
      },
      buildBreadcrumb([
        { name: "首页", path: "/" },
        { name: "卓盈 Zoyine CRM", path: "/zhuoying" },
      ]),
      buildFaqSchema(GEO_FAQS.zhuoying),
    ],
  };
}

export function buildGovernedAskDataJsonLd() {
  const url = absoluteUrl("/governed-ask-data");
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: "受控智能问数（Governed Ask-Data / JanusAI）— 踏雪科技 CrossNow",
        description: GOVERNED_ASK_DATA_ZH.hero.subtitle,
        inLanguage: ["zh-CN", "en"],
        isPartOf: { "@id": WEBSITE_ID },
      },
      {
        "@type": "SoftwareApplication",
        name: "JanusAI 受控智能问数 (Governed Ask-Data)",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Linux, Cloud SaaS, Kubernetes, AWS EKS",
        url,
        provider: { "@id": ORG_ID },
        description:
          "Enterprise semantic-layer natural-language data querying powered by janus-core (Rust), enforcing deterministic RLAC row-level and CLAC column-level access controls at SQL CTE planning time across 20 native data sources with zero data migration.",
        featureList: [
          "Open Context Layer & Certified MDL Semantic Models",
          "janus-core (Rust) SQL CTE Query Rewriting Engine",
          "Server-Side Identity-Bound RLAC (Row-Level) & CLAC (Column-Level) Access Control",
          "20 Native Database & Data Warehouse Connectors with Zero Migration",
          "Full SQL Calculation Lineage & Allow/Deny Audit Logging",
        ],
      },
      buildBreadcrumb([
        { name: "首页", path: "/" },
        { name: "受控智能问数（Governed Ask-Data）", path: "/governed-ask-data" },
      ]),
      buildFaqSchema(GEO_FAQS.governedAskData),
    ],
  };
}

export function buildSolutionsJsonLd() {
  const url = absoluteUrl("/solutions");
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${url}#webpage`,
        url,
        name: "全链条医药商业化解决方案 — 踏雪科技 CrossNow",
        description:
          "从市场策略、阶段主线、两条战线到角色协同与系统能力，助力药企建立高临床价值管线商业化运营闭环。",
        inLanguage: ["zh-CN", "en"],
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": ORG_ID },
      },
      {
        "@type": "ItemList",
        name: "Six Core Pharma Commercialization Solutions",
        itemListElement: SOLUTIONS_LIST.map((sol, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: sol.title,
          description: sol.description,
          url: absoluteUrl(sol.href),
        })),
      },
      {
        "@type": "ItemList",
        name: "5-Step Pharma Commercialization Operational Chain",
        itemListElement: OPERATIONAL_CHAIN_STEPS.map((step, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: `${step.num} ${step.title} — ${step.subtitle}`,
          description: step.highlights.join("；"),
        })),
      },
      buildBreadcrumb([
        { name: "首页", path: "/" },
        { name: "全链条解决方案", path: "/solutions" },
      ]),
    ],
  };
}

export function buildCustomersJsonLd() {
  const url = absoluteUrl("/customers");
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${url}#webpage`,
        url,
        name: "合作客户与行业实践 — 踏雪科技 CrossNow",
        description:
          "与华润双鹤、华东医药、施维雅、辉瑞、恒瑞医药、神州细胞、麓鹏制药、上海医药（科园）、艾尔建、复星凯瑞、梯瓦等领先药企同行。",
        inLanguage: ["zh-CN", "en"],
        isPartOf: { "@id": WEBSITE_ID },
      },
      {
        "@type": "ItemList",
        name: "Verified Pharmaceutical Partners",
        itemListElement: VERIFIED_CLIENTS.map((client, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          item: {
            "@type": "Organization",
            name: client.name,
            alternateName: client.enName,
            description: client.category,
          },
        })),
      },
      {
        "@type": "ItemList",
        name: "Industry Practice Scenarios",
        itemListElement: CASE_STUDIES.map((cs, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: cs.company,
          description: `${cs.subtitle} — ${cs.description}`,
        })),
      },
      buildBreadcrumb([
        { name: "首页", path: "/" },
        { name: "合作客户与行业实践", path: "/customers" },
      ]),
    ],
  };
}

export function buildResourcesJsonLd() {
  const url = absoluteUrl("/resources");
  const resources = [FEATURED_RESOURCE, ...RESOURCE_CARDS];
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${url}#webpage`,
        url,
        name: "资源中心与产品动态 — 踏雪科技 CrossNow",
        description:
          "获取 CrossNow 医药商业化白皮书、卓盈 Zoyine CRM 产品手册、MCP 开放架构白皮书以及踏雪科技最新产品迭代动态。",
        inLanguage: ["zh-CN", "en"],
        isPartOf: { "@id": WEBSITE_ID },
      },
      {
        "@type": "ItemList",
        name: "CrossNow Whitepapers, Guides & Releases",
        itemListElement: [
          ...resources.map((res, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            item: {
              "@type": "TechArticle",
              headline: res.title,
              articleSection: res.category,
              description: `${res.summary} ${res.highlights.join("；")}`,
              author: { "@id": ORG_ID },
              publisher: { "@id": ORG_ID },
              url,
            },
          })),
          ...NEWS_LIST.map((news, idx) => ({
            "@type": "ListItem",
            position: resources.length + idx + 1,
            item: {
              "@type": "NewsArticle",
              headline: news.title,
              datePublished: `${news.date}-01`,
              articleSection: news.category,
              description: `${news.summary} ${news.highlights.join("；")}`,
              author: { "@id": ORG_ID },
              publisher: { "@id": ORG_ID },
              url: absoluteUrl("/resources#news"),
            },
          })),
        ],
      },
      buildBreadcrumb([
        { name: "首页", path: "/" },
        { name: "资源中心与产品动态", path: "/resources" },
      ]),
    ],
  };
}

export function buildAboutJsonLd() {
  const url = absoluteUrl("/about");
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        "@id": `${url}#webpage`,
        url,
        name: "关于踏雪科技 CrossNow — 专注于生命科学商业化智能化",
        description: BRAND_INFO.missionDesc,
        inLanguage: ["zh-CN", "en"],
        isPartOf: { "@id": WEBSITE_ID },
        mainEntity: { "@id": ORG_ID },
      },
      buildBreadcrumb([
        { name: "首页", path: "/" },
        { name: "关于我们", path: "/about" },
      ]),
    ],
  };
}

export function buildContactJsonLd() {
  const url = absoluteUrl("/contact");
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ContactPage",
        "@id": `${url}#webpage`,
        url,
        name: "联系我们与预约演示 — 踏雪科技 CrossNow",
        description: `联系${BRAND_INFO.legalEntity}，预约卓盈 Zoyine CRM 与 CrossNow AI 智能体套件演示。地址：${BRAND_INFO.address}`,
        inLanguage: ["zh-CN", "en"],
        isPartOf: { "@id": WEBSITE_ID },
        mainEntity: { "@id": ORG_ID },
      },
      buildBreadcrumb([
        { name: "首页", path: "/" },
        { name: "联系我们", path: "/contact" },
      ]),
    ],
  };
}
