"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { CaseStudyVisual } from "@/components/visuals/CrossNowVisuals";
import { useSiteModals } from "@/components/layout/SiteModalContext";
import { useSiteContent } from "@/data/i18n";

export function CaseStudiesSection() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const { openArticleModal } = useSiteModals();
  const { content, ui, lang } = useSiteContent();

  const total = content.caseStudies.length;
  const current = content.caseStudies[currentIdx] ?? content.caseStudies[0];

  const handlePrev = () => {
    setCurrentIdx((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setCurrentIdx((prev) => (prev + 1) % total);
  };

  const progressPct = ((currentIdx + 1) / total) * 100;

  return (
    <section
      className="mx-auto max-w-[1380px] px-4 sm:px-6"
      aria-labelledby="cases-heading"
    >
      <div
        className="rounded-[24px] px-6 py-14 text-white md:rounded-[32px] md:px-10 md:py-20 shadow-[0_24px_60px_rgba(9,45,60,0.2)]"
        style={{
          background:
            "linear-gradient(135deg, #0c2c3d 0%, #0a424d 55%, #095454 100%)",
        }}
      >
        <div className="mx-auto max-w-[1200px]">
          {/* Header Row */}
          <div className="flex flex-col items-start justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="text-[13px] font-semibold tracking-[0.12em] text-[#19c8b8] uppercase">
                {ui.casesSection.eyebrow}
              </p>
              <h2
                id="cases-heading"
                className="mt-2 text-[28px] font-bold tracking-[-0.02em] text-white sm:text-[38px]"
              >
                {ui.casesSection.heading}
              </h2>
            </div>

            <Link
              href="/customers"
              className="inline-flex h-12 shrink-0 items-center gap-2 rounded-full border border-white/25 bg-white/5 px-7 text-[14px] font-semibold text-white transition-all hover:border-[#19c8b8] hover:bg-[#0fa396]"
            >
              <span>{ui.casesSection.cta}</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          {/* 2-Column Split Carousel Slide */}
          <div className="mt-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Left Visual Diagram */}
            <div className="lg:col-span-6">
              <CaseStudyVisual variant={current.variant} lang={lang} />
            </div>

            {/* Right Narrative Content */}
            <div className="lg:col-span-6">
              <div className="border-l-2 border-[#19c8b8] pl-5">
                <p className="text-[13px] font-semibold text-[#19c8b8]">
                  {current.subtitle}
                </p>
                <h3 className="mt-1.5 text-[24px] font-bold leading-snug text-white sm:text-[28px]">
                  {current.company}
                </h3>
              </div>

              <p className="mt-5 text-[15px] leading-[1.85] text-[#d0e6e8]">
                {current.description}
              </p>

              <button
                type="button"
                onClick={() =>
                  openArticleModal({
                    category: ui.casesSection.modalCategory,
                    title: current.company,
                    date: current.subtitle,
                    summary: current.description,
                    highlights: current.outcomes,
                  })
                }
                className="mt-5 inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-[#19c8b8] underline underline-offset-4 hover:text-white cursor-pointer"
              >
                <span>{ui.casesSection.viewHighlights}</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>

              {/* Linked Solution Tags */}
              <div className="mt-7 border-t border-white/12 pt-5">
                <p className="text-[12px] font-semibold tracking-wider text-[#90b9be] uppercase">
                  {ui.casesSection.linkedSolutions}
                </p>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {current.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/20 bg-white/[0.06] px-4 py-1.5 text-[13px] font-medium text-[#e0f4f2]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Progress Bar & Pagination Controls */}
          <div className="mt-10">
            <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/15">
              <div
                className="h-full bg-[#19c8b8] transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>

            <div className="mt-5 flex items-center justify-center gap-5">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous scenario"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:border-[#19c8b8] hover:bg-[#19c8b8] hover:text-[#082430] cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <span className="text-[14px] font-semibold tracking-wider text-white/90 tabular-nums">
                {currentIdx + 1} / {total}
              </span>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next scenario"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:border-[#19c8b8] hover:bg-[#19c8b8] hover:text-[#082430] cursor-pointer"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
