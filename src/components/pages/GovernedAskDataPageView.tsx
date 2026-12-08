"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  CheckCircle2,
  Database,
  FileSearch,
  Lock,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { HeroArtwork } from "@/components/visuals/CrossNowVisuals";
import {
  JanusArchitectureDiagram,
  RoleAccessSplitDiagram,
} from "@/components/visuals/GovernedAskDataDiagrams";
import { GovernedAskDataDemo } from "@/components/pages/GovernedAskDataDemo";
import { useLanguage } from "@/components/layout/LanguageContext";
import { useSiteModals } from "@/components/layout/SiteModalContext";
import { getGovernedAskData } from "@/data/governed-ask-data";

const HIGHLIGHT_ICONS = [Sparkles, Lock, Database, FileSearch];

export function GovernedAskDataPageView() {
  const { lang } = useLanguage();
  const { openConsultModal } = useSiteModals();
  const data = getGovernedAskData(lang);
  const consultTopic =
    lang === "en"
      ? "Governed Ask-Data (JanusAI) Solution Demo"
      : "受控智能问数（Governed Ask-Data）方案演示";

  return (
    <div className="space-y-10 pb-8 pt-4 md:space-y-14">
      {/* 1. Hero Section */}
      <section className="mx-auto max-w-[1380px] px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-[24px] px-6 py-14 text-white md:rounded-[32px] md:px-12 md:py-18 shadow-[0_24px_60px_rgba(9,60,72,0.18)]">
          <HeroArtwork variant="ai-platform" />
          <div className="relative z-10 mx-auto max-w-[1200px]">
            <p className="text-[12.5px] font-semibold tracking-[0.14em] text-[#98f2e8] uppercase">
              {data.hero.eyebrow}
            </p>
            <h1 className="mt-3 max-w-[880px] text-[28px] font-extrabold leading-[1.32] tracking-[-0.025em] text-white sm:text-[42px]">
              {data.hero.title}
            </h1>
            <p className="mt-4 max-w-[820px] text-[15px] leading-[1.85] text-white/90 sm:text-[16px]">
              {data.hero.subtitle}
            </p>

            {/* Quick Section Anchors */}
            <div className="mt-7 flex flex-wrap gap-2.5">
              {data.hero.anchors.map((anchor) => (
                <a
                  key={anchor.id}
                  href={`#${anchor.id}`}
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-[13px] font-semibold text-white backdrop-blur-sm transition-all hover:border-[#19c8b8] hover:bg-[#0fa396]"
                >
                  <span className="text-[#98f2e8]">{anchor.num}</span>
                  <span>{anchor.label}</span>
                </a>
              ))}
            </div>

            {/* Hero Action Buttons */}
            <div className="mt-7 flex flex-wrap gap-3.5">
              <button
                type="button"
                onClick={() => openConsultModal(consultTopic)}
                className="inline-flex h-12 items-center gap-2 rounded-full bg-[#0a2335] px-7 text-[14.5px] font-semibold text-white transition-all hover:bg-[#102a43] cursor-pointer"
              >
                <span>{data.hero.primaryCta}</span>
                <ArrowUpRight className="h-4 w-4 text-[#19c8b8]" />
              </button>
              <a
                href="#interactive-demo"
                className="inline-flex h-12 items-center gap-2 rounded-full border border-white/35 bg-white/10 px-7 text-[14.5px] font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
              >
                <span>{data.hero.secondaryCta}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Pain-Point Comparison Section */}
      <section
        id="comparison"
        className="mx-auto max-w-[1380px] px-4 sm:px-6 scroll-mt-28"
      >
        <div className="rounded-[24px] border border-[#e3ecf5] bg-white px-6 py-14 md:rounded-[32px] md:px-10 md:py-16 shadow-[0_12px_36px_rgba(23,60,110,0.05)]">
          <div className="mx-auto max-w-[1200px] space-y-8">
            <div>
              <p className="text-[13px] font-semibold tracking-[0.12em] text-[#0fa396] uppercase">
                {data.comparison.eyebrow}
              </p>
              <h2 className="mt-2 text-[26px] font-bold text-[#102a43] sm:text-[36px]">
                {data.comparison.title}
              </h2>
              <p className="mt-2.5 max-w-[780px] text-[15px] leading-[1.8] text-[#4a6280]">
                {data.comparison.subtitle}
              </p>
            </div>

            {/* Desktop Comparison Table */}
            <div className="hidden overflow-hidden rounded-2xl border border-[#dce9f5] md:block">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-[#dce9f5] bg-[#f3f8fd]">
                    <th className="w-[18%] px-6 py-4 text-[13.5px] font-bold text-[#102a43]">
                      {data.comparison.colDimension}
                    </th>
                    <th className="w-[41%] px-6 py-4 text-[13.5px] font-bold text-[#4a6280]">
                      <span className="inline-flex items-center gap-2">
                        <ShieldAlert className="h-4 w-4 text-[#d98040]" />
                        {data.comparison.colOrdinary}
                      </span>
                    </th>
                    <th className="w-[41%] bg-[#eaf4f3] px-6 py-4 text-[13.5px] font-bold text-[#0a6f66]">
                      <span className="inline-flex items-center gap-2">
                        <ShieldCheck className="h-4 w-4 text-[#0a6f66]" />
                        {data.comparison.colJanus}
                      </span>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#edf3fa]">
                  {data.comparison.rows.map((row) => (
                    <tr key={row.dimension} className="bg-white">
                      <td className="px-6 py-5 align-top text-[15px] font-bold text-[#102a43]">
                        {row.dimension}
                      </td>
                      <td className="px-6 py-5 align-top text-[14px] leading-[1.75] text-[#526e90]">
                        {row.ordinary}
                      </td>
                      <td className="bg-[#f7fcfb] px-6 py-5 align-top text-[14px] font-medium leading-[1.75] text-[#095454]">
                        <div className="flex items-start gap-2.5">
                          <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#0fa396]" />
                          <span>{row.janus}</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Stacked Cards */}
            <div className="grid grid-cols-1 gap-4 md:hidden">
              {data.comparison.rows.map((row) => (
                <div
                  key={row.dimension}
                  className="rounded-2xl border border-[#dce9f5] bg-[#f8fbfe] p-5 space-y-3"
                >
                  <h3 className="text-[16px] font-bold text-[#102a43]">
                    {row.dimension}
                  </h3>
                  <div className="rounded-xl bg-white p-3.5 border border-[#edf3fa]">
                    <p className="text-[11.5px] font-bold text-[#b45309]">
                      {data.comparison.colOrdinary}
                    </p>
                    <p className="mt-1 text-[13.5px] leading-relaxed text-[#526e90]">
                      {row.ordinary}
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#eaf4f3] p-3.5 border border-[#0fa396]/30">
                    <p className="text-[11.5px] font-bold text-[#0a6f66]">
                      {data.comparison.colJanus}
                    </p>
                    <p className="mt-1 text-[13.5px] font-medium leading-relaxed text-[#095454]">
                      {row.janus}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Janus Architecture Diagram Section */}
      <section
        id="architecture"
        className="mx-auto max-w-[1380px] px-4 sm:px-6 scroll-mt-28"
      >
        <div className="rounded-[24px] border border-[#e3ecf5] bg-[#eef4fa] px-6 py-14 md:rounded-[32px] md:px-10 md:py-16">
          <div className="mx-auto max-w-[1200px] space-y-8">
            <div>
              <p className="text-[13px] font-semibold tracking-[0.12em] text-[#0fa396] uppercase">
                {data.architecture.eyebrow}
              </p>
              <h2 className="mt-2 text-[26px] font-bold text-[#102a43] sm:text-[36px]">
                {data.architecture.title}
              </h2>
              <p className="mt-2.5 max-w-[840px] text-[15px] leading-[1.8] text-[#4a6280]">
                {data.architecture.subtitle}
              </p>
            </div>

            <JanusArchitectureDiagram />
          </div>
        </div>
      </section>

      {/* 4. Four Core Highlights (2x2 Cards) */}
      <section
        id="highlights"
        className="mx-auto max-w-[1380px] px-4 sm:px-6 scroll-mt-28"
      >
        <div className="rounded-[24px] border border-[#e3ecf5] bg-white px-6 py-14 md:rounded-[32px] md:px-10 md:py-16 shadow-[0_12px_36px_rgba(23,60,110,0.05)]">
          <div className="mx-auto max-w-[1200px] space-y-8">
            <div>
              <p className="text-[13px] font-semibold tracking-[0.12em] text-[#0fa396] uppercase">
                {data.highlights.eyebrow}
              </p>
              <h2 className="mt-2 text-[26px] font-bold text-[#102a43] sm:text-[36px]">
                {data.highlights.title}
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {data.highlights.items.map((item, idx) => {
                const Icon = HIGHLIGHT_ICONS[idx % HIGHLIGHT_ICONS.length];
                return (
                  <div
                    key={item.num}
                    className="flex flex-col justify-between rounded-[22px] border border-[#e3ecf5] bg-[#f8fbfe] p-7 transition-all hover:border-[#19c8b8] hover:bg-white hover:shadow-[0_14px_34px_rgba(23,60,110,0.06)]"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#eaf4f3] text-[#0a6f66]">
                          <Icon className="h-5 w-5" />
                        </div>
                        <span className="rounded-full bg-white px-3.5 py-1 text-[12px] font-semibold text-[#0a6f66] border border-[#dce9f5]">
                          {item.tag}
                        </span>
                      </div>
                      <h3 className="mt-5 text-[20px] font-bold text-[#102a43]">
                        {item.title}
                      </h3>
                      <p className="mt-3 text-[14.5px] leading-[1.8] text-[#4a6280]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Scenario Showcase (Diagram + Interactive Role Switcher) */}
      <section
        id="interactive-demo"
        className="mx-auto max-w-[1380px] px-4 sm:px-6 scroll-mt-28"
      >
        <div className="rounded-[24px] border border-[#e3ecf5] bg-[#eef4fa] px-6 py-14 md:rounded-[32px] md:px-10 md:py-16">
          <div className="mx-auto max-w-[1200px] space-y-8">
            <div>
              <p className="text-[13px] font-semibold tracking-[0.12em] text-[#0fa396] uppercase">
                {data.scenario.eyebrow}
              </p>
              <h2 className="mt-2 text-[26px] font-bold text-[#102a43] sm:text-[36px]">
                {data.scenario.title}
              </h2>
              <p className="mt-2.5 max-w-[820px] text-[15px] leading-[1.8] text-[#4a6280]">
                {data.scenario.subtitle}
              </p>
            </div>

            <RoleAccessSplitDiagram />
            <GovernedAskDataDemo />
          </div>
        </div>
      </section>

      {/* 6. Key Selling Point Trust Bar */}
      <section className="mx-auto max-w-[1380px] px-4 sm:px-6">
        <div
          className="rounded-[24px] px-6 py-12 text-white md:rounded-[32px] md:px-10 md:py-14 shadow-[0_20px_50px_rgba(9,45,60,0.18)]"
          style={{
            background:
              "linear-gradient(135deg, #095454 0%, #0a3d49 52%, #0c263a 100%)",
          }}
        >
          <div className="mx-auto max-w-[1200px]">
            <div className="text-center">
              <p className="text-[12px] font-semibold tracking-[0.14em] text-[#19c8b8] uppercase">
                {data.trustBar.eyebrow}
              </p>
              <h2 className="mt-1.5 text-[24px] font-bold text-white sm:text-[30px]">
                {data.trustBar.title}
              </h2>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {data.trustBar.metrics.map((m) => (
                <div
                  key={m.value}
                  className="rounded-2xl border border-white/15 bg-white/[0.06] px-5 py-6 text-center"
                >
                  <p className="text-[28px] font-extrabold tracking-tight text-[#19c8b8] sm:text-[32px]">
                    {m.value}
                  </p>
                  <p className="mt-2 text-[14px] leading-relaxed text-[#d7f3ef]">
                    {m.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Bottom CTA Banner */}
      <section className="mx-auto max-w-[1380px] px-4 sm:px-6">
        <div
          className="relative overflow-hidden rounded-[24px] px-6 py-14 text-center text-white md:rounded-[32px] md:px-12 md:py-16 shadow-[0_22px_54px_rgba(10,55,75,0.2)]"
          style={{
            background:
              "linear-gradient(125deg, #0a585c 0%, #0d6f74 42%, #1a6ab0 100%)",
          }}
        >
          <div className="relative z-10 mx-auto max-w-[820px]">
            <p className="text-[12.5px] font-semibold tracking-[0.14em] text-[#98f2e8] uppercase">
              {data.bottomCta.eyebrow}
            </p>
            <h2 className="mt-3 text-[26px] font-bold leading-snug tracking-[-0.02em] text-white sm:text-[36px]">
              {data.bottomCta.title}
            </h2>
            <p className="mt-4 text-[15px] leading-[1.8] text-white/88">
              {data.bottomCta.subtitle}
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => openConsultModal(consultTopic)}
                className="inline-flex h-12 items-center gap-2 rounded-full bg-[#0a2335] px-8 text-[14.5px] font-semibold text-white transition-all hover:bg-[#102a43] cursor-pointer"
              >
                <span>{data.bottomCta.primaryBtn}</span>
                <ArrowUpRight className="h-4 w-4 text-[#19c8b8]" />
              </button>
              <Link
                href="/contact"
                className="inline-flex h-12 items-center gap-2 rounded-full border border-white/40 bg-white/10 px-8 text-[14.5px] font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
              >
                <span>{data.bottomCta.secondaryBtn}</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
