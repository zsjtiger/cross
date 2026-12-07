"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useSiteModals } from "@/components/layout/SiteModalContext";
import { useSiteContent } from "@/data/i18n";

export function NewsSection() {
  const { openArticleModal } = useSiteModals();
  const { content, ui } = useSiteContent();

  return (
    <section
      className="mx-auto max-w-[1380px] px-4 sm:px-6"
      aria-labelledby="news-heading"
    >
      <div className="rounded-[24px] border border-[#e3ecf5] bg-[#eef4fa] px-6 py-14 md:rounded-[32px] md:px-10 md:py-20">
        <div className="mx-auto max-w-[1200px]">
          {/* Header Row */}
          <div className="flex flex-col items-start justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="text-[13px] font-semibold tracking-[0.12em] text-[#0fa396] uppercase">
                {ui.newsSection.eyebrow}
              </p>
              <h2
                id="news-heading"
                className="mt-2 text-[28px] font-bold tracking-[-0.02em] text-[#102a43] sm:text-[38px]"
              >
                {ui.newsSection.heading}
              </h2>
            </div>

            <Link
              href="/resources#news"
              className="inline-flex h-12 shrink-0 items-center gap-2 rounded-full border border-[#d4e2f0] bg-white px-7 text-[14px] font-semibold text-[#102a43] transition-all hover:border-[#0fa396] hover:text-[#0a6f66]"
            >
              <span>{ui.newsSection.cta}</span>
              <ArrowUpRight className="h-4 w-4 text-[#0fa396]" />
            </Link>
          </div>

          {/* 3-Column News Cards */}
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {content.newsList.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-[20px] border border-[#e3ecf5] bg-white p-7 shadow-[0_10px_28px_rgba(23,60,110,0.05)] transition-all duration-200 hover:-translate-y-1 hover:border-[#19c8b8] hover:shadow-[0_16px_38px_rgba(15,35,65,0.09)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 rounded-full bg-[#eef4fa] px-3.5 py-1 text-[12px] font-semibold text-[#33475e]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#0fa396]" />
                      {item.date}
                    </span>
                    <span className="text-[12px] font-semibold text-[#0a6f66]">
                      {item.category}
                    </span>
                  </div>

                  <h3 className="mt-5 text-[19px] font-bold leading-snug text-[#102a43]">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-[14px] leading-[1.75] text-[#4a6280]">
                    {item.summary}
                  </p>
                </div>

                <div className="mt-6 pt-3">
                  <button
                    type="button"
                    onClick={() => openArticleModal(item)}
                    className="inline-flex items-center gap-1 text-[14px] font-semibold text-[#0a6f66] underline underline-offset-4 hover:text-[#095454] cursor-pointer"
                  >
                    <span>{ui.newsSection.readMore}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
