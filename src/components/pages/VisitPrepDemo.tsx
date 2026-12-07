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
import { VISIT_PREP_SCENARIO } from "@/data/site-content";
import { cn } from "@/lib/utils";

export function VisitPrepDemo() {
  const [viewMode, setViewMode] = useState<"checklist" | "editable">("checklist");
  const [isGenerating, setIsGenerating] = useState(false);
  const [stepLabel, setStepLabel] = useState("已通过业务本体 + MCP 生成最新准备建议");
  const [savedNotice, setSavedNotice] = useState(false);

  const [fields, setFields] = useState<Record<string, string>>(() =>
    Object.fromEntries(VISIT_PREP_SCENARIO.dimensions.map((d) => [d.key, d.content]))
  );

  const handleTriggerGenerate = () => {
    setSavedNotice(false);
    setIsGenerating(true);
    setStepLabel("1/2 正在通过业务本体调用读取历史会议纪要与拜访记录...");

    setTimeout(() => {
      setStepLabel("2/2 正在通过 MCP 调用检索企业知识库产品资料与排期...");
    }, 450);

    setTimeout(() => {
      setIsGenerating(false);
      setStepLabel("已综合历史记录与知识库生成 6 维结构化准备清单");
    }, 950);
  };

  const handleFieldChange = (key: string, value: string) => {
    setSavedNotice(false);
    setFields((prev) => ({ ...prev, [key]: value }));
  };

  const handleSaveFields = () => {
    setSavedNotice(true);
  };

  return (
    <div className="rounded-[24px] border border-[#e3ecf5] bg-white p-6 shadow-[0_14px_38px_rgba(23,60,110,0.06)] md:p-8">
      {/* Simulated Record Top Bar */}
      <div className="flex flex-col justify-between gap-4 border-b border-[#edf3fa] pb-5 lg:flex-row lg:items-center">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[#eaf4f3] px-3 py-1 text-[12px] font-semibold text-[#0a6f66]">
              拜访计划表单 · RecordType: 项目跟进
            </span>
            <span className="text-[12.5px] text-[#526e90]">
              关联客户：示例药企客户（已关联上次会议 &amp; 最近拜访）
            </span>
          </div>
          <h3 className="mt-2.5 text-[21px] font-bold text-[#102a43]">
            「生成拜访准备」业务按钮与智能体交互示例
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
            <span>{isGenerating ? "智能体执行中..." : "生成拜访准备"}</span>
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
              <span>结构化清单视图</span>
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
              <span>回填字段核对编辑</span>
            </button>
          </div>
        </div>
      </div>

      {/* Execution Status Strip */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#dce9f5] bg-[#f3f8fd] px-4 py-3 text-[13px]">
        <div className="flex items-center gap-2.5 text-[#102a43] font-medium">
          <span className="h-2 w-2 rounded-full bg-[#0fa396]" />
          <span>{stepLabel}</span>
        </div>
        <div className="flex flex-wrap items-center gap-3 text-[12px] font-semibold text-[#4a6280]">
          <span className="inline-flex items-center gap-1 text-[#0a6f66]">
            <Database className="h-3.5 w-3.5" />
            业务本体调用：会议纪要 + 历史拜访
          </span>
          <span className="inline-flex items-center gap-1 text-[#2f7fe0]">
            <Wrench className="h-3.5 w-3.5" />
            MCP 调用：企业知识库资料
          </span>
        </div>
      </div>

      {/* 6 Dimensions Result View */}
      {viewMode === "checklist" ? (
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {VISIT_PREP_SCENARIO.dimensions.map((dim, idx) => (
            <div
              key={dim.key}
              className="rounded-2xl border border-[#e3ecf5] bg-[#f8fbfe] p-5 transition-colors hover:border-[#19c8b8] hover:bg-white"
            >
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-[#eaf4f3] px-3 py-0.5 text-[12px] font-bold text-[#0a6f66]">
                  维度 0{idx + 1} · {dim.label}
                </span>
              </div>
              <p className="mt-3 text-[14.5px] leading-[1.75] text-[#102a43]">
                {fields[dim.key]}
              </p>
            </div>
          ))}
        </div>
      ) : (
        <div className="mt-6 space-y-4">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {VISIT_PREP_SCENARIO.dimensions.map((dim) => (
              <div key={dim.key}>
                <label className="mb-1.5 block text-[13px] font-bold text-[#102a43]">
                  {dim.label}（可核对与补充编辑）
                </label>
                <textarea
                  rows={2}
                  value={fields[dim.key]}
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
                  已核对并保存至当前拜访计划，平板与手机端实时同步
                </span>
              ) : (
                "修改任意维度后点击保存，即可同步至拜访记录字段"
              )}
            </div>
            <button
              type="button"
              onClick={handleSaveFields}
              className="inline-flex h-10 items-center gap-2 rounded-full bg-[#0a6f66] px-6 text-[13.5px] font-semibold text-white hover:bg-[#095454] cursor-pointer"
            >
              <CheckCircle2 className="h-4 w-4" />
              <span>核对并保存至拜访记录</span>
            </button>
          </div>
        </div>
      )}

      {/* Multi-Device Closing Loop Footer */}
      <div className="mt-6 grid grid-cols-1 gap-3 border-t border-[#edf3fa] pt-5 md:grid-cols-3">
        <div className="flex items-center gap-3 rounded-xl bg-[#f3f8fd] px-4 py-3">
          <Laptop className="h-5 w-5 shrink-0 text-[#0a6f66]" />
          <p className="text-[13px] text-[#33475e]">
            <span className="font-bold text-[#102a43]">PC 端核对：</span>
            逐项核对推荐依据并补充内部协调事项
          </p>
        </div>
        <div className="flex items-center gap-3 rounded-xl bg-[#f3f8fd] px-4 py-3">
          <Tablet className="h-5 w-5 shrink-0 text-[#2f7fe0]" />
          <p className="text-[13px] text-[#33475e]">
            <span className="font-bold text-[#102a43]">平板/手机查阅：</span>
            前往客户现场随时打开核对议题与资料
          </p>
        </div>
        <div className="flex items-center gap-3 rounded-xl bg-[#f3f8fd] px-4 py-3">
          <Smartphone className="h-5 w-5 shrink-0 text-[#0fa396]" />
          <p className="text-[13px] text-[#33475e]">
            <span className="font-bold text-[#102a43]">闭环沉淀：</span>
            拜访结束后记录结论与待办，反哺下次准备
          </p>
        </div>
      </div>
    </div>
  );
}
