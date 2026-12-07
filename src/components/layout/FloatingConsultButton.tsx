"use client";

import React from "react";
import { MessageSquareText } from "lucide-react";
import { useSiteModals } from "./SiteModalContext";
import { useSiteContent } from "@/data/i18n";

export function FloatingConsultButton() {
  const { openConsultModal } = useSiteModals();
  const { ui } = useSiteContent();

  return (
    <button
      type="button"
      onClick={() => openConsultModal()}
      aria-label={ui.floatingConsult}
      className="fixed bottom-6 right-6 z-40 group flex items-center gap-2.5 rounded-full bg-[#095454] p-2 pr-4 text-white shadow-[0_12px_32px_rgba(9,84,84,0.34)] ring-2 ring-[#19c8b8]/70 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0a6f66] hover:ring-[#19c8b8] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#19c8b8]/50 cursor-pointer"
    >
      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0fa396] text-white transition-transform duration-200 group-hover:scale-105">
        <MessageSquareText className="h-5 w-5" />
      </span>
      <span className="text-[13px] font-semibold tracking-wide">
        {ui.floatingConsult}
      </span>
    </button>
  );
}
