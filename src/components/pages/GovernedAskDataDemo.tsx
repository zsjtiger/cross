"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Code2,
  Columns2,
  Database,
  FileText,
  KeyRound,
  MessageSquare,
  ShieldAlert,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import { useLanguage } from "@/components/layout/LanguageContext";
import { getGovernedAskData, type RoleScenarioProfile } from "@/data/governed-ask-data";
import { cn } from "@/lib/utils";

type ViewMode = "both" | "regional_analyst" | "business_manager";

function RoleOutcomeCard({
  profile,
  scenarioLabels,
}: {
  profile: RoleScenarioProfile;
  scenarioLabels: ReturnType<typeof getGovernedAskData>["scenario"];
}) {
  const [traceOpen, setTraceOpen] = useState(true);
  const isAnalyst = profile.id === "regional_analyst";

  return (
    <div
      className={cn(
        "flex flex-col justify-between rounded-[20px] border bg-white p-6 shadow-[0_12px_32px_rgba(23,60,110,0.06)]",
        isAnalyst ? "border-[#d98040]/45" : "border-[#0fa396]/55"
      )}
    >
      <div>
        {/* Role Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#edf3fa] pb-4">
          <div className="flex items-center gap-2.5">
            <div
              className={cn(
                "flex h-10 w-10 items-center justify-center rounded-xl",
                isAnalyst
                  ? "bg-[#fff6ed] text-[#d98040]"
                  : "bg-[#eaf4f3] text-[#0a6f66]"
              )}
            >
              {isAnalyst ? (
                <UserCheck className="h-5 w-5" />
              ) : (
                <ShieldCheck className="h-5 w-5" />
              )}
            </div>
            <div>
              <h4 className="text-[18px] font-bold text-[#102a43]">
                {profile.roleTitle}
              </h4>
              <p className="text-[12.5px] text-[#526e90]">{profile.persona}</p>
            </div>
          </div>
          <span
            className={cn(
              "rounded-full px-3 py-1 text-[11.5px] font-bold",
              isAnalyst
                ? "bg-[#fff6ed] text-[#b45309] border border-[#d98040]/30"
                : "bg-[#eaf4f3] text-[#0a6f66] border border-[#0fa396]/30"
            )}
          >
            {profile.scopeBadge}
          </span>
        </div>

        {/* Token + RLAC/CLAC Policy Pills */}
        <div className="mt-4 space-y-2 rounded-xl bg-[#f3f8fd] p-3.5 text-[12px]">
          <div className="flex items-center gap-2 font-semibold text-[#102a43]">
            <KeyRound className="h-3.5 w-3.5 text-[#2f7fe0]" />
            <span>{profile.tokenBadge}</span>
          </div>
          <div className="flex flex-wrap gap-2 pt-0.5">
            <span className="rounded-md bg-white px-2.5 py-1 font-semibold text-[#0a6f66] border border-[#dce9f5]">
              {profile.rlacRule}
            </span>
            <span
              className={cn(
                "rounded-md px-2.5 py-1 font-semibold border",
                isAnalyst
                  ? "bg-[#fff5f5] text-[#c93b3b] border-[#c93b3b]/25"
                  : "bg-white text-[#0a6f66] border-[#dce9f5]"
              )}
            >
              {profile.clacRule}
            </span>
          </div>
        </div>

        {/* Summary */}
        <p className="mt-4 text-[14px] leading-[1.75] text-[#4a6280]">
          {profile.summary}
        </p>

        {/* Metric Tiles */}
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {profile.metrics.map((m) => {
            const isDenied = m.status === "denied";
            return (
              <div
                key={m.label}
                className={cn(
                  "rounded-2xl border p-4",
                  isDenied
                    ? "border-[#c93b3b]/35 bg-[#fff5f5]"
                    : "border-[#dce9f5] bg-[#f8fbfe]"
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[12px] font-semibold text-[#4a6280]">
                    {m.label}
                  </span>
                  {isDenied ? (
                    <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full bg-[#c93b3b]/10 px-2.5 py-0.5 text-[10.5px] font-bold text-[#c93b3b]">
                      <ShieldAlert className="h-3 w-3" />
                      {scenarioLabels.deniedLabel}
                    </span>
                  ) : (
                    <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full bg-[#eaf4f3] px-2.5 py-0.5 text-[10.5px] font-bold text-[#0a6f66]">
                      <CheckCircle2 className="h-3 w-3" />
                      {scenarioLabels.allowedLabel}
                    </span>
                  )}
                </div>
                <p
                  className={cn(
                    "mt-2 text-[22px] font-extrabold tracking-tight",
                    isDenied ? "text-[#c93b3b]" : "text-[#102a43]"
                  )}
                >
                  {m.value}
                </p>
                <p className="mt-1.5 text-[12px] leading-relaxed text-[#526e90]">
                  {m.note}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Expandable Lineage + SQL + Audit Drawer */}
      <div className="mt-5 border-t border-[#edf3fa] pt-4">
        <button
          type="button"
          onClick={() => setTraceOpen((prev) => !prev)}
          className="flex w-full items-center justify-between text-[13px] font-semibold text-[#0a6f66] hover:text-[#095454] cursor-pointer"
        >
          <span className="inline-flex items-center gap-1.5">
            <Code2 className="h-4 w-4" />
            <span>
              {traceOpen
                ? scenarioLabels.auditToggleHide
                : scenarioLabels.auditToggleShow}
            </span>
          </span>
          {traceOpen ? (
            <ChevronUp className="h-4 w-4" />
          ) : (
            <ChevronDown className="h-4 w-4" />
          )}
        </button>

        {traceOpen && (
          <div className="mt-3 space-y-2.5 rounded-xl bg-[#0a2335] p-4 text-[12px] text-[#cdeae7]">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2">
              <span className="inline-flex items-center gap-1.5">
                <Database className="h-3.5 w-3.5 text-[#19c8b8]" />
                <strong className="text-white">
                  {scenarioLabels.lineageModelLabel}:
                </strong>{" "}
                {profile.lineageModel}
              </span>
              <span
                className={cn(
                  "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold",
                  isAnalyst
                    ? "bg-[#c93b3b]/20 text-[#ffb4b4]"
                    : "bg-[#19c8b8]/20 text-[#19c8b8]"
                )}
              >
                <FileText className="h-3 w-3" />
                {profile.auditStatus}
              </span>
            </div>

            <div>
              <p className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-[#98f2e8]">
                {scenarioLabels.compiledSqlLabel}
              </p>
              <pre className="overflow-x-auto rounded-lg bg-[#061826] p-3 font-mono text-[11.5px] leading-relaxed text-[#e6f7f5]">
                <code>{profile.compiledSql}</code>
              </pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export function GovernedAskDataDemo() {
  const { lang } = useLanguage();
  const data = getGovernedAskData(lang);
  const { scenario } = data;
  const [viewMode, setViewMode] = useState<ViewMode>("both");

  const visibleProfiles =
    viewMode === "both"
      ? scenario.profiles
      : scenario.profiles.filter((p) => p.id === viewMode);

  return (
    <div className="rounded-[24px] border border-[#e3ecf5] bg-[#f8fbfe] p-5 shadow-[0_14px_38px_rgba(23,60,110,0.06)] md:p-8">
      {/* Prompt & Role Switcher Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-[#e3ecf5] pb-5 lg:flex-row lg:items-center">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#eaf4f3] px-3 py-1 text-[12px] font-semibold text-[#0a6f66]">
            <MessageSquare className="h-3.5 w-3.5" />
            {scenario.promptLabel}
          </span>
          <h3 className="mt-2.5 text-[21px] font-bold text-[#102a43] sm:text-[24px]">
            {scenario.question}
          </h3>
        </div>

        <div
          className="inline-flex flex-wrap gap-1.5 rounded-full border border-[#dce9f5] bg-white p-1.5"
          role="tablist"
          aria-label="Role View Switcher"
        >
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === "both"}
            onClick={() => setViewMode("both")}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[13px] font-semibold transition-all cursor-pointer",
              viewMode === "both"
                ? "bg-[#0a6f66] text-white shadow-sm"
                : "text-[#4a6280] hover:bg-[#f3f8fd]"
            )}
          >
            <Columns2 className="h-3.5 w-3.5" />
            <span>{scenario.viewBothLabel}</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === "regional_analyst"}
            onClick={() => setViewMode("regional_analyst")}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[13px] font-semibold transition-all cursor-pointer",
              viewMode === "regional_analyst"
                ? "bg-[#d98040] text-white shadow-sm"
                : "text-[#4a6280] hover:bg-[#f3f8fd]"
            )}
          >
            <UserCheck className="h-3.5 w-3.5" />
            <span>{scenario.viewAnalystLabel}</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === "business_manager"}
            onClick={() => setViewMode("business_manager")}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[13px] font-semibold transition-all cursor-pointer",
              viewMode === "business_manager"
                ? "bg-[#095454] text-white shadow-sm"
                : "text-[#4a6280] hover:bg-[#f3f8fd]"
            )}
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>{scenario.viewManagerLabel}</span>
          </button>
        </div>
      </div>

      {/* Role Result Grid */}
      <div
        className={cn(
          "mt-6 grid grid-cols-1 gap-6",
          viewMode === "both" ? "lg:grid-cols-2" : "max-w-[780px] mx-auto"
        )}
      >
        {visibleProfiles.map((profile) => (
          <RoleOutcomeCard
            key={profile.id}
            profile={profile}
            scenarioLabels={scenario}
          />
        ))}
      </div>
    </div>
  );
}
