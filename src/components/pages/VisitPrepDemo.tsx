"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  Database,
  Edit3,
  Laptop,
  ListChecks,
  RefreshCw,
  Smartphone,
  Sparkles,
  Tablet,
  Wrench,
} from "lucide-react";
import { useSiteContent } from "@/data/i18n";
import { cn } from "@/lib/utils";

export function VisitPrepDemo() {
  const { content, ui, lang } = useSiteContent();
  const [viewMode, setViewMode] = useState<"checklist" | "editable">("checklist");
  const [isGenerating, setIsGenerating] = useState(false);
  const [statusPhase, setStatusPhase] = useState<
    "idle" | "step1" | "step2" | "done"
  >("idle");
  const [savedNotice, setSavedNotice] = useState(false);

  const [editsByLang, setEditsByLang] = useState<
    Record<string, Record<string, string>>
  >({});

  const getFieldValue = (key: string, defaultContent: string) =>
    editsByLang[lang]?.[key] ?? defaultContent;

  const handleTriggerGenerate = () => {
    setSavedNotice(false);
    setIsGenerating(true);
    setStatusPhase("step1");

    setTimeout(() => {
      setStatusPhase("step2");
    }, 450);

    setTimeout(() => {
      setIsGenerating(false);
      setStatusPhase("done");
    }, 950);
  };

  const handleFieldChange = (key: string, value: string) => {
    setSavedNotice(false);
    setEditsByLang((prev) => ({
      ...prev,
      [lang]: {
        ...(prev[lang] ?? {}),
        [key]: value,
      },
    }));
  };

  const handleSaveFields = () => {
    setSavedNotice(true);
  };

  const statusText =
    statusPhase === "step1"
      ? ui.crossnowPage.demoStatusStep1
      : statusPhase === "step2"
      ? ui.crossnowPage.demoStatusStep2
      : statusPhase === "done"
      ? ui.crossnowPage.demoStatusDone
      : ui.crossnowPage.demoStatusIdle;

  return (
    <div className="rounded-[24px] border border-[#e3ecf5] bg-white p-6 shadow-[0_14px_38px_rgba(23,60,110,0.06)] md:p-8">
      {/* Simulated Record Top Bar */}
      <div className="flex flex-col justify-between gap-4 border-b border-[#edf3fa] pb-5 lg:flex-row lg:items-center">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[#eaf4f3] px-3 py-1 text-[12px] font-semibold text-[#0a6f66]">
              {ui.crossnowPage.demoRecordTag}
            </span>
            <span className="text-[12.5px] text-[#526e90]">
              {ui.crossnowPage.demoAccountInfo}
            </span>
          </div>
          <h3 className="mt-2.5 text-[21px] font-bold text-[#102a43]">
            {ui.crossnowPage.demoTitle}
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleTriggerGenerate}
            disabled={isGenerating}
            className="inline-flex h-11 items-center gap-2 rounded-full bg-[#0a6f66] px-6 text-[13.5px] font-semibold text-white shadow-[0_8px_20px_rgba(10,111,102,0.22)] transition-all hover:bg-[#095454] disabled:opacity-75 cursor-pointer"
          >
            {isGenerating ? (
              <RefreshCw className="h-4 w-4 animate-spin text-[#98f2e8]" />
            ) : (
              <Sparkles className="h-4 w-4 text-[#98f2e8]" />
            )}
            <span>
              {isGenerating
                ? ui.crossnowPage.demoRunning
                : ui.crossnowPage.demoBtn}
            </span>
          </button>

          <div className="inline-flex rounded-full border border-[#e3ecf5] bg-[#f3f8fd] p-1">
            <button
              type="button"
              onClick={() => setViewMode("checklist")}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[12.5px] font-semibold transition-colors cursor-pointer",
                viewMode === "checklist"
                  ? "bg-white text-[#0a6f66] shadow-sm"
                  : "text-[#4a6280]"
              )}
            >
              <ListChecks className="h-3.5 w-3.5" />
              <span>{ui.crossnowPage.demoTabList}</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("editable")}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[12.5px] font-semibold transition-colors cursor-pointer",
                viewMode === "editable"
                  ? "bg-white text-[#0a6f66] shadow-sm"
                  : "text-[#4a6280]"
              )}
            >
              <Edit3 className="h-3.5 w-3.5" />
              <span>{ui.crossnowPage.demoTabEdit}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Execution Status Strip */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#dce9f5] bg-[#f3f8fd] px-4 py-3 text-[13px]">
        <div className="flex items-center gap-2.5 text-[#102a43] font-medium">
          <span className="h-2 w-2 rounded-full bg-[#0fa396]" />
          <span>{statusText}</span>
        </div>
        <div className="flex flex-wrap items-center gap-3 text-[12px] font-semibold text-[#4a6280]">
          <span className="inline-flex items-center gap-1 text-[#0a6f66]">
            <Database className="h-3.5 w-3.5" />
            {ui.crossnowPage.demoOntologyTag}
          </span>
          <span className="inline-flex items-center gap-1 text-[#2f7fe0]">
            <Wrench className="h-3.5 w-3.5" />
            {ui.crossnowPage.demoMcpTag}
          </span>
        </div>
      </div>

      {/* 6 Dimensions Result View */}
      {viewMode === "checklist" ? (
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {content.visitPrepScenario.dimensions.map((dim, idx) => (
            <div
              key={dim.key}
              className="rounded-2xl border border-[#e3ecf5] bg-[#f8fbfe] p-5 transition-colors hover:border-[#19c8b8] hover:bg-white"
            >
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-[#eaf4f3] px-3 py-0.5 text-[12px] font-bold text-[#0a6f66]">
                  {ui.crossnowPage.demoDimPrefix}
                  {idx + 1} · {dim.label}
                </span>
              </div>
              <p className="mt-3 text-[14.5px] leading-[1.75] text-[#102a43]">
                {getFieldValue(dim.key, dim.content)}
              </p>
            </div>
          ))}
        </div>
      ) : (
        <div className="mt-6 space-y-4">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {content.visitPrepScenario.dimensions.map((dim) => (
              <div key={dim.key}>
                <label className="mb-1.5 block text-[13px] font-bold text-[#102a43]">
                  {dim.label}
                  {ui.crossnowPage.demoEditSuffix}
                </label>
                <textarea
                  rows={2}
                  value={getFieldValue(dim.key, dim.content)}
                  onChange={(e) => handleFieldChange(dim.key, e.target.value)}
                  className="w-full resize-none rounded-xl border border-[#d5e4f2] bg-[#f8fbfe] px-3.5 py-2.5 text-[13.5px] leading-relaxed text-[#102a43] outline-none focus:border-[#0fa396] focus:bg-white"
                />
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <div className="text-[13px] text-[#4a6280]">
              {savedNotice ? (
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#0a6f66]">
                  <CheckCircle2 className="h-4 w-4" />
                  {ui.crossnowPage.demoSavedMsg}
                </span>
              ) : (
                ui.crossnowPage.demoSaveHint
              )}
            </div>
            <button
              type="button"
              onClick={handleSaveFields}
              className="inline-flex h-10 items-center gap-2 rounded-full bg-[#0a6f66] px-6 text-[13.5px] font-semibold text-white hover:bg-[#095454] cursor-pointer"
            >
              <CheckCircle2 className="h-4 w-4" />
              <span>{ui.crossnowPage.demoSaveBtn}</span>
            </button>
          </div>
        </div>
      )}

      {/* Multi-Device Closing Loop Footer */}
      <div className="mt-6 grid grid-cols-1 gap-3 border-t border-[#edf3fa] pt-5 md:grid-cols-3">
        <div className="flex items-center gap-3 rounded-xl bg-[#f3f8fd] px-4 py-3">
          <Laptop className="h-5 w-5 shrink-0 text-[#0a6f66]" />
          <p className="text-[13px] text-[#33475e]">
            <span className="font-bold text-[#102a43]">
              {ui.crossnowPage.demoClose1Title}
            </span>
            {ui.crossnowPage.demoClose1Text}
          </p>
        </div>
        <div className="flex items-center gap-3 rounded-xl bg-[#f3f8fd] px-4 py-3">
          <Tablet className="h-5 w-5 shrink-0 text-[#2f7fe0]" />
          <p className="text-[13px] text-[#33475e]">
            <span className="font-bold text-[#102a43]">
              {ui.crossnowPage.demoClose2Title}
            </span>
            {ui.crossnowPage.demoClose2Text}
          </p>
        </div>
        <div className="flex items-center gap-3 rounded-xl bg-[#f3f8fd] px-4 py-3">
          <Smartphone className="h-5 w-5 shrink-0 text-[#0fa396]" />
          <p className="text-[13px] text-[#33475e]">
            <span className="font-bold text-[#102a43]">
              {ui.crossnowPage.demoClose3Title}
            </span>
            {ui.crossnowPage.demoClose3Text}
          </p>
        </div>
      </div>
    </div>
  );
}
