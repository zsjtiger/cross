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
} from "lucide-react";
import { useSiteModals } from "./SiteModalContext";
import {
  BRAND_INFO,
  FEATURED_RESOURCE,
  NEWS_LIST,
  RESOURCE_CARDS,
  SOLUTIONS_LIST,
  ZOYINE_DOMAINS,
} from "@/data/site-content";
import { CrossNowLogo } from "./CrossNowLogo";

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

  // Consultation Form State
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [contact, setContact] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  // Search State
  const [query, setQuery] = useState("");

  // Auth Modal State
  const [authTab, setAuthTab] = useState<"login" | "register">("login");
  const [authIdentifier, setAuthIdentifier] = useState("");
  const [authPassword, setAuthPassword] = useState("");
  const [authSubmitted, setAuthSubmitted] = useState(false);

  const searchableItems = useMemo(() => {
    const pages = [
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
        title: "应用示例：根据会议和拜访记录生成拜访准备",
        category: "实战示例",
        desc: "点击「生成拜访准备」按钮自动输出 6 维拜访准备清单并支持编辑回填",
        href: "/crossnow#visit-prep-demo",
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

    const solutionEntries = SOLUTIONS_LIST.map((s) => ({
      title: s.title,
      category: "方案模块",
      desc: s.description,
      href: s.href,
    }));

    const domainEntries = ZOYINE_DOMAINS.map((d) => ({
      title: `卓盈业务域 · ${d.name}`,
      category: "功能域",
      desc: d.desc,
      href: "/zhuoying#domains",
    }));

    const resourceEntries = [FEATURED_RESOURCE, ...RESOURCE_CARDS].map((r) => ({
      title: r.title,
      category: r.category,
      desc: r.summary,
      href: "/resources",
    }));

    const newsEntries = NEWS_LIST.map((n) => ({
      title: n.title,
      category: `动态 ${n.date}`,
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
  }, []);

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

  const handleConsultSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !company.trim() || !contact.trim()) return;
    setSubmitted(true);
  };

  const resetConsult = () => {
    setSubmitted(false);
    setName("");
    setCompany("");
    setContact("");
    setMessage("");
    closeConsultModal();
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
                  CROSSNOW ADVISORY
                </p>
                <h2
                  id="consult-modal-title"
                  className="text-[19px] font-bold text-[#102a43]"
                >
                  预约产品演示与商业化咨询
                </h2>
              </div>
              <button
                type="button"
                onClick={resetConsult}
                aria-label="关闭弹窗"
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
                  预约请求已提交成功
                </h3>
                <p className="text-[14px] leading-relaxed text-[#4a6280]">
                  感谢 <span className="font-semibold text-[#102a43]">{company}</span> 的{" "}
                  <span className="font-semibold text-[#102a43]">{name}</span>，踏雪科技行业顾问将在 1 个工作日内通过{" "}
                  <span className="font-semibold text-[#0a6f66]">{contact}</span> 与您联系，为您安排「{consultTopic}」。
                </p>
                <div className="rounded-xl border border-[#edf3fa] bg-[#f3f8fd] p-3.5 text-[12.5px] text-[#4a6280]">
                  如需即时沟通，也可直接拨打官方热线 {BRAND_INFO.phone} 或致信 {BRAND_INFO.email}
                </div>
                <button
                  type="button"
                  onClick={resetConsult}
                  className="inline-flex h-11 items-center justify-center rounded-full bg-[#0a6f66] px-8 text-[14px] font-semibold text-white hover:bg-[#095454] cursor-pointer"
                >
                  完成并返回浏览
                </button>
              </div>
            ) : (
              <form onSubmit={handleConsultSubmit} className="space-y-4 p-6">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-[13px] font-semibold text-[#33475e]">
                      您的姓名 *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="例如：张敏"
                      className="w-full rounded-xl border border-[#e3ecf5] bg-[#f8fbfe] px-3.5 py-2.5 text-[14px] text-[#102a43] outline-none focus:border-[#0fa396] focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-[13px] font-semibold text-[#33475e]">
                      药企 / 机构名称 *
                    </label>
                    <input
                      type="text"
                      required
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="请输入企业全称"
                      className="w-full rounded-xl border border-[#e3ecf5] bg-[#f8fbfe] px-3.5 py-2.5 text-[14px] text-[#102a43] outline-none focus:border-[#0fa396] focus:bg-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-[13px] font-semibold text-[#33475e]">
                      手机号 / 企业邮箱 *
                    </label>
                    <input
                      type="text"
                      required
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder="便于顾问及时联系您"
                      className="w-full rounded-xl border border-[#e3ecf5] bg-[#f8fbfe] px-3.5 py-2.5 text-[14px] text-[#102a43] outline-none focus:border-[#0fa396] focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-[13px] font-semibold text-[#33475e]">
                      关注方案
                    </label>
                    <select
                      value={consultTopic}
                      onChange={(e) => setConsultTopic(e.target.value)}
                      className="w-full rounded-xl border border-[#e3ecf5] bg-[#f8fbfe] px-3.5 py-2.5 text-[14px] text-[#102a43] outline-none focus:border-[#0fa396] focus:bg-white"
                    >
                      <option value="卓盈 Zoyine CRM 产品演示">卓盈 Zoyine CRM 产品演示</option>
                      <option value="CrossNow AI 智能体套件">CrossNow AI 智能体套件</option>
                      <option value="市场准入与进院管理系统">市场准入与进院管理系统</option>
                      <option value="医院主数据与 SFE BI 洞察">医院主数据与 SFE BI 洞察</option>
                      <option value="获取完整白皮书与测试账号">获取完整白皮书与测试账号</option>
                      <option value="产品演示与商业化咨询">产品演示与商业化咨询</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-[13px] font-semibold text-[#33475e]">
                    业务场景或需求说明
                  </label>
                  <textarea
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="例如：肿瘤管线准入进度管理、企微/飞书 CRM 对接、AI 拜访辅助评估..."
                    className="w-full resize-none rounded-xl border border-[#e3ecf5] bg-[#f8fbfe] px-3.5 py-2.5 text-[14px] text-[#102a43] outline-none focus:border-[#0fa396] focus:bg-white"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <div className="flex items-center gap-3 text-[12px] text-[#526e90]">
                    <span className="inline-flex items-center gap-1">
                      <Phone className="h-3.5 w-3.5 text-[#0fa396]" />
                      {BRAND_INFO.phone}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Mail className="h-3.5 w-3.5 text-[#0fa396]" />
                      {BRAND_INFO.email}
                    </span>
                  </div>
                  <button
                    type="submit"
                    className="inline-flex h-11 items-center gap-2 rounded-full bg-[#0a6f66] px-7 text-[14px] font-semibold text-white shadow-[0_8px_20px_rgba(10,111,102,0.25)] transition-all hover:bg-[#095454] cursor-pointer"
                  >
                    <span>提交预约</span>
                    <ArrowUpRight className="h-4 w-4" />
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
          aria-label="站内搜索"
        >
          <div className="w-full max-w-[640px] overflow-hidden rounded-[24px] border border-[#e3ecf5] bg-white shadow-[0_28px_70px_rgba(9,45,60,0.3)]">
            <div className="flex items-center gap-3 border-b border-[#edf3fa] px-5 py-4">
              <Search className="h-5 w-5 text-[#0a6f66]" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="搜索 CrossNow 平台、卓盈 CRM、12大业务域、准入方案或白皮书..."
                className="w-full text-[15px] text-[#102a43] outline-none placeholder:text-[#7a92ab]"
              />
              <button
                type="button"
                onClick={closeSearchModal}
                aria-label="关闭搜索"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#f3f8fd] text-[#4a6280] hover:text-[#102a43] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-[380px] overflow-y-auto p-3">
              {filteredSearch.length === 0 ? (
                <div className="py-10 text-center text-[14px] text-[#526e90]">
                  未找到匹配内容，请尝试搜索“卓盈”、“智能体”、“准入”或“API”。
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
                    <span className="text-[12px] text-[#526e90]">{articleItem.date}</span>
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
                aria-label="关闭阅读弹窗"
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
                <p className="text-[13px] font-bold text-[#102a43]">核心要点概览</p>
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
                  踏雪科技 CrossNow 专业研究与产品团队编撰
                </span>
                <button
                  type="button"
                  onClick={() => openConsultModal(`获取资料：${articleItem.title}`)}
                  className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#0a6f66] px-6 text-[13.5px] font-semibold text-white hover:bg-[#095454] cursor-pointer"
                >
                  <span>申请完整资料 / 方案演示</span>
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
          aria-label="踏雪科技官网通行证"
        >
          <div className="w-full max-w-[440px] overflow-hidden rounded-[24px] border border-[#e3ecf5] bg-white shadow-[0_32px_72px_rgba(9,45,60,0.32)]">
            <div className="flex items-center justify-between border-b border-[#edf3fa] bg-[#f3f8fd] px-6 py-4">
              <CrossNowLogo variant="dark" />
              <button
                type="button"
                onClick={() => {
                  setAuthSubmitted(false);
                  closeAuthModal();
                }}
                aria-label="关闭通行证弹窗"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#e3ecf5] bg-white text-[#4a6280] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6">
              <div className="mb-4">
                <h2 className="text-[19px] font-bold text-[#102a43]">
                  官网通行证
                </h2>
                <p className="mt-1 text-[13px] text-[#4a6280]">
                  一次注册，访问私域行业资料与申请卓盈 CRM 产品体验
                </p>
              </div>

              <div className="mb-5 grid grid-cols-2 rounded-full bg-[#eef4fa] p-1">
                <button
                  type="button"
                  onClick={() => {
                    setAuthTab("login");
                    setAuthSubmitted(false);
                  }}
                  className={`rounded-full py-2 text-[13.5px] font-semibold transition-colors cursor-pointer ${
                    authTab === "login"
                      ? "bg-white text-[#0a6f66] shadow-sm"
                      : "text-[#4a6280]"
                  }`}
                >
                  通行证登录
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAuthTab("register");
                    setAuthSubmitted(false);
                  }}
                  className={`rounded-full py-2 text-[13.5px] font-semibold transition-colors cursor-pointer ${
                    authTab === "register"
                      ? "bg-white text-[#0a6f66] shadow-sm"
                      : "text-[#4a6280]"
                  }`}
                >
                  申请企业开通
                </button>
              </div>

              {authSubmitted ? (
                <div className="space-y-4 rounded-2xl border border-[#e3ecf5] bg-[#f3f8fd] p-5 text-center">
                  <Sparkles className="mx-auto h-7 w-7 text-[#0fa396]" />
                  <p className="text-[14.5px] font-semibold text-[#102a43]">
                    {authTab === "login"
                      ? "已为您核验企业通道信息"
                      : "通行证开通申请已受理"}
                  </p>
                  <p className="text-[13px] text-[#4a6280]">
                    药企租户与测试沙箱需由踏雪科技专属顾问完成合规实名校验后下发，您可以直接在线预约开通。
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setAuthSubmitted(false);
                      openConsultModal("开通官网通行证与产品试用沙箱");
                    }}
                    className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#0a6f66] px-6 text-[13.5px] font-semibold text-white cursor-pointer"
                  >
                    <span>联系顾问快捷开通</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!authIdentifier.trim()) return;
                    setAuthSubmitted(true);
                  }}
                  className="space-y-4"
                >
                  <div>
                    <label className="mb-1.5 block text-[13px] font-semibold text-[#33475e]">
                      用户 ID / 企业邮箱 / 手机号 *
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
                      {authTab === "login" ? "登录密码 *" : "所在药企名称 *"}
                    </label>
                    <input
                      type={authTab === "login" ? "password" : "text"}
                      required
                      value={authPassword}
                      onChange={(e) => setAuthPassword(e.target.value)}
                      placeholder={
                        authTab === "login" ? "请输入通行证密码" : "请输入所属医药企业"
                      }
                      className="w-full rounded-xl border border-[#e3ecf5] bg-[#f8fbfe] px-3.5 py-2.5 text-[14px] text-[#102a43] outline-none focus:border-[#0fa396] focus:bg-white"
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex h-11 w-full items-center justify-center rounded-full bg-[#0a6f66] text-[14px] font-semibold text-white transition-colors hover:bg-[#095454] cursor-pointer"
                  >
                    {authTab === "login" ? "登录官网通行证" : "提交企业开通申请"}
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
