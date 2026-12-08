"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  X,
  Search,
  CheckCircle2,
  ArrowUpRight,
  Phone,
  Mail,
  ShieldCheck,
  Sparkles,
  Loader2,
  AlertCircle,
} from "lucide-react";
import { useSiteModals } from "./SiteModalContext";
import { useSiteContent } from "@/data/i18n";
import { CrossNowLogo } from "./CrossNowLogo";
import { submitDemoRequest } from "@/lib/demo-requests";

export function InteractiveModals() {
  const {
    consultOpen,
    consultTopic,
    setConsultTopic,
    closeConsultModal,
    searchOpen,
    closeSearchModal,
    authOpen,
    closeAuthModal,
    articleItem,
    closeArticleModal,
    openConsultModal,
  } = useSiteModals();

  const { content, ui, isEn, lang } = useSiteContent();

  // Consultation Form State
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [contact, setContact] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [consultSubmitting, setConsultSubmitting] = useState(false);
  const [consultError, setConsultError] = useState<string | null>(null);

  const activeTopic = consultTopic || ui.modals.topicOptions[0];

  // Search State
  const [query, setQuery] = useState("");

  // Auth Modal State
  const [authTab, setAuthTab] = useState<"login" | "register">("login");
  const [authIdentifier, setAuthIdentifier] = useState("");
  const [authPassword, setAuthPassword] = useState("");
  const [authSubmitted, setAuthSubmitted] = useState(false);
  const [authSubmitting, setAuthSubmitting] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const searchableItems = useMemo(() => {
    const pages = isEn
      ? [
          {
            title: "CrossNow Platform — Foundation, Ontology & Multi-Device Access",
            category: "Platform",
            desc: "Models, business ontology, RecordType, 3-layer permissions & PC/Tablet/Mobile sync",
            href: "/crossnow#foundation",
          },
          {
            title: "SmartBuilder Visual Application Studio",
            category: "Platform",
            desc: "Configure models, fields, page layouts, action buttons, automation & environment migration",
            href: "/crossnow#smartbuilder",
          },
          {
            title: "Agentic AI — Business Ontology & External MCP Calls",
            category: "Agentic AI",
            desc: "Trigger role-based agents from business buttons with ontology & MCP tool invocation",
            href: "/crossnow#agentic-ai",
          },
          {
            title: "Use Case: Generate HCP Visit Prep & Next-Visit Advice",
            category: "Use Case",
            desc: "Synthesize target physician, visit slot, clinical materials, HCP preferences & next-visit advice",
            href: "/crossnow#visit-prep-demo",
          },
          {
            title: "Zoyine AI CRM — Intelligent Commercial Operations",
            category: "CRM",
            desc: "6 role workbenches, 12 core business domains, AI Copilot 'XiaoXia'",
            href: "/zhuoying",
          },
          {
            title: "Governed Ask-Data (JanusAI) — Enterprise Semantic Query & RBAC",
            category: "Solutions",
            desc: "Unified semantic layer with RLAC/CLAC row & column permissions, 20 data sources & audit trail",
            href: "/governed-ask-data",
          },
          {
            title: "Full-Chain Commercial Execution Solutions",
            category: "Solutions",
            desc: "Market strategy, stage milestones, dual battlefronts, role synergy & platform capabilities",
            href: "/solutions",
          },
          {
            title: "Customers & Scenario Practices",
            category: "Customers",
            desc: "CR Double-Crane, Huadong Medicine, Servier, Pfizer, Hengrui & more",
            href: "/customers",
          },
        ]
      : [
          {
            title: "CrossNow 平台 — 平台基础能力与业务本体 / 三端访问",
            category: "CrossNow 平台",
            desc: "客户/拜访/会议业务模型与本体、RecordType、模型/行/列三层权限及 PC/平板/手机协同",
            href: "/crossnow#foundation",
          },
          {
            title: "SmartBuilder 可视化应用配置工具",
            category: "CrossNow 平台",
            desc: "可视化配置模型字段、页面布局、业务按钮、自动化审批与跨环境配置迁移",
            href: "/crossnow#smartbuilder",
          },
          {
            title: "Agentic AI 能力 — 业务本体调用与 MCP 调用",
            category: "Agentic AI",
            desc: "岗位智能体组合业务本体调用与外部 MCP 工具，输出可核对可编辑的结构化建议",
            href: "/crossnow#agentic-ai",
          },
          {
            title: "应用示例：基于历史记录生成医生拜访准备与下次建议",
            category: "实战示例",
            desc: "输出目标医生、拜访时间、所需学术资料、医生偏好、下次拜访建议与推荐依据 6 维清单并支持编辑回填",
            href: "/crossnow#visit-prep-demo",
          },
          {
            title: "受控智能问数（Governed Ask-Data / JanusAI）",
            category: "解决方案",
            desc: "同一张数据表，千人千权。统一语义层认证口径 + 行/列权限隔离，原生直连 20 种数据源",
            href: "/governed-ask-data",
          },
          {
            title: "卓盈 Zoyine CRM — 医药企业商业运营智能化平台",
            category: "CRM 产品",
            desc: "6 大商业化角色专属工作台、12 大核心业务域、AI 助手小夏",
            href: "/zhuoying",
          },
          {
            title: "全链条运营闭环解决方案",
            category: "解决方案",
            desc: "市场策略、阶段主线、两条战线、角色协同与系统能力",
            href: "/solutions",
          },
          {
            title: "合作客户与行业商业化实践",
            category: "客户实践",
            desc: "华润双鹤、华东医药、辉瑞、恒瑞医药等领先药企同行",
            href: "/customers",
          },
        ];

    const solutionEntries = content.solutionsList.map((s) => ({
      title: s.title,
      category: isEn ? "Solution" : "方案模块",
      desc: s.description,
      href: s.href,
    }));

    const domainEntries = content.zoyineDomains.map((d) => ({
      title: isEn ? `Zoyine Domain · ${d.name}` : `卓盈业务域 · ${d.name}`,
      category: isEn ? "Module" : "功能域",
      desc: d.desc,
      href: "/zhuoying#domains",
    }));

    const resourceEntries = [
      content.featuredResource,
      ...content.resourceCards,
    ].map((r) => ({
      title: r.title,
      category: r.category,
      desc: r.summary,
      href: "/resources",
    }));

    const newsEntries = content.newsList.map((n) => ({
      title: n.title,
      category: `${isEn ? "News" : "动态"} ${n.date}`,
      desc: n.summary,
      href: "/resources#news",
    }));

    return [
      ...pages,
      ...solutionEntries,
      ...domainEntries,
      ...resourceEntries,
      ...newsEntries,
    ];
  }, [content, isEn]);

  const filteredSearch = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return searchableItems.slice(0, 7);
    return searchableItems
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.desc.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q)
      )
      .slice(0, 8);
  }, [query, searchableItems]);

  const handleConsultSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !name.trim() ||
      !company.trim() ||
      !contact.trim() ||
      consultSubmitting
    ) {
      return;
    }

    setConsultError(null);
    setConsultSubmitting(true);

    const res = await submitDemoRequest({
      name,
      company,
      contact,
      topic: activeTopic,
      notes: message,
      source: "consult_modal",
      language: lang,
    });

    setConsultSubmitting(false);
    if (res.ok) {
      setSubmitted(true);
    } else {
      setConsultError(ui.modals.submitError);
    }
  };

  const resetConsult = () => {
    setSubmitted(false);
    setConsultError(null);
    setName("");
    setCompany("");
    setContact("");
    setMessage("");
    closeConsultModal();
  };

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!authIdentifier.trim() || authSubmitting) return;

    if (authTab === "login") {
      setAuthSubmitted(true);
      return;
    }

    if (!authPassword.trim()) return;

    setAuthError(null);
    setAuthSubmitting(true);

    const res = await submitDemoRequest({
      name: authIdentifier,
      company: authPassword,
      contact: authIdentifier,
      topic: isEn
        ? "Enterprise Account Portal Request"
        : "官网通行证企业开通申请",
      notes: "",
      source: "auth_register",
      language: lang,
    });

    setAuthSubmitting(false);
    if (res.ok) {
      setAuthSubmitted(true);
    } else {
      setAuthError(ui.modals.submitError);
    }
  };

  return (
    <>
      {/* 1. Consultation & Demo Booking Modal */}
      {consultOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#092834]/65 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="consult-modal-title"
        >
          <div className="relative w-full max-w-[540px] overflow-hidden rounded-[24px] border border-[#e3ecf5] bg-white shadow-[0_32px_72px_rgba(9,45,60,0.32)]">
            <div className="flex items-center justify-between border-b border-[#edf3fa] bg-[#f3f8fd] px-6 py-4">
              <div>
                <p className="text-[11px] font-semibold tracking-wider text-[#0a6f66] uppercase">
                  {ui.modals.consultEyebrow}
                </p>
                <h2
                  id="consult-modal-title"
                  className="text-[19px] font-bold text-[#102a43]"
                >
                  {ui.modals.consultTitle}
                </h2>
              </div>
              <button
                type="button"
                onClick={resetConsult}
                aria-label="Close modal"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#e3ecf5] bg-white text-[#4a6280] hover:text-[#102a43] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {submitted ? (
              <div className="p-8 text-center space-y-4">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#eaf4f3] text-[#0a6f66]">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h3 className="text-[20px] font-bold text-[#102a43]">
                  {ui.modals.consultSuccessTitle}
                </h3>
                <p className="text-[14px] leading-relaxed text-[#4a6280]">
                  {isEn ? (
                    <>
                      Thank you,{" "}
                      <span className="font-semibold text-[#102a43]">{name}</span>{" "}
                      from{" "}
                      <span className="font-semibold text-[#102a43]">
                        {company}
                      </span>
                      . A CrossNow advisor will reach out via{" "}
                      <span className="font-semibold text-[#0a6f66]">
                        {contact}
                      </span>{" "}
                      within 1 business day regarding &ldquo;{activeTopic}&rdquo;.
                    </>
                  ) : (
                    <>
                      感谢{" "}
                      <span className="font-semibold text-[#102a43]">
                        {company}
                      </span>{" "}
                      的{" "}
                      <span className="font-semibold text-[#102a43]">{name}</span>
                      ，踏雪科技行业顾问将在 1 个工作日内通过{" "}
                      <span className="font-semibold text-[#0a6f66]">
                        {contact}
                      </span>{" "}
                      与您联系，为您安排「{activeTopic}」。
                    </>
                  )}
                </p>
                <div className="rounded-xl border border-[#edf3fa] bg-[#f3f8fd] p-3.5 text-[12.5px] text-[#4a6280]">
                  {ui.modals.consultSuccessNote} {content.brandInfo.phone}{" "}
                  {ui.modals.consultSuccessOr} {content.brandInfo.email}
                </div>
                <button
                  type="button"
                  onClick={resetConsult}
                  className="inline-flex h-11 items-center justify-center rounded-full bg-[#0a6f66] px-8 text-[14px] font-semibold text-white hover:bg-[#095454] cursor-pointer"
                >
                  {ui.modals.consultSuccessBtn}
                </button>
              </div>
            ) : (
              <form onSubmit={handleConsultSubmit} className="space-y-4 p-6">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-[13px] font-semibold text-[#33475e]">
                      {ui.modals.labelName}
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={ui.modals.phName}
                      className="w-full rounded-xl border border-[#e3ecf5] bg-[#f8fbfe] px-3.5 py-2.5 text-[14px] text-[#102a43] outline-none focus:border-[#0fa396] focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-[13px] font-semibold text-[#33475e]">
                      {ui.modals.labelCompany}
                    </label>
                    <input
                      type="text"
                      required
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder={ui.modals.phCompany}
                      className="w-full rounded-xl border border-[#e3ecf5] bg-[#f8fbfe] px-3.5 py-2.5 text-[14px] text-[#102a43] outline-none focus:border-[#0fa396] focus:bg-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-[13px] font-semibold text-[#33475e]">
                      {ui.modals.labelContact}
                    </label>
                    <input
                      type="text"
                      required
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder={ui.modals.phContact}
                      className="w-full rounded-xl border border-[#e3ecf5] bg-[#f8fbfe] px-3.5 py-2.5 text-[14px] text-[#102a43] outline-none focus:border-[#0fa396] focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-[13px] font-semibold text-[#33475e]">
                      {ui.modals.labelTopic}
                    </label>
                    <select
                      value={activeTopic}
                      onChange={(e) => setConsultTopic(e.target.value)}
                      className="w-full rounded-xl border border-[#e3ecf5] bg-[#f8fbfe] px-3.5 py-2.5 text-[14px] text-[#102a43] outline-none focus:border-[#0fa396] focus:bg-white"
                    >
                      {ui.modals.topicOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-[13px] font-semibold text-[#33475e]">
                    {ui.modals.labelNotes}
                  </label>
                  <textarea
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={ui.modals.phNotes}
                    className="w-full resize-none rounded-xl border border-[#e3ecf5] bg-[#f8fbfe] px-3.5 py-2.5 text-[14px] text-[#102a43] outline-none focus:border-[#0fa396] focus:bg-white"
                  />
                </div>

                {consultError && (
                  <div
                    role="alert"
                    className="flex items-start gap-2 rounded-xl border border-[#c93b3b]/30 bg-[#fff5f5] px-3.5 py-2.5 text-[12.5px] text-[#c93b3b]"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{consultError}</span>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <div className="flex items-center gap-3 text-[12px] text-[#526e90]">
                    <span className="inline-flex items-center gap-1">
                      <Phone className="h-3.5 w-3.5 text-[#0fa396]" />
                      {content.brandInfo.phone}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Mail className="h-3.5 w-3.5 text-[#0fa396]" />
                      {content.brandInfo.email}
                    </span>
                  </div>
                  <button
                    type="submit"
                    disabled={consultSubmitting}
                    className="inline-flex h-11 items-center gap-2 rounded-full bg-[#0a6f66] px-7 text-[14px] font-semibold text-white shadow-[0_8px_20px_rgba(10,111,102,0.25)] transition-all hover:bg-[#095454] disabled:cursor-not-allowed disabled:opacity-70 cursor-pointer"
                  >
                    {consultSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>{ui.modals.submittingBtn}</span>
                      </>
                    ) : (
                      <>
                        <span>{ui.modals.submitConsult}</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* 2. Global Search Modal */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-[#092834]/60 p-4 pt-20 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={ui.header.search}
        >
          <div className="w-full max-w-[640px] overflow-hidden rounded-[24px] border border-[#e3ecf5] bg-white shadow-[0_28px_70px_rgba(9,45,60,0.3)]">
            <div className="flex items-center gap-3 border-b border-[#edf3fa] px-5 py-4">
              <Search className="h-5 w-5 text-[#0a6f66]" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={ui.modals.searchPlaceholder}
                className="w-full text-[15px] text-[#102a43] outline-none placeholder:text-[#7a92ab]"
              />
              <button
                type="button"
                onClick={closeSearchModal}
                aria-label="Close search"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#f3f8fd] text-[#4a6280] hover:text-[#102a43] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-[380px] overflow-y-auto p-3">
              {filteredSearch.length === 0 ? (
                <div className="py-10 text-center text-[14px] text-[#526e90]">
                  {ui.modals.searchEmpty}
                </div>
              ) : (
                <div className="space-y-1">
                  {filteredSearch.map((item) => (
                    <Link
                      key={item.title}
                      href={item.href}
                      onClick={closeSearchModal}
                      className="flex items-start justify-between gap-4 rounded-xl p-3 transition-colors hover:bg-[#f3f8fd]"
                    >
                      <div>
                        <span className="inline-block rounded-md bg-[#eaf4f3] px-2 py-0.5 text-[11px] font-semibold text-[#0a6f66]">
                          {item.category}
                        </span>
                        <p className="mt-1 text-[14.5px] font-semibold text-[#102a43]">
                          {item.title}
                        </p>
                        <p className="mt-0.5 text-[12.5px] text-[#4a6280] line-clamp-1">
                          {item.desc}
                        </p>
                      </div>
                      <ArrowUpRight className="mt-2 h-4 w-4 shrink-0 text-[#526e90]" />
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 3. Resource / News Reader Modal */}
      {articleItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#092834]/65 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-modal-title"
        >
          <div className="w-full max-w-[600px] overflow-hidden rounded-[24px] border border-[#e3ecf5] bg-white shadow-[0_32px_72px_rgba(9,45,60,0.32)]">
            <div className="flex items-start justify-between gap-4 border-b border-[#edf3fa] bg-[#f3f8fd] px-6 py-5">
              <div>
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-[#eaf4f3] px-3 py-0.5 text-[12px] font-semibold text-[#0a6f66]">
                    {articleItem.category}
                  </span>
                  {articleItem.date && (
                    <span className="text-[12px] text-[#526e90]">
                      {articleItem.date}
                    </span>
                  )}
                </div>
                <h2
                  id="article-modal-title"
                  className="mt-2 text-[20px] font-bold leading-snug text-[#102a43]"
                >
                  {articleItem.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={closeArticleModal}
                aria-label="Close reader"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#e3ecf5] bg-white text-[#4a6280] hover:text-[#102a43] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-5 p-6">
              <p className="text-[15px] leading-relaxed text-[#33475e]">
                {articleItem.summary}
              </p>

              <div className="rounded-2xl border border-[#e3ecf5] bg-[#f8fbfe] p-4">
                <p className="text-[13px] font-bold text-[#102a43]">
                  {ui.modals.highlightsTitle}
                </p>
                <ul className="mt-2.5 space-y-2">
                  {articleItem.highlights.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-[#4a6280]"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0fa396]" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <span className="inline-flex items-center gap-1.5 text-[12.5px] text-[#526e90]">
                  <ShieldCheck className="h-4 w-4 text-[#0fa396]" />
                  {ui.modals.articleAuthor}
                </span>
                <button
                  type="button"
                  onClick={() => openConsultModal()}
                  className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#0a6f66] px-6 text-[13.5px] font-semibold text-white hover:bg-[#095454] cursor-pointer"
                >
                  <span>{ui.modals.articleCta}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 4. Official Website Pass / Auth Modal */}
      {authOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#092834]/65 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={ui.modals.authTitle}
        >
          <div className="w-full max-w-[440px] overflow-hidden rounded-[24px] border border-[#e3ecf5] bg-white shadow-[0_32px_72px_rgba(9,45,60,0.32)]">
            <div className="flex items-center justify-between border-b border-[#edf3fa] bg-[#f3f8fd] px-6 py-4">
              <CrossNowLogo variant="dark" />
              <button
                type="button"
                onClick={() => {
                  setAuthSubmitted(false);
                  setAuthError(null);
                  closeAuthModal();
                }}
                aria-label="Close portal modal"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#e3ecf5] bg-white text-[#4a6280] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6">
              <div className="mb-4">
                <h2 className="text-[19px] font-bold text-[#102a43]">
                  {ui.modals.authTitle}
                </h2>
                <p className="mt-1 text-[13px] text-[#4a6280]">
                  {ui.modals.authSubtitle}
                </p>
              </div>

              <div className="mb-5 grid grid-cols-2 rounded-full bg-[#eef4fa] p-1">
                <button
                  type="button"
                  onClick={() => {
                    setAuthTab("login");
                    setAuthSubmitted(false);
                    setAuthError(null);
                  }}
                  className={`rounded-full py-2 text-[13.5px] font-semibold transition-colors cursor-pointer ${
                    authTab === "login"
                      ? "bg-white text-[#0a6f66] shadow-sm"
                      : "text-[#4a6280]"
                  }`}
                >
                  {ui.modals.authTabLogin}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAuthTab("register");
                    setAuthSubmitted(false);
                    setAuthError(null);
                  }}
                  className={`rounded-full py-2 text-[13.5px] font-semibold transition-colors cursor-pointer ${
                    authTab === "register"
                      ? "bg-white text-[#0a6f66] shadow-sm"
                      : "text-[#4a6280]"
                  }`}
                >
                  {ui.modals.authTabRegister}
                </button>
              </div>

              {authSubmitted ? (
                <div className="space-y-4 rounded-2xl border border-[#e3ecf5] bg-[#f3f8fd] p-5 text-center">
                  <Sparkles className="mx-auto h-7 w-7 text-[#0fa396]" />
                  <p className="text-[14.5px] font-semibold text-[#102a43]">
                    {authTab === "login"
                      ? ui.modals.authSuccessLogin
                      : ui.modals.authSuccessReg}
                  </p>
                  <p className="text-[13px] text-[#4a6280]">
                    {ui.modals.authSuccessDesc}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setAuthSubmitted(false);
                      setAuthError(null);
                      openConsultModal();
                    }}
                    className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#0a6f66] px-6 text-[13.5px] font-semibold text-white cursor-pointer"
                  >
                    <span>{ui.modals.authSuccessBtn}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <form onSubmit={handleAuthSubmit} className="space-y-4">
                  <div>
                    <label className="mb-1.5 block text-[13px] font-semibold text-[#33475e]">
                      {ui.modals.authLabelId}
                    </label>
                    <input
                      type="text"
                      required
                      value={authIdentifier}
                      onChange={(e) => setAuthIdentifier(e.target.value)}
                      placeholder="name@pharma-company.com"
                      className="w-full rounded-xl border border-[#e3ecf5] bg-[#f8fbfe] px-3.5 py-2.5 text-[14px] text-[#102a43] outline-none focus:border-[#0fa396] focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-[13px] font-semibold text-[#33475e]">
                      {authTab === "login"
                        ? ui.modals.authLabelPwd
                        : ui.modals.authLabelOrg}
                    </label>
                    <input
                      type={authTab === "login" ? "password" : "text"}
                      required
                      value={authPassword}
                      onChange={(e) => setAuthPassword(e.target.value)}
                      placeholder={
                        authTab === "login" ? "••••••••" : ui.modals.phCompany
                      }
                      className="w-full rounded-xl border border-[#e3ecf5] bg-[#f8fbfe] px-3.5 py-2.5 text-[14px] text-[#102a43] outline-none focus:border-[#0fa396] focus:bg-white"
                    />
                  </div>
                  {authError && (
                    <div
                      role="alert"
                      className="flex items-start gap-2 rounded-xl border border-[#c93b3b]/30 bg-[#fff5f5] px-3.5 py-2.5 text-[12.5px] text-[#c93b3b]"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                      <span>{authError}</span>
                    </div>
                  )}
                  <button
                    type="submit"
                    disabled={authSubmitting}
                    className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#0a6f66] text-[14px] font-semibold text-white transition-colors hover:bg-[#095454] disabled:cursor-not-allowed disabled:opacity-70 cursor-pointer"
                  >
                    {authSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>{ui.modals.submittingBtn}</span>
                      </>
                    ) : authTab === "login" ? (
                      ui.modals.authBtnLogin
                    ) : (
                      ui.modals.authBtnReg
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
