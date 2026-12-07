"use client";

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
import { useSiteContent } from "@/data/i18n";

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

export function CrossNowPageView() {
  const { content, ui } = useSiteContent();

  return (
    <div className="space-y-10 pb-8 pt-4 md:space-y-14">
      {/* Hero Banner */}
      <section className="mx-auto max-w-[1380px] px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-[24px] px-6 py-14 text-white md:rounded-[32px] md:px-12 md:py-18 shadow-[0_24px_60px_rgba(9,60,72,0.18)]">
          <HeroArtwork variant="agent-era" />
          <div className="relative z-10 mx-auto max-w-[1200px]">
            <p className="text-[12.5px] font-semibold tracking-[0.14em] text-[#98f2e8] uppercase">
              {content.platformOverview.eyebrow}
            </p>
            <h1 className="mt-3 max-w-[820px] text-[30px] font-extrabold leading-[1.3] tracking-[-0.025em] text-white sm:text-[42px]">
              {content.platformOverview.title}
            </h1>
            <p className="mt-4 max-w-[820px] text-[15px] leading-[1.85] text-white/90 sm:text-[15.5px]">
              {content.platformOverview.lead}
            </p>

            {/* Quick Chapter Anchors */}
            <div className="mt-7 flex flex-wrap gap-2.5">
              {content.platformOverview.chapters.map((ch) => (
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
                <span>{ui.crossnowPage.ctaDemo}</span>
                <ArrowUpRight className="h-4 w-4 text-[#19c8b8]" />
              </Link>
              <a
                href="#visit-prep-demo"
                className="inline-flex h-12 items-center gap-2 rounded-full border border-white/35 bg-white/10 px-7 text-[14.5px] font-semibold text-white backdrop-blur-sm hover:bg-white/20"
              >
                <span>{ui.crossnowPage.ctaExample}</span>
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

      {/* Chapter 1 */}
      <section
        id="foundation"
        className="mx-auto max-w-[1380px] px-4 sm:px-6 scroll-mt-28"
      >
        <div className="rounded-[24px] border border-[#e3ecf5] bg-[#eef4fa] px-6 py-14 md:rounded-[32px] md:px-10 md:py-16">
          <div className="mx-auto max-w-[1200px] space-y-10">
            <div>
              <p className="text-[13px] font-semibold tracking-[0.12em] text-[#0fa396] uppercase">
                {ui.crossnowPage.part1Eyebrow}
              </p>
              <h2 className="mt-2 text-[28px] font-bold text-[#102a43] sm:text-[36px]">
                {ui.crossnowPage.part1Title}
              </h2>
              <p className="mt-2.5 max-w-[740px] text-[15px] leading-[1.8] text-[#4a6280]">
                {ui.crossnowPage.part1Desc}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
              {content.platformFoundation.map((cap, idx) => {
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

            <OntologyAndPermissionsDiagram />

            <div className="space-y-6 pt-4">
              <div>
                <span className="text-[12px] font-semibold tracking-wider text-[#0fa396] uppercase">
                  {ui.crossnowPage.multiEyebrow}
                </span>
                <h3 className="mt-1 text-[24px] font-bold text-[#102a43]">
                  {ui.crossnowPage.multiTitle}
                </h3>
                <p className="mt-1 text-[14.5px] text-[#4a6280]">
                  {content.multiDeviceAccess.tagline}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                {content.multiDeviceAccess.devices.map((dev) => {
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

              <MultiDeviceSyncDiagram />
            </div>
          </div>
        </div>
      </section>

      {/* Chapter 2 */}
      <section
        id="smartbuilder"
        className="mx-auto max-w-[1380px] px-4 sm:px-6 scroll-mt-28"
      >
        <div className="rounded-[24px] border border-[#e3ecf5] bg-white px-6 py-14 md:rounded-[32px] md:px-10 md:py-16 shadow-[0_12px_36px_rgba(23,60,110,0.05)]">
          <div className="mx-auto max-w-[1200px] space-y-10">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="text-[13px] font-semibold tracking-[0.12em] text-[#0fa396] uppercase">
                  {ui.crossnowPage.part2Eyebrow}
                </p>
                <h2 className="mt-2 text-[28px] font-bold text-[#102a43] sm:text-[36px]">
                  {ui.crossnowPage.part2Title}
                </h2>
                <p className="mt-2.5 max-w-[760px] text-[15px] leading-[1.8] text-[#4a6280]">
                  {ui.crossnowPage.part2Desc}
                </p>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#d4e2f0] bg-[#f8fbfe] px-4 py-2 text-[13px] font-semibold text-[#0a6f66]">
                <KeyRound className="h-4 w-4 text-[#0fa396]" />
                {ui.crossnowPage.part2Badge}
              </span>
            </div>

            <SmartBuilderStudioDiagram />

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {content.smartBuilderCaps.map((cap, idx) => {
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

      {/* Chapter 3 */}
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
                {ui.crossnowPage.part3Eyebrow}
              </p>
              <h2 className="mt-2 text-[28px] font-bold text-white sm:text-[36px]">
                {ui.crossnowPage.part3Title}
              </h2>
              <p className="mt-2.5 max-w-[820px] text-[15px] leading-[1.8] text-[#cdeae7]">
                {ui.crossnowPage.part3Desc}
              </p>
            </div>

            <AgenticAiWorkflowDiagram />

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {content.agenticAiCaps.map((cap, idx) => {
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

            <div
              id="ai-evolution"
              className="border-t border-white/12 pt-10 scroll-mt-28"
            >
              <p className="text-[12px] font-semibold tracking-[0.14em] text-[#19c8b8] uppercase">
                {ui.crossnowPage.evoEyebrow}
              </p>
              <h3 className="mt-1.5 text-[22px] font-bold text-white">
                {ui.crossnowPage.evoTitle}
              </h3>
              <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-3">
                {content.aiStages.map((stage) => (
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

      {/* Chapter 4 */}
      <section
        id="visit-prep-demo"
        className="mx-auto max-w-[1380px] px-4 sm:px-6 scroll-mt-28"
      >
        <div className="rounded-[24px] border border-[#e3ecf5] bg-[#eef4fa] px-6 py-14 md:rounded-[32px] md:px-10 md:py-16">
          <div className="mx-auto max-w-[1200px] space-y-8">
            <div>
              <p className="text-[13px] font-semibold tracking-[0.12em] text-[#0fa396] uppercase">
                {ui.crossnowPage.part4Eyebrow}
              </p>
              <h2 className="mt-2 text-[28px] font-bold text-[#102a43] sm:text-[36px]">
                {ui.crossnowPage.part4Title}
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="rounded-2xl border border-[#e3ecf5] bg-white p-5 text-[14.5px] leading-[1.8] text-[#33475e]">
                  <p className="text-[12px] font-bold tracking-wider text-[#0a6f66] uppercase">
                    {ui.crossnowPage.bgLabel}
                  </p>
                  <p className="mt-1.5">{content.visitPrepScenario.background}</p>
                </div>
                <div className="rounded-2xl border border-[#e3ecf5] bg-white p-5 text-[14.5px] leading-[1.8] text-[#33475e]">
                  <p className="text-[12px] font-bold tracking-wider text-[#2f7fe0] uppercase">
                    {ui.crossnowPage.flowLabel}
                  </p>
                  <p className="mt-1.5">{content.visitPrepScenario.processNote}</p>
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
