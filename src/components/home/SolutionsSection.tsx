"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Layers,
  Hospital,
  Database,
  FileCheck2,
  BarChart3,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";
import { useSiteContent } from "@/data/i18n";
import { cn } from "@/lib/utils";

const SOLUTION_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  crm: Layers,
  access: Hospital,
  data: Database,
  medical: FileCheck2,
  bi: BarChart3,
  "ask-data": ShieldCheck,
};

export function SolutionsSection() {
  const { content, ui } = useSiteContent();
  const [activeStepId, setActiveStepId] = useState(
    content.operationalChainSteps[0].id
  );
  const activeStep =
    content.operationalChainSteps.find((s) => s.id === activeStepId) ??
    content.operationalChainSteps[0];

  return (
    <section
      className="mx-auto max-w-[1380px] px-4 sm:px-6"
      aria-labelledby="solutions-heading"
    >
      <div className="rounded-[24px] border border-[#e3ecf5] bg-[#eef4fa] px-6 py-14 md:rounded-[32px] md:px-10 md:py-20">
        <div className="mx-auto max-w-[1200px]">
          {/* Header Row */}
          <div className="flex flex-col items-start justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="text-[13px] font-semibold tracking-[0.12em] text-[#0fa396] uppercase">
                {ui.solutionsSection.eyebrow}
              </p>
              <h2
                id="solutions-heading"
                className="mt-2 text-[28px] font-bold tracking-[-0.02em] text-[#102a43] sm:text-[38px]"
              >
                {ui.solutionsSection.heading}
              </h2>
            </div>

            <Link
              href="/zhuoying"
              className="inline-flex h-12 shrink-0 items-center gap-2 rounded-full border border-[#d4e2f0] bg-white px-7 text-[14px] font-semibold text-[#102a43] transition-all hover:border-[#0fa396] hover:text-[#0a6f66]"
            >
              <span>{ui.solutionsSection.cta}</span>
              <ArrowUpRight className="h-4 w-4 text-[#0fa396]" />
            </Link>
          </div>

          {/* 3 x 2 Balanced Grid for 6 Core Solutions */}
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {content.solutionsList.map((sol) => {
              const Icon = SOLUTION_ICONS[sol.iconKey] ?? Layers;
              return (
                <Link
                  key={sol.id}
                  href={sol.href}
                  className="group flex flex-col justify-between rounded-[20px] border border-[#e3ecf5] bg-white p-7 shadow-[0_10px_28px_rgba(23,60,110,0.05)] transition-all duration-200 hover:-translate-y-1 hover:border-[#19c8b8] hover:shadow-[0_18px_40px_rgba(15,35,65,0.1)]"
                >
                  <div>
                    <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#d7ece9] bg-[#eaf4f3] text-[#0a6f66] transition-colors group-hover:bg-[#0a6f66] group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-5 text-[20px] font-bold text-[#102a43] group-hover:text-[#0a6f66]">
                      {sol.title}
                    </h3>
                    <p className="mt-2.5 text-[14px] leading-[1.75] text-[#4a6280]">
                      {sol.description}
                    </p>
                  </div>

                  <div className="mt-6">
                    <span className="inline-flex items-center gap-1 text-[14px] font-semibold text-[#0a6f66] underline underline-offset-4">
                      {ui.solutionsSection.viewDetails}
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Balanced Full-Width Custom Rollout Strip */}
          <div className="mt-6 flex flex-col items-start justify-between gap-5 rounded-[20px] border border-[#0fa396]/30 bg-gradient-to-r from-[#095454] via-[#0a6462] to-[#0a6f66] px-7 py-6 text-white shadow-[0_12px_30px_rgba(9,84,84,0.16)] md:flex-row md:items-center">
            <div className="max-w-[780px]">
              <p className="text-[12px] font-semibold tracking-[0.12em] text-[#98f2e8] uppercase">
                {ui.solutionsSection.customCardEyebrow}
              </p>
              <h3 className="mt-1.5 text-[20px] font-bold leading-snug text-white">
                {ui.solutionsSection.customCardTitle}
              </h3>
              <p className="mt-1.5 text-[14px] leading-[1.7] text-[#d3efec]">
                {ui.solutionsSection.customCardDesc}
              </p>
            </div>
            <Link
              href="/solutions"
              className="inline-flex h-11 shrink-0 items-center gap-1.5 rounded-full bg-white px-6 text-[13.5px] font-semibold text-[#095454] transition-transform hover:translate-x-0.5"
            >
              <span>{ui.solutionsSection.customCardBtn}</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Interactive 5-Step Operational Loop */}
          <div className="mt-10 rounded-[20px] border border-[#e3ecf5] bg-white p-6 shadow-[0_10px_28px_rgba(23,60,110,0.05)] md:p-8">
            <div className="flex flex-col justify-between gap-3 border-b border-[#edf3fa] pb-5 md:flex-row md:items-end">
              <div>
                <span className="text-[12px] font-semibold tracking-wider text-[#0fa396] uppercase">
                  {ui.solutionsSection.chainEyebrow}
                </span>
                <h3 className="mt-1 text-[21px] font-bold text-[#102a43]">
                  {ui.solutionsSection.chainHeading}
                </h3>
              </div>
              <p className="text-[13px] text-[#526e90]">
                {ui.solutionsSection.chainHint}
              </p>
            </div>

            <div
              className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5"
              role="tablist"
              aria-label="Operational Loop Steps"
            >
              {content.operationalChainSteps.map((step) => {
                const isSelected = step.id === activeStep.id;
                return (
                  <button
                    key={step.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveStepId(step.id)}
                    className={cn(
                      "rounded-xl border px-4 py-3 text-left transition-all cursor-pointer",
                      isSelected
                        ? "border-[#0a6f66] bg-[#0a6f66] text-white shadow-[0_8px_20px_rgba(10,111,102,0.2)]"
                        : "border-[#e3ecf5] bg-[#f8fbfe] text-[#33475e] hover:border-[#19c8b8] hover:bg-white"
                    )}
                  >
                    <span
                      className={cn(
                        "block text-[11px] font-bold tracking-wider",
                        isSelected ? "text-[#98f2e8]" : "text-[#0fa396]"
                      )}
                    >
                      {ui.solutionsSection.stepPrefix} {step.num}
                    </span>
                    <span className="mt-0.5 block text-[15px] font-bold">
                      {step.title}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-5 grid grid-cols-1 items-center gap-6 rounded-2xl border border-[#edf3fa] bg-[#f3f8fd] p-5 md:grid-cols-12 md:p-6">
              <div className="md:col-span-4">
                <span className="inline-block rounded-full bg-[#eaf4f3] px-3 py-1 text-[12px] font-semibold text-[#0a6f66]">
                  {activeStep.badge}
                </span>
                <h4 className="mt-2.5 text-[20px] font-bold text-[#102a43]">
                  {activeStep.num} · {activeStep.title}
                </h4>
                <p className="mt-1.5 text-[14px] text-[#4a6280]">
                  {activeStep.subtitle}
                </p>
              </div>
              <div className="md:col-span-8">
                <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {activeStep.highlights.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-start gap-2.5 rounded-xl bg-white p-3.5 text-[13.5px] leading-relaxed text-[#33475e] border border-[#e3ecf5]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0fa396]" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
