"use client";

import React, { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { useSiteModals } from "@/components/layout/SiteModalContext";
import { useSiteContent } from "@/data/i18n";
import { cn } from "@/lib/utils";

export function ResourcesExplorer() {
  const { content, ui } = useSiteContent();
  const [selectedIdx, setSelectedIdx] = useState(0);
  const { openArticleModal } = useSiteModals();

  const allResources = [content.featuredResource, ...content.resourceCards];
  const categories = [
    ui.resourcesPage.allCategory,
    content.featuredResource.category,
    ...Array.from(new Set(content.resourceCards.map((r) => r.category))),
  ];

  const activeCategory = categories[selectedIdx] ?? ui.resourcesPage.allCategory;
  const filtered =
    selectedIdx === 0
      ? allResources
      : allResources.filter((item) => item.category === activeCategory);

  return (
    <div className="space-y-12">
      {/* Filter Tabs + Resources Grid */}
      <div className="rounded-[24px] border border-[#e3ecf5] bg-white px-6 py-12 md:rounded-[32px] md:px-10 md:py-16">
        <div className="mx-auto max-w-[1200px]">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-[13px] font-semibold tracking-[0.12em] text-[#0fa396] uppercase">
                {ui.resourcesPage.libEyebrow}
              </p>
              <h2 className="mt-2 text-[28px] font-bold text-[#102a43] sm:text-[34px]">
                {ui.resourcesPage.libTitle}
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {categories.map((cat, idx) => {
                const active = idx === selectedIdx;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedIdx(idx)}
                    className={cn(
                      "rounded-full px-4 py-2 text-[13px] font-semibold transition-all cursor-pointer",
                      active
                        ? "bg-[#0a6f66] text-white"
                        : "border border-[#e3ecf5] bg-[#f8fbfe] text-[#4a6280] hover:border-[#19c8b8] hover:text-[#102a43]"
                    )}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item) => (
              <div
                key={item.id}
                className="group flex flex-col justify-between rounded-[20px] border border-[#e3ecf5] bg-[#f8fbfe] p-6 transition-all hover:-translate-y-1 hover:border-[#19c8b8] hover:bg-white hover:shadow-[0_14px_32px_rgba(23,60,110,0.08)]"
              >
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#eaf4f3] px-3 py-1 text-[12px] font-semibold text-[#0a6f66]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#0fa396]" />
                    {item.category}
                  </span>
                  <h3 className="mt-4 text-[18.5px] font-bold leading-snug text-[#102a43]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-relaxed text-[#4a6280]">
                    {item.summary}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#e3ecf5] pt-4">
                  <span className="text-[12.5px] font-semibold text-[#0a6f66]">
                    {ui.resourcesPage.readDetails}
                  </span>
                  <button
                    type="button"
                    onClick={() => openArticleModal(item)}
                    aria-label={item.title}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#d4e2f0] bg-white text-[#0a6f66] transition-all group-hover:bg-[#0a6f66] group-hover:text-white cursor-pointer"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* News & Monthly Iterations */}
      <div
        id="news"
        className="rounded-[24px] border border-[#e3ecf5] bg-[#eef4fa] px-6 py-12 md:rounded-[32px] md:px-10 md:py-16"
      >
        <div className="mx-auto max-w-[1200px]">
          <p className="text-[13px] font-semibold tracking-[0.12em] text-[#0fa396] uppercase">
            {ui.resourcesPage.newsEyebrow}
          </p>
          <h2 className="mt-2 text-[28px] font-bold text-[#102a43] sm:text-[34px]">
            {ui.resourcesPage.newsTitle}
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            {content.newsList.map((news) => (
              <article
                key={news.id}
                className="flex flex-col justify-between rounded-[20px] border border-[#e3ecf5] bg-white p-6 shadow-[0_8px_24px_rgba(23,60,110,0.05)]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 rounded-full bg-[#eef4fa] px-3 py-1 text-[12px] font-semibold text-[#33475e]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#0fa396]" />
                      {news.date}
                    </span>
                    <span className="text-[12px] font-semibold text-[#0a6f66]">
                      {news.category}
                    </span>
                  </div>
                  <h3 className="mt-4 text-[18.5px] font-bold leading-snug text-[#102a43]">
                    {news.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-relaxed text-[#4a6280]">
                    {news.summary}
                  </p>
                </div>
                <div className="mt-5 pt-2">
                  <button
                    type="button"
                    onClick={() => openArticleModal(news)}
                    className="inline-flex items-center gap-1 text-[14px] font-semibold text-[#0a6f66] underline underline-offset-4 cursor-pointer"
                  >
                    <span>{ui.resourcesPage.readFull}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
