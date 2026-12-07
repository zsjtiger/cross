import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  BarChart3,
  BellRing,
  Bot,
  Boxes,
  Database,
  FileSpreadsheet,
  GitBranch,
  KeyRound,
  Laptop,
  LayoutGrid,
  MousePointerClick,
  Network,
  PackageOpen,
  ShieldCheck,
  SlidersHorizontal,
  Smartphone,
  Sparkles,
  Tablet,
  Wrench,
} from "lucide-react";
import {
  AGENTIC_AI_CAPABILITIES,
  AI_EVOLUTION_STAGES,
  CROSSNOW_PLATFORM_OVERVIEW,
  MULTI_DEVICE_ACCESS,
  PLATFORM_FOUNDATION_CAPABILITIES,
  SMARTBUILDER_CAPABILITIES,
  VISIT_PREP_SCENARIO,
} from "@/data/site-content";
import { HeroArtwork } from "@/components/visuals/CrossNowVisuals";
import {
  AgenticAiWorkflowDiagram,
  MultiDeviceSyncDiagram,
  OntologyAndPermissionsDiagram,
  PlatformArchitectureDiagram,
  SmartBuilderStudioDiagram,
} from "@/components/visuals/CrossNowPlatformDiagrams";
import { VisitPrepDemo } from "@/components/pages/VisitPrepDemo";
import { PreFooterCta } from "@/components/home/PreFooterCta";

export const metadata: Metadata = {
  title: "CrossNow 平台功能介绍 — SmartBuilder 与 Agentic AI 业务平台",
  description:
    "CrossNow 平台支持企业搭建、运行和持续调整业务应用。管理员可通过 SmartBuilder 可视化配置，三端共用同一套业务数据，并将 Agentic AI 接入业务按钮实现业务本体与 MCP 双重调用。",
};

const FOUNDATION_ICONS = [
  Network,
  SlidersHorizontal,
  FileSpreadsheet,
  Boxes,
  LayoutGrid,
  ShieldCheck,
  BellRing,
  BarChart3,
];

const SMARTBUILDER_ICONS = [
  LayoutGrid,
  Database,
  SlidersHorizontal,
  MousePointerClick,
  GitBranch,
  PackageOpen,
];

const AGENTIC_ICONS = [Bot, Database, Wrench, Sparkles, MousePointerClick];

const DEVICE_ICONS = {
  pc: Laptop,
  tablet: Tablet,
  mobile: Smartphone,
};

export default function CrossNowPlatformPage() {
  return (
    <div className="space-y-10 pb-8 pt-4 md:space-y-14">
      {/* Hero Banner */}
      <section className="mx-auto max-w-[1380px] px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-[24px] px-6 py-14 text-white md:rounded-[32px] md:px-12 md:py-18 shadow-[0_24px_60px_rgba(9,60,72,0.18)]">
          <HeroArtwork variant="agent-era" />
          <div className="relative z-10 mx-auto max-w-[1200px]">
            <p className="text-[12.5px] font-semibold tracking-[0.14em] text-[#98f2e8] uppercase">
              {CROSSNOW_PLATFORM_OVERVIEW.eyebrow}
            </p>
            <h1 className="mt-3 max-w-[820px] text-[30px] font-extrabold leading-[1.3] tracking-[-0.025em] text-white sm:text-[42px]">
              {CROSSNOW_PLATFORM_OVERVIEW.title}
            </h1>
            <p className="mt-4 max-w-[820px] text-[15px] leading-[1.85] text-white/90 sm:text-[15.5px]">
              {CROSSNOW_PLATFORM_OVERVIEW.lead}
            </p>

            {/* Quick Chapter Anchors */}
            <div className="mt-7 flex flex-wrap gap-2.5">
              {CROSSNOW_PLATFORM_OVERVIEW.chapters.map((ch) => (
                <a
                  key={ch.id}
                  href={`#${ch.id}`}
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-[13px] font-semibold text-white backdrop-blur-sm transition-all hover:border-[#19c8b8] hover:bg-[#0fa396]"
                >
                  <span className="text-[#98f2e8]">{ch.num}</span>
                  <span>{ch.label}</span>
                </a>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap gap-3.5">
              <Link
                href="/contact"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-[#0a2335] px-7 text-[14.5px] font-semibold text-white transition-all hover:bg-[#102a43]"
              >
                <span>预约平台产品演示</span>
                <ArrowUpRight className="h-4 w-4 text-[#19c8b8]" />
              </Link>
              <a
                href="#visit-prep-demo"
                className="inline-flex h-12 items-center gap-2 rounded-full border border-white/35 bg-white/10 px-7 text-[14.5px] font-semibold text-white backdrop-blur-sm hover:bg-white/20"
              >
                <span>体验拜访准备示例</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Platform Panoramic Architecture */}
      <section className="mx-auto max-w-[1380px] px-4 sm:px-6">
        <div className="rounded-[24px] border border-[#e3ecf5] bg-white px-6 py-12 md:rounded-[32px] md:px-10 md:py-14 shadow-[0_12px_36px_rgba(23,60,110,0.05)]">
          <div className="mx-auto max-w-[1200px]">
            <PlatformArchitectureDiagram />
          </div>
        </div>
      </section>

      {/* Chapter 1: 平台基础能力 & PC、平板和手机访问 */}
      <section
        id="foundation"
        className="mx-auto max-w-[1380px] px-4 sm:px-6 scroll-mt-28"
      >
        <div className="rounded-[24px] border border-[#e3ecf5] bg-[#eef4fa] px-6 py-14 md:rounded-[32px] md:px-10 md:py-16">
          <div className="mx-auto max-w-[1200px] space-y-10">
            <div>
              <p className="text-[13px] font-semibold tracking-[0.12em] text-[#0fa396] uppercase">
                PART 01 · PLATFORM FOUNDATION
              </p>
              <h2 className="mt-2 text-[28px] font-bold text-[#102a43] sm:text-[36px]">
                一、平台基础能力
              </h2>
              <p className="mt-2.5 max-w-[740px] text-[15px] leading-[1.8] text-[#4a6280]">
                以可扩展的业务模型与业务本体为核心，覆盖字段控件、主表明细、RecordType 记录类型、多视图页面、三层权限体系、流程通知与业务报表。
              </p>
            </div>

            {/* 8 Foundation Cards */}
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
              {PLATFORM_FOUNDATION_CAPABILITIES.map((cap, idx) => {
                const Icon = FOUNDATION_ICONS[idx % FOUNDATION_ICONS.length];
                return (
                  <div
                    key={cap.id}
                    className="flex flex-col justify-between rounded-[20px] border border-[#e3ecf5] bg-white p-6 shadow-[0_8px_24px_rgba(23,60,110,0.04)]"
                  >
                    <div>
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#eaf4f3] text-[#0a6f66]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="mt-4 text-[17.5px] font-bold text-[#102a43]">
                        {cap.title}
                      </h3>
                      <p className="mt-2.5 text-[13.5px] leading-[1.75] text-[#4a6280]">
                        {cap.summary}
                      </p>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[#edf3fa] pt-3.5">
                      {cap.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md bg-[#f3f8fd] px-2.5 py-0.5 text-[11.5px] font-semibold text-[#0a6f66]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Diagram 2: Ontology + 3-Layer Permissions */}
            <OntologyAndPermissionsDiagram />

            {/* Multi-Device Access Sub-block */}
            <div className="space-y-6 pt-4">
              <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
                <div>
                  <span className="text-[12px] font-semibold tracking-wider text-[#0fa396] uppercase">
                    MULTI-TERMINAL ACCESS
                  </span>
                  <h3 className="mt-1 text-[24px] font-bold text-[#102a43]">
                    PC、平板和手机访问
                  </h3>
                  <p className="mt-1 text-[14.5px] text-[#4a6280]">
                    {MULTI_DEVICE_ACCESS.tagline}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                {MULTI_DEVICE_ACCESS.devices.map((dev) => {
                  const DevIcon = DEVICE_ICONS[dev.id];
                  return (
                    <div
                      key={dev.id}
                      className="rounded-[20px] border border-[#e3ecf5] bg-white p-6 shadow-[0_8px_24px_rgba(23,60,110,0.04)]"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#eaf4f3] text-[#0a6f66]">
                          <DevIcon className="h-5 w-5" />
                        </div>
                        <span className="rounded-full bg-[#f3f8fd] px-3 py-1 text-[11.5px] font-semibold text-[#0a6f66]">
                          {dev.badge}
                        </span>
                      </div>
                      <h4 className="mt-4 text-[18.5px] font-bold text-[#102a43]">
                        {dev.terminal}
                      </h4>
                      <p className="mt-2 text-[14px] leading-[1.75] text-[#4a6280]">
                        {dev.description}
                      </p>
                      <ul className="mt-4 space-y-1.5 border-t border-[#edf3fa] pt-3.5 text-[13px] text-[#33475e]">
                        {dev.scenarios.map((s) => (
                          <li key={s} className="flex items-center gap-2">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#0fa396]" />
                            <span>{s}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>

              {/* Diagram 3: Multi-Device Unified Sync */}
              <MultiDeviceSyncDiagram />
            </div>
          </div>
        </div>
      </section>

      {/* Chapter 2: SmartBuilder 可视化配置 */}
      <section
        id="smartbuilder"
        className="mx-auto max-w-[1380px] px-4 sm:px-6 scroll-mt-28"
      >
        <div className="rounded-[24px] border border-[#e3ecf5] bg-white px-6 py-14 md:rounded-[32px] md:px-10 md:py-16 shadow-[0_12px_36px_rgba(23,60,110,0.05)]">
          <div className="mx-auto max-w-[1200px] space-y-10">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="text-[13px] font-semibold tracking-[0.12em] text-[#0fa396] uppercase">
                  PART 02 · SMARTBUILDER
                </p>
                <h2 className="mt-2 text-[28px] font-bold text-[#102a43] sm:text-[36px]">
                  二、SmartBuilder 可视化配置
                </h2>
                <p className="mt-2.5 max-w-[760px] text-[15px] leading-[1.8] text-[#4a6280]">
                  SmartBuilder 是 CrossNow 平台的可视化应用配置工具。业务管理员和实施人员可以从零搭建应用，也可以在已有应用上扩展模型、增加字段、调整页面和配置业务按钮。
                </p>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#d4e2f0] bg-[#f8fbfe] px-4 py-2 text-[13px] font-semibold text-[#0a6f66]">
                <KeyRound className="h-4 w-4 text-[#0fa396]" />
                支持测试与生产环境导出迁移
              </span>
            </div>

            {/* Diagram 4: SmartBuilder 3-Pane Studio */}
            <SmartBuilderStudioDiagram />

            {/* 6 SmartBuilder Capabilities */}
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {SMARTBUILDER_CAPABILITIES.map((cap, idx) => {
                const Icon = SMARTBUILDER_ICONS[idx % SMARTBUILDER_ICONS.length];
                return (
                  <div
                    key={cap.id}
                    className="flex flex-col justify-between rounded-[20px] border border-[#e3ecf5] bg-[#f8fbfe] p-6"
                  >
                    <div>
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#eaf4f3] text-[#0a6f66]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="mt-4 text-[18px] font-bold text-[#102a43]">
                        {cap.title}
                      </h3>
                      <p className="mt-2.5 text-[14px] leading-[1.75] text-[#4a6280]">
                        {cap.summary}
                      </p>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[#e3ecf5] pt-3.5">
                      {cap.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md bg-white px-2.5 py-0.5 text-[11.5px] font-semibold text-[#0a6f66] border border-[#e3ecf5]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Chapter 3: Agentic AI 能力 */}
      <section
        id="agentic-ai"
        className="mx-auto max-w-[1380px] px-4 sm:px-6 scroll-mt-28"
      >
        <div
          id="architecture"
          className="rounded-[24px] px-6 py-14 text-white md:rounded-[32px] md:px-10 md:py-16 shadow-[0_24px_60px_rgba(9,45,60,0.2)]"
          style={{
            background:
              "linear-gradient(140deg, #095454 0%, #0a3c48 52%, #0c263a 100%)",
          }}
        >
          <div id="a2a" className="mx-auto max-w-[1200px] space-y-10">
            <div>
              <p className="text-[13px] font-semibold tracking-[0.12em] text-[#19c8b8] uppercase">
                PART 03 · AGENTIC AI CAPABILITIES
              </p>
              <h2 className="mt-2 text-[28px] font-bold text-white sm:text-[36px]">
                三、Agentic AI 能力
              </h2>
              <p className="mt-2.5 max-w-[820px] text-[15px] leading-[1.8] text-[#cdeae7]">
                Agentic AI 支持业务本体调用和 MCP 调用，并可在同一次任务中组合使用。员工点击业务页面上的 AI 按钮后，智能体从当前记录出发，查询关联业务数据、调用已配置的工具，再将结果输出为清单或业务字段。
              </p>
            </div>

            {/* Diagram 5: Dual-Engine Agentic AI Workflow */}
            <AgenticAiWorkflowDiagram />

            {/* 5 Agentic AI Capabilities */}
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {AGENTIC_AI_CAPABILITIES.map((cap, idx) => {
                const Icon = AGENTIC_ICONS[idx % AGENTIC_ICONS.length];
                return (
                  <div
                    key={cap.id}
                    className="flex flex-col justify-between rounded-2xl border border-white/15 bg-white/[0.06] p-6"
                  >
                    <div>
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#19c8b8]/20 text-[#19c8b8]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="mt-4 text-[18.5px] font-bold text-white">
                        {cap.title}
                      </h3>
                      <p className="mt-2.5 text-[14px] leading-[1.75] text-[#d5ecea]">
                        {cap.summary}
                      </p>
                    </div>
                    <div className="mt-5 flex flex-wrap gap-1.5 border-t border-white/12 pt-3.5">
                      {cap.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md bg-white/[0.08] px-2.5 py-0.5 text-[11.5px] font-medium text-[#98f2e8]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Industry AI Evolution Context */}
            <div
              id="ai-evolution"
              className="border-t border-white/12 pt-10 scroll-mt-28"
            >
              <p className="text-[12px] font-semibold tracking-[0.14em] text-[#19c8b8] uppercase">
                EVOLUTION ROADMAP · 行业演进视角
              </p>
              <h3 className="mt-1.5 text-[22px] font-bold text-white">
                从 SaaS CRM 数据底座到 AI to Agent 协同进化
              </h3>
              <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-3">
                {AI_EVOLUTION_STAGES.map((stage) => (
                  <div
                    key={stage.id}
                    className="rounded-2xl border border-white/12 bg-[#072633]/65 p-5"
                  >
                    <span className="rounded-full bg-[#19c8b8]/18 px-3 py-0.5 text-[12px] font-semibold text-[#19c8b8]">
                      {stage.stageTag} · {stage.badge}
                    </span>
                    <h4 className="mt-3 text-[18px] font-bold text-white">
                      {stage.title}
                    </h4>
                    <p className="mt-1 text-[13px] text-[#9be7e0]">
                      {stage.subtitle}
                    </p>
                    <p className="mt-2.5 text-[13.5px] leading-[1.7] text-white/80">
                      {stage.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Chapter 4: 应用示例 — 根据会议和拜访记录生成拜访准备 */}
      <section
        id="visit-prep-demo"
        className="mx-auto max-w-[1380px] px-4 sm:px-6 scroll-mt-28"
      >
        <div className="rounded-[24px] border border-[#e3ecf5] bg-[#eef4fa] px-6 py-14 md:rounded-[32px] md:px-10 md:py-16">
          <div className="mx-auto max-w-[1200px] space-y-8">
            <div>
              <p className="text-[13px] font-semibold tracking-[0.12em] text-[#0fa396] uppercase">
                PART 04 · APPLICATION EXAMPLE
              </p>
              <h2 className="mt-2 text-[28px] font-bold text-[#102a43] sm:text-[36px]">
                四、应用示例：根据会议和拜访记录生成拜访准备
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="rounded-2xl border border-[#e3ecf5] bg-white p-5 text-[14.5px] leading-[1.8] text-[#33475e]">
                  <p className="text-[12px] font-bold tracking-wider text-[#0a6f66] uppercase">
                    场景配置（SmartBuilder）
                  </p>
                  <p className="mt-1.5">{VISIT_PREP_SCENARIO.background}</p>
                </div>
                <div className="rounded-2xl border border-[#e3ecf5] bg-white p-5 text-[14.5px] leading-[1.8] text-[#33475e]">
                  <p className="text-[12px] font-bold tracking-wider text-[#2f7fe0] uppercase">
                    执行链路（业务本体 + MCP）
                  </p>
                  <p className="mt-1.5">{VISIT_PREP_SCENARIO.processNote}</p>
                </div>
              </div>
            </div>

            <VisitPrepDemo />
          </div>
        </div>
      </section>

      <PreFooterCta />
    </div>
  );
}
