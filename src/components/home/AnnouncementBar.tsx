"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useSiteContent } from "@/data/i18n";

export function AnnouncementBar() {
  const { ui } = useSiteContent();

  return (
    <section
      className="mx-auto max-w-[1380px] px-4 sm:px-6"
      aria-label="Latest Platform Announcement"
    >
      <Link
        href="/crossnow"
        className="group relative flex min-h-[54px] items-center justify-between gap-4 rounded-full border border-[#e3ecf5] bg-[#eef4fa] px-5 py-2.5 transition-all hover:border-[#19c8b8] hover:bg-white hover:shadow-[0_8px_24px_rgba(23,60,110,0.08)] sm:justify-center sm:px-14"
      >
        <p className="text-[13.5px] font-semibold text-[#102a43] sm:text-[15px] text-left sm:text-center">
          {ui.announcement.text}
        </p>
        <span
          aria-hidden="true"
          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0fa396] text-white transition-transform duration-200 group-hover:scale-105 group-hover:bg-[#0a6f66] sm:absolute sm:right-3"
        >
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </Link>
    </section>
  );
}
