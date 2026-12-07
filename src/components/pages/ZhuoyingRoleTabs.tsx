"use client";

import React, { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { useSiteContent } from "@/data/i18n";
import { cn } from "@/lib/utils";

export function ZhuoyingRoleTabs() {
  const { content, ui } = useSiteContent();
  const [selectedId, setSelectedId] = useState(
    content.zoyineWorkbenches[0].id
  );
  const active =
    content.zoyineWorkbenches.find((r) => r.id === selectedId) ??
    content.zoyineWorkbenches[0];

  return (
    <div className="mt-8">
      <div
        className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6"
        role="tablist"
        aria-label="Zoyine CRM Role Workbenches"
      >
        {content.zoyineWorkbenches.map((role) => {
          const isSelected = role.id === active.id;
          return (
            <button
              key={role.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedId(role.id)}
              className={cn(
                "rounded-xl border px-3.5 py-3 text-center text-[13.5px] font-bold transition-all cursor-pointer",
                isSelected
                  ? "border-[#0a6f66] bg-[#0a6f66] text-white shadow-[0_8px_20px_rgba(10,111,102,0.22)]"
                  : "border-[#e3ecf5] bg-[#f8fbfe] text-[#33475e] hover:border-[#19c8b8] hover:bg-white"
              )}
            >
              {role.role}
            </button>
          );
        })}
      </div>

      <div className="mt-6 rounded-2xl border border-[#e3ecf5] bg-[#f3f8fd] p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#dde8f3] pb-5 md:flex-row md:items-center">
          <div>
            <span className="inline-block rounded-full bg-[#eaf4f3] px-3 py-1 text-[12px] font-semibold text-[#0a6f66]">
              {ui.zhuoyingPage.roleBadge}
            </span>
            <h3 className="mt-2 text-[22px] font-bold text-[#102a43]">
              {active.role}
            </h3>
            <p className="mt-1 text-[14.5px] text-[#4a6280]">{active.tagline}</p>
          </div>
          <span className="text-[13px] font-semibold text-[#0a6f66]">
            {ui.zhuoyingPage.roleSyncText}
          </span>
        </div>

        <ul className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2">
          {active.capabilities.map((cap) => (
            <li
              key={cap}
              className="flex items-start gap-2.5 rounded-xl border border-[#e3ecf5] bg-white p-4 text-[14px] leading-relaxed text-[#33475e]"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0fa396]" />
              <span>{cap}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
