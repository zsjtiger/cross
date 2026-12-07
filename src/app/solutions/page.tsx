import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { HeroArtwork } from "@/components/visuals/CrossNowVisuals";
import {
  OPERATIONAL_CHAIN_STEPS,
  SOLUTIONS_LIST,
} from "@/data/site-content";
import { PreFooterCta } from "@/components/home/PreFooterCta";

export const metadata: Metadata = {
  title: "全链条解决方案 — 踏雪科技 CrossNow",
  description:
    "从市场策略、阶段主线、两条战线到多角色协同与系统能力，助力药企建立高临床价值管线商业化运营闭环。",
};

export default function SolutionsPage() {
  return (
    <div className="space-y-10 pb-8 pt-4 md:space-y-14">
      <section className="mx-auto max-w-[1380px] px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-[24px] px-6 py-14 text-white md:rounded-[32px] md:px-12 md:py-20 shadow-[0_24px_60px_rgba(9,60,72,0.18)]">
          <HeroArtwork variant="ai-platform" />
          <div className="relative z-10 mx-auto max-w-[1200px]">
            <p className="text-[12.5px] font-semibold tracking-[0.14em] text-[#98f2e8] uppercase">
              PHARMA COMMERCIAL SOLUTIONS
            </p>
            <h1 className="mt-3 max-w-[780px] text-[30px] font-extrabold leading-[1.3] tracking-[-0.025em] text-white sm:text-[44px]">
              全链条医药商业化解决方案：从准入到持续增量
            </h1>
            <p className="mt-4 max-w-[660px] text-[15.5px] leading-[1.8] text-white/88">
              以统一主数据与智能体能力打通策略设计、进院准入、双线作战、学术合规会议与 BI 洞察闭环。
            </p>
          </div>
        </div>
      </section>

      {/* Expanded 5 Solutions */}
      <section className="mx-auto max-w-[1380px] px-4 sm:px-6">
        <div className="rounded-[24px] border border-[#e3ecf5] bg-white px-6 py-14 md:rounded-[32px] md:px-10 md:py-16">
          <div className="mx-auto max-w-[1200px] space-y-6">
            <div>
              <p className="text-[13px] font-semibold tracking-[0.12em] text-[#0fa396] uppercase">
                SOLUTION MODULES
              </p>
              <h2 className="mt-2 text-[28px] font-bold text-[#102a43] sm:text-[34px]">
                五大核心方案矩阵
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {SOLUTIONS_LIST.map((sol, idx) => (
                <div
                  key={sol.id}
                  id={sol.id}
                  className="flex flex-col justify-between rounded-2xl border border-[#e3ecf5] bg-[#f8fbfe] p-7"
                >
                  <div>
                    <span className="inline-block rounded-full bg-[#eaf4f3] px-3 py-1 text-[12px] font-semibold text-[#0a6f66]">
                      核心方案 0{idx + 1}
                    </span>
                    <h3 className="mt-3 text-[21px] font-bold text-[#102a43]">
                      {sol.title}
                    </h3>
                    <p className="mt-2.5 text-[14.5px] leading-[1.8] text-[#4a6280]">
                      {sol.description}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#e3ecf5] pt-4">
                    <Link
                      href={sol.id === "zoyine-crm" ? "/zhuoying" : "/contact"}
                      className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#0a6f66] hover:underline"
                    >
                      <span>
                        {sol.id === "zoyine-crm"
                          ? "查看卓盈 CRM 详情"
                          : "咨询方案定制演示"}
                      </span>
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5-Step Operational Chain Expanded */}
      <section id="chain" className="mx-auto max-w-[1380px] px-4 sm:px-6">
        <div className="rounded-[24px] border border-[#e3ecf5] bg-[#eef4fa] px-6 py-14 md:rounded-[32px] md:px-10 md:py-16">
          <div className="mx-auto max-w-[1200px]">
            <p className="text-[13px] font-semibold tracking-[0.12em] text-[#0fa396] uppercase">
              5-STEP OPERATIONAL CHAIN
            </p>
            <h2 className="mt-2 text-[28px] font-bold text-[#102a43] sm:text-[34px]">
              服务药企运营全链条：五步端到端执行闭环
            </h2>

            <div className="mt-8 space-y-4">
              {OPERATIONAL_CHAIN_STEPS.map((step) => (
                <div
                  key={step.id}
                  className="grid grid-cols-1 gap-6 rounded-2xl border border-[#e3ecf5] bg-white p-6 md:grid-cols-12 md:items-center"
                >
                  <div className="md:col-span-4">
                    <span className="inline-block rounded-full bg-[#eaf4f3] px-3 py-1 text-[12px] font-semibold text-[#0a6f66]">
                      STEP {step.num} · {step.badge}
                    </span>
                    <h3 className="mt-2.5 text-[21px] font-bold text-[#102a43]">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-[14px] text-[#4a6280]">
                      {step.subtitle}
                    </p>
                  </div>
                  <div className="md:col-span-8">
                    <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {step.highlights.map((pt) => (
                        <li
                          key={pt}
                          className="flex items-start gap-2.5 rounded-xl bg-[#f8fbfe] p-3.5 text-[13.5px] leading-relaxed text-[#33475e] border border-[#edf3fa]"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0fa396]" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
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
