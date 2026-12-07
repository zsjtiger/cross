"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Target,
  Stethoscope,
  Cpu,
  ShieldCheck,
} from "lucide-react";
import {
  PRACTICE_PILLARS,
  VALUE_PILLARS,
  WHY_STATS_SLIDES,
} from "@/data/site-content";
import { cn } from "@/lib/utils";

const PILLAR_ICONS = [Target, Stethoscope, Cpu, ShieldCheck];

export function WhyCrossNowSection() {
  const [statSlideIdx, setStatSlideIdx] = useState(0);
  const currentStats = WHY_STATS_SLIDES[statSlideIdx];

  return (
    <section
      className="mx-auto max-w-[1380px] px-4 sm:px-6"
      aria-labelledby="why-crossnow-heading"
    >
      <div className="rounded-[24px] border border-[#e3ecf5] bg-white px-6 py-14 shadow-[0_12px_36px_rgba(23,60,110,0.05)] md:rounded-[32px] md:px-10 md:py-20">
        <div className="mx-auto max-w-[1200px]">
          {/* Sub-block A: 2-Column Split Top */}
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <p className="text-[13px] font-semibold tracking-[0.12em] text-[#0fa396] uppercase">
                为什么选择踏雪科技
              </p>
              <h2
                id="why-crossnow-heading"
                className="mt-2.5 text-[28px] font-bold leading-[1.32] tracking-[-0.02em] text-[#102a43] sm:text-[36px]"
              >
                聚焦高临床价值管线，提升医学与商业化执行效能
              </h2>
              <p className="mt-4 text-[15px] leading-[1.8] text-[#4a6280]">
                踏雪科技（CrossNow）由行业资深从业者创办，用 AI CRM 与智能体套件串联医学循证与商业化执行；自 2023 年 9 月首款产品发布并持续每月迭代至今，已在高合规要求的药企场景中不断打磨。
              </p>
              <Link
                href="/about"
                className="mt-7 inline-flex h-12 items-center gap-2 rounded-full border border-[#d4e2f0] bg-white px-7 text-[14px] font-semibold text-[#102a43] transition-all hover:border-[#0fa396] hover:text-[#0a6f66]"
              >
                <span>了解更多</span>
                <ArrowUpRight className="h-4 w-4 text-[#0fa396]" />
              </Link>
            </div>

            {/* Right: 2x2 KPI Stats Carousel */}
            <div className="lg:col-span-7">
              <div className="grid grid-cols-1 gap-x-8 gap-y-8 rounded-2xl border border-[#edf3fa] bg-[#f8fbfe] p-6 sm:grid-cols-2 sm:p-8">
                {currentStats.map((stat) => (
                  <div
                    key={stat.value + stat.suffix}
                    className="border-b border-[#e3ecf5] pb-5 last:border-b-0 sm:nth-[3]:border-b-0 sm:nth-[4]:border-b-0 sm:nth-[3]:pb-0 sm:nth-[4]:pb-0"
                  >
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-[42px] font-bold tracking-[-0.03em] text-[#0a6f66] leading-none sm:text-[48px]">
                        {stat.value}
                      </span>
                      <span className="text-[16px] font-semibold text-[#0fa396]">
                        {stat.suffix}
                      </span>
                    </div>
                    <p className="mt-2.5 text-[13.5px] leading-[1.7] text-[#4a6280]">
                      {stat.desc}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex items-center justify-end gap-2">
                {WHY_STATS_SLIDES.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setStatSlideIdx(idx)}
                    aria-label={`查看第 ${idx + 1} 组核心数据`}
                    className={cn(
                      "h-2.5 rounded-full transition-all cursor-pointer",
                      idx === statSlideIdx
                        ? "w-8 bg-[#0a6f66]"
                        : "w-2.5 bg-[#cdddec] hover:bg-[#8cb8d6]"
                    )}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Sub-block B: 4-Column Value Pillars with top 2px hairline rule */}
          <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {VALUE_PILLARS.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
              return (
                <div
                  key={pillar.id}
                  className="border-t-2 border-[#0fa396] pt-5"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#eaf4f3] text-[#0a6f66]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-[18px] font-bold text-[#102a43]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-[1.75] text-[#4a6280]">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Sub-block C: Embedded Dark Rounded Sub-Banner (关于业务实践) */}
          <div className="mt-14 rounded-[24px] bg-[#095454] p-7 text-white md:rounded-[28px] md:p-11">
            <div className="flex flex-col items-start justify-between gap-4 border-b border-white/15 pb-7 md:flex-row md:items-center">
              <div>
                <p className="text-[12px] font-semibold tracking-[0.14em] text-[#19c8b8] uppercase">
                  CROSSNOW IN ACTION
                </p>
                <h3 className="mt-1.5 text-[24px] font-bold text-white sm:text-[28px]">
                  业务实践：立足医药商业化与医学一线
                </h3>
              </div>
              <Link
                href="/solutions"
                className="inline-flex h-11 shrink-0 items-center gap-2 rounded-full border border-white/35 bg-white/10 px-6 text-[13.5px] font-semibold text-white transition-all hover:border-[#19c8b8] hover:bg-[#0fa396]"
              >
                <span>探索完整实践</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-7 md:grid-cols-3">
              {PRACTICE_PILLARS.map((item) => (
                <div
                  key={item.title}
                  className="border-l-2 border-[#19c8b8] pl-5"
                >
                  <h4 className="text-[17px] font-bold text-white">
                    {item.title}
                  </h4>
                  <p className="mt-2 text-[14px] leading-[1.75] text-[#cde8e5]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
