import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { ArrowUpRight, Bot, KeyRound, Smartphone } from "lucide-react";
import { HeroArtwork } from "@/components/visuals/CrossNowVisuals";
import { ZhuoyingRoleTabs } from "@/components/pages/ZhuoyingRoleTabs";
import { ZOYINE_DOMAINS } from "@/data/site-content";
import { PreFooterCta } from "@/components/home/PreFooterCta";

export const metadata: Metadata = {
  title: "卓盈 Zoyine CRM — 医药企业商业运营智能化平台 | 踏雪科技",
  description:
    "卓盈 Zoyine CRM 专为中国药企打造，包含 6 大商业化角色工作台与 12 大核心业务域，支持企业微信/钉钉/飞书与 AI 助手小夏深度协同。",
};

const PORTAL_INTEGRATIONS = [
  {
    name: "企业微信",
    desc: "组织架构实时同步，拜访通知与审批待办卡片直达一线聊天窗口",
  },
  {
    name: "钉钉集成",
    desc: "单点免密登录、外勤打卡联动与移动审批流秒级流转",
  },
  {
    name: "飞书门户",
    desc: "云文档学术资料协同、智能日历同步与消息机器人主动提醒",
  },
  {
    name: "企业统一认证 (SSO)",
    desc: "支持 OAuth2 / SAML / LDAP 等跨国及大型本土药企安全身份体系",
  },
];

export default function ZhuoyingCrmPage() {
  return (
    <div className="space-y-10 pb-8 pt-4 md:space-y-14">
      {/* Hero */}
      <section className="mx-auto max-w-[1380px] px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-[24px] px-6 py-14 text-white md:rounded-[32px] md:px-12 md:py-20 shadow-[0_24px_60px_rgba(9,60,72,0.18)]">
          <HeroArtwork variant="zhuoying-crm" />
          <div className="relative z-10 mx-auto max-w-[1200px]">
            <p className="text-[12.5px] font-semibold tracking-[0.14em] text-[#98f2e8] uppercase">
              卓盈 ZOYINE CRM · 医药企业商业运营智能化平台
            </p>
            <h1 className="mt-3 max-w-[780px] text-[30px] font-extrabold leading-[1.3] tracking-[-0.025em] text-white sm:text-[44px]">
              更贴合药企真实场景的新一代 AI CRM
            </h1>
            <p className="mt-4 max-w-[660px] text-[15.5px] leading-[1.8] text-white/88">
              深度覆盖普药广覆盖、肿瘤及创新药精细化准入等管理场景。提供 6 大商业化角色工作台与 12 大核心业务域，内置 AI 助手「小夏」，并开放 500+ 企业级 API。
            </p>
            <div className="mt-8 flex flex-wrap gap-3.5">
              <Link
                href="/contact"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-[#0a2335] px-7 text-[14.5px] font-semibold text-white hover:bg-[#102a43]"
              >
                <span>预约卓盈 CRM 现场演示</span>
                <ArrowUpRight className="h-4 w-4 text-[#19c8b8]" />
              </Link>
              <Link
                href="/crossnow"
                className="inline-flex h-12 items-center gap-2 rounded-full border border-white/35 bg-white/10 px-7 text-[14.5px] font-semibold text-white backdrop-blur-sm hover:bg-white/20"
              >
                <span>了解 CrossNow AI 套件</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6 Role Workbenches */}
      <section className="mx-auto max-w-[1380px] px-4 sm:px-6">
        <div className="rounded-[24px] border border-[#e3ecf5] bg-white px-6 py-14 md:rounded-[32px] md:px-10 md:py-16">
          <div className="mx-auto max-w-[1200px]">
            <p className="text-[13px] font-semibold tracking-[0.12em] text-[#0fa396] uppercase">
              ROLE WORKBENCHES
            </p>
            <h2 className="mt-2 text-[28px] font-bold text-[#102a43] sm:text-[34px]">
              6 大商业化角色专属工作台
            </h2>
            <p className="mt-2 max-w-[680px] text-[15px] text-[#4a6280]">
              不同岗位拥有独立视角的数据看板与高频操作入口，确保一线减负、中层高效辅导、高层穿透洞察。
            </p>

            <ZhuoyingRoleTabs />
          </div>
        </div>
      </section>

      {/* 12 Core Domains */}
      <section id="domains" className="mx-auto max-w-[1380px] px-4 sm:px-6">
        <div className="rounded-[24px] border border-[#e3ecf5] bg-[#eef4fa] px-6 py-14 md:rounded-[32px] md:px-10 md:py-16">
          <div className="mx-auto max-w-[1200px]">
            <p className="text-[13px] font-semibold tracking-[0.12em] text-[#0fa396] uppercase">
              12 CORE MODULES
            </p>
            <h2 className="mt-2 text-[28px] font-bold text-[#102a43] sm:text-[34px]">
              12 大核心业务域全面覆盖
            </h2>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {ZOYINE_DOMAINS.map((domain) => (
                <div
                  key={domain.code}
                  className="rounded-2xl border border-[#e3ecf5] bg-white p-5 shadow-[0_8px_22px_rgba(23,60,110,0.04)]"
                >
                  <span className="text-[12px] font-bold tracking-wider text-[#0fa396]">
                    DOMAIN {domain.code}
                  </span>
                  <h3 className="mt-1.5 text-[18px] font-bold text-[#102a43]">
                    {domain.name}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-[#4a6280]">
                    {domain.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* AI Assistant XiaoXia + Multi-Portal Integrations */}
      <section id="ai-assistant" className="mx-auto max-w-[1380px] px-4 sm:px-6">
        <div
          id="portals"
          className="grid grid-cols-1 gap-6 lg:grid-cols-12"
        >
          {/* Left: AI Assistant */}
          <div className="rounded-[24px] bg-[#095454] p-8 text-white md:rounded-[32px] md:p-10 lg:col-span-5">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#19c8b8]/20 text-[#19c8b8]">
              <Bot className="h-6 w-6" />
            </div>
            <p className="mt-5 text-[12px] font-semibold tracking-[0.14em] text-[#19c8b8] uppercase">
              EMBEDDED AI COPILOT
            </p>
            <h2 className="mt-2 text-[26px] font-bold text-white">
              内置 AI 助手「小夏」
            </h2>
            <p className="mt-3 text-[14.5px] leading-[1.8] text-[#cde8e5]">
              深度嵌入卓盈 CRM 日常拜访与管理工作流，用对话替代繁琐表单点击：
            </p>
            <ul className="mt-5 space-y-3 text-[14px] text-[#e1f5f2]">
              <li className="border-l-2 border-[#19c8b8] pl-3.5">
                拜访前：自动汇总医生过往沟通记录与最新临床学术摘要
              </li>
              <li className="border-l-2 border-[#19c8b8] pl-3.5">
                拜访后：语音速记一键结构化回填 CRM 拜访日志与下步计划
              </li>
              <li className="border-l-2 border-[#19c8b8] pl-3.5">
                管理层：自然语言问答即时查询辖区进院漏斗与销量达成
              </li>
            </ul>
          </div>

          {/* Right: Multi-Portal Auth */}
          <div className="rounded-[24px] border border-[#e3ecf5] bg-white p-8 md:rounded-[32px] md:p-10 lg:col-span-7">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#eaf4f3] text-[#0a6f66]">
                <KeyRound className="h-5 w-5" />
              </div>
              <div>
                <p className="text-[12px] font-semibold tracking-[0.12em] text-[#0fa396] uppercase">
                  UNIFIED AUTHENTICATION
                </p>
                <h2 className="text-[24px] font-bold text-[#102a43]">
                  多端门户与统一身份集成
                </h2>
              </div>
            </div>

            <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {PORTAL_INTEGRATIONS.map((portal) => (
                <div
                  key={portal.name}
                  className="rounded-2xl border border-[#edf3fa] bg-[#f8fbfe] p-5"
                >
                  <div className="flex items-center gap-2">
                    <Smartphone className="h-4 w-4 text-[#0fa396]" />
                    <h3 className="text-[16px] font-bold text-[#102a43]">
                      {portal.name}
                    </h3>
                  </div>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-[#4a6280]">
                    {portal.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <PreFooterCta />
    </div>
  );
}
