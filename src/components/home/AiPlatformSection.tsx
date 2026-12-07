"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import {
  AI_EVOLUTION_STAGES,
  AI_KPI_STRIP,
  AI_PLATFORM_CARDS,
} from "@/data/site-content";
import { cn } from "@/lib/utils";

export function AiPlatformSection() {
  const [activeStageId, setActiveStageId] = useState(AI_EVOLUTION_STAGES[2].id);
  const currentStage =
    AI_EVOLUTION_STAGES.find((s) => s.id === activeStageId) ??
    AI_EVOLUTION_STAGES[2];

  return (
    <section
      className="mx-auto max-w-[1380px] px-4 sm:px-6"
      aria-labelledby="ai-platform-heading"
    >
      <div
        className="relative overflow-hidden rounded-[24px] px-6 py-14 text-white md:rounded-[32px] md:px-10 md:py-20 shadow-[0_24px_60px_rgba(9,45,60,0.2)]"
        style={{
          background:
            "linear-gradient(140deg, #095454 0%, #0a3c48 48%, #0c263a 100%)",
        }}
      >
        <div
          className="pointer-events-none absolute right-[-60px] top-[-60px] h-[340px] w-[340px] rounded-full opacity-25 blur-3xl"
          style={{
            background: "radial-gradient(circle, #19c8b8 0%, transparent 70%)",
          }}
        />

        <div className="relative z-10 mx-auto max-w-[1200px]">
          {/* Section Header */}
          <div className="text-center">
            <p className="text-[13px] font-semibold tracking-[0.14em] text-[#19c8b8] uppercase">
              CrossNow AI
            </p>
            <h2
              id="ai-platform-heading"
              className="mt-2 text-[28px] font-bold tracking-[-0.02em] text-white sm:text-[38px]"
            >
              面向生命科学的行业级 AI 与智能体套件
            </h2>
            <p className="mx-auto mt-3 max-w-[680px] text-[15px] leading-[1.75] text-[#c7e4e2]">
              从商业化数据沉淀出发，以 AI 辅助与多智能体协同提升医学循证与商业化执行效能。
            </p>
          </div>

          {/* 4-Column Translucent Glass Cards */}
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {AI_PLATFORM_CARDS.map((card) => (
              <Link
                key={card.id}
                href={card.href}
                className="group flex flex-col justify-between rounded-2xl border border-white/15 bg-white/[0.06] p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#19c8b8]/60 hover:bg-white/[0.11]"
              >
                <div>
                  <h3 className="text-[18px] font-bold leading-snug text-[#19c8b8]">
                    {card.title}
                  </h3>
                  <p className="mt-3 text-[13.5px] leading-[1.75] text-white/85">
                    {card.description}
                  </p>
                </div>
                <div className="mt-6 flex justify-center">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-white transition-all group-hover:border-[#19c8b8] group-hover:bg-[#19c8b8] group-hover:text-[#092b36]">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {/* Interactive 3-Stage AI Evolution Switcher (from CrossNow Home) */}
          <div className="mt-10 rounded-2xl border border-white/15 bg-[#072633]/65 p-5 sm:p-7">
            <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-5 lg:flex-row lg:items-center">
              <div>
                <span className="text-[12px] font-semibold tracking-wider text-[#19c8b8] uppercase">
                  演进路径 · FROM SAAS TO AGENT
                </span>
                <h3 className="mt-1 text-[20px] font-bold text-white">
                  从 SaaS 数字化底座迈向 AI to Agent 双智能体协同
                </h3>
              </div>

              <div
                className="flex flex-wrap gap-2"
                role="tablist"
                aria-label="AI 演进三阶段切换"
              >
                {AI_EVOLUTION_STAGES.map((stage) => {
                  const selected = stage.id === currentStage.id;
                  return (
                    <button
                      key={stage.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveStageId(stage.id)}
                      className={cn(
                        "rounded-full px-4 py-2 text-[13px] font-semibold transition-all cursor-pointer",
                        selected
                          ? "bg-[#19c8b8] text-[#082430]"
                          : "border border-white/20 bg-white/5 text-white/80 hover:bg-white/10 hover:text-white"
                      )}
                    >
                      {stage.stageTag}：{stage.title}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
              <div className="lg:col-span-5 space-y-2.5">
                <span className="inline-block rounded-full bg-[#19c8b8]/15 px-3 py-1 text-[12px] font-semibold text-[#19c8b8]">
                  {currentStage.badge}
                </span>
                <h4 className="text-[20px] font-bold text-white">
                  {currentStage.title}
                </h4>
                <p className="text-[13.5px] font-medium text-[#9be7e0]">
                  {currentStage.subtitle}
                </p>
                <p className="text-[13.5px] leading-[1.75] text-white/80">
                  {currentStage.description}
                </p>
              </div>

              <div className="lg:col-span-7">
                <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
                  {currentStage.flowNodes.map((node, index) => (
                    <React.Fragment key={node.label}>
                      <div className="flex-1 rounded-xl border border-white/15 bg-white/[0.06] px-4 py-4 text-center">
                        <p className="text-[14.5px] font-bold text-white">
                          {node.label}
                        </p>
                        <p className="mt-1 text-[12px] text-[#9be7e0]">
                          {node.role}
                        </p>
                      </div>
                      {index < currentStage.flowNodes.length - 1 && (
                        <div className="flex justify-center text-[#19c8b8]">
                          <ArrowRight className="h-5 w-5 rotate-90 sm:rotate-0" />
                        </div>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom 3-Column KPI Strip */}
          <div className="mt-12 border-t border-white/12 pt-10 text-center">
            <p className="text-[17px] font-semibold text-[#cdeae7]">
              回归学术本源，重塑药企与医生的深度连接价值
            </p>
            <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
              {AI_KPI_STRIP.map((kpi) => (
                <div key={kpi.value} className="px-4">
                  <p className="text-[52px] font-light tracking-[-0.03em] text-white sm:text-[60px] leading-none">
                    {kpi.value}
                  </p>
                  <p className="mx-auto mt-3 max-w-[280px] text-[13.5px] leading-[1.7] text-[#bddad7]">
                    {kpi.label}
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
