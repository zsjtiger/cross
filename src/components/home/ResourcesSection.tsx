"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { ResourcePrismVisual } from "@/components/visuals/CrossNowVisuals";
import { useSiteModals } from "@/components/layout/SiteModalContext";
import { useSiteContent } from "@/data/i18n";
import { cn } from "@/lib/utils";

export function ResourcesSection() {
  const [startIdx, setStartIdx] = useState(0);
  const { openArticleModal } = useSiteModals();
  const { content, ui } = useSiteContent();

  const cards = content.resourceCards;
  const visibleCards = [
    cards[startIdx % cards.length],
    cards[(startIdx + 1) % cards.length],
    cards[(startIdx + 2) % cards.length],
  ];

  const handlePrev = () => {
    setStartIdx((prev) => (prev - 1 + cards.length) % cards.length);
  };

  const handleNext = () => {
    setStartIdx((prev) => (prev + 1) % cards.length);
  };

  return (
    <section
      className="mx-auto max-w-[1380px] px-4 sm:px-6"
      aria-labelledby="resources-heading"
    >
      <div className="rounded-[24px] border border-[#e3ecf5] bg-white px-6 py-14 shadow-[0_12px_36px_rgba(23,60,110,0.05)] md:rounded-[32px] md:px-10 md:py-20">
        <div className="mx-auto max-w-[1200px]">
          {/* Header Row */}
          <div className="flex flex-col items-start justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="text-[13px] font-semibold tracking-[0.12em] text-[#0fa396] uppercase">
                {ui.resourcesSection.eyebrow}
              </p>
              <h2
                id="resources-heading"
                className="mt-2 text-[28px] font-bold tracking-[-0.02em] text-[#102a43] sm:text-[38px]"
              >
                {ui.resourcesSection.heading}
              </h2>
            </div>

            <Link
              href="/resources"
              className="inline-flex h-12 shrink-0 items-center gap-2 rounded-full border border-[#d4e2f0] bg-white px-7 text-[14px] font-semibold text-[#102a43] transition-all hover:border-[#0fa396] hover:text-[#0a6f66]"
            >
              <span>{ui.resourcesSection.cta}</span>
              <ArrowUpRight className="h-4 w-4 text-[#0fa396]" />
            </Link>
          </div>

          {/* Asymmetric Split Bento & Carousel */}
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Left Featured Tall Card */}
            <div
              className="flex flex-col justify-between overflow-hidden rounded-[22px] p-7 text-white lg:col-span-4 shadow-[0_18px_40px_rgba(9,84,84,0.2)]"
              style={{
                background:
                  "linear-gradient(155deg, #095454 0%, #0a6f66 48%, #2f7fe0 100%)",
              }}
            >
              <div>
                <span className="inline-block rounded-full bg-white px-3.5 py-1 text-[12px] font-bold text-[#095454]">
                  {content.featuredResource.category}
                </span>
                <h3 className="mt-4 text-[21px] font-bold leading-snug text-white">
                  {content.featuredResource.title}
                </h3>
                <p className="mt-2 text-[13px] font-medium text-[#bdf5ef]">
                  {content.featuredResource.date}
                </p>

                <button
                  type="button"
                  onClick={() => openArticleModal(content.featuredResource)}
                  className="mt-5 inline-flex h-10 items-center gap-1.5 rounded-full bg-white px-5 text-[13.5px] font-semibold text-[#095454] shadow-sm transition-transform hover:translate-x-0.5 cursor-pointer"
                >
                  <span>{ui.resourcesSection.featuredBtn}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-6">
                <ResourcePrismVisual />
              </div>
            </div>

            {/* Right 3-Card Carousel */}
            <div className="flex flex-col justify-between lg:col-span-8">
              <div className="grid flex-1 grid-cols-1 gap-4 md:grid-cols-3">
                {visibleCards.map((res) => (
                  <div
                    key={res.id}
                    className="group flex flex-col justify-between rounded-[20px] border border-[#e3ecf5] bg-[#eef4fa] p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#19c8b8] hover:bg-white hover:shadow-[0_14px_32px_rgba(23,60,110,0.08)]"
                  >
                    <div>
                      <span
                        className={cn(
                          "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[12px] font-semibold",
                          res.isWarmTag
                            ? "bg-[#d98040]/12 text-[#b96528]"
                            : "bg-[#eaf4f3] text-[#0a6f66]"
                        )}
                      >
                        <span
                          className={cn(
                            "h-1.5 w-1.5 rounded-full",
                            res.isWarmTag ? "bg-[#d98040]" : "bg-[#0fa396]"
                          )}
                        />
                        {res.category}
                      </span>

                      <h3 className="mt-4 text-[17.5px] font-bold leading-snug text-[#102a43]">
                        {res.title}
                      </h3>

                      <p className="mt-2.5 text-[13.5px] leading-[1.7] text-[#4a6280]">
                        {res.summary}
                      </p>
                    </div>

                    <div className="mt-6 border-t border-[#dde8f3] pt-4 flex items-center justify-between">
                      <span className="text-[12.5px] font-semibold text-[#0a6f66]">
                        {ui.resourcesSection.cardFooter}
                      </span>
                      <button
                        type="button"
                        onClick={() => openArticleModal(res)}
                        aria-label={res.title}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#d4e2f0] bg-white text-[#0a6f66] transition-all group-hover:border-[#0a6f66] group-hover:bg-[#0a6f66] group-hover:text-white cursor-pointer"
                      >
                        <ArrowUpRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous resources"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#d4e2f0] bg-white text-[#102a43] transition-colors hover:border-[#0fa396] hover:text-[#0a6f66] cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next resources"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#d4e2f0] bg-white text-[#102a43] transition-colors hover:border-[#0fa396] hover:text-[#0a6f66] cursor-pointer"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
