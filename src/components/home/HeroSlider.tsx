"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { HeroArtwork } from "@/components/visuals/CrossNowVisuals";
import { useSiteModals } from "@/components/layout/SiteModalContext";
import { useSiteContent } from "@/data/i18n";
import { cn } from "@/lib/utils";

export function HeroSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const { openConsultModal } = useSiteModals();
  const { content } = useSiteContent();

  const slides = content.heroSlides;

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [paused, slides.length]);

  const activeSlide = slides[activeIndex] ?? slides[0];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % slides.length);
  };

  return (
    <section
      className="mx-auto max-w-[1380px] px-4 pt-4 sm:px-6"
      aria-label="CrossNow Hero Showcase"
    >
      <div
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className="group relative flex min-h-[450px] flex-col justify-between overflow-hidden rounded-[24px] md:min-h-[500px] md:rounded-[32px] shadow-[0_24px_60px_rgba(9,60,72,0.18)]"
      >
        <HeroArtwork variant={activeSlide.variant} />

        {/* Main Content */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1200px] flex-1 flex-col justify-center px-6 py-12 sm:px-10 md:py-16">
          <div className="max-w-[740px]">
            <p className="text-[12px] font-semibold tracking-[0.14em] text-[#98f2e8] uppercase sm:text-[13px]">
              {activeSlide.eyebrow}
            </p>

            <h1 className="mt-3 text-[28px] font-extrabold leading-[1.28] tracking-[-0.025em] text-white sm:text-[40px] lg:text-[48px]">
              {activeSlide.title}
            </h1>

            <p className="mt-3 text-[16px] font-semibold text-[#b8f7f0] sm:text-[19px]">
              {activeSlide.subtitle}
            </p>

            <p className="mt-3.5 max-w-[620px] text-[14.5px] leading-[1.75] text-white/88 sm:text-[15.5px]">
              {activeSlide.description}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              {activeSlide.primaryCtaAction === "consult" ? (
                <button
                  type="button"
                  onClick={() => openConsultModal()}
                  className="inline-flex h-12 items-center gap-2 rounded-full bg-[#0a2335] px-7 text-[14.5px] font-semibold text-white shadow-[0_10px_28px_rgba(10,35,53,0.34)] transition-all hover:-translate-y-0.5 hover:bg-[#102a43] cursor-pointer"
                >
                  <span>{activeSlide.primaryCtaLabel}</span>
                  <ArrowUpRight className="h-4 w-4 text-[#19c8b8]" />
                </button>
              ) : (
                <Link
                  href={activeSlide.primaryCtaHref ?? "/crossnow"}
                  className="inline-flex h-12 items-center gap-2 rounded-full bg-[#0a2335] px-7 text-[14.5px] font-semibold text-white shadow-[0_10px_28px_rgba(10,35,53,0.34)] transition-all hover:-translate-y-0.5 hover:bg-[#102a43]"
                >
                  <span>{activeSlide.primaryCtaLabel}</span>
                  <ArrowUpRight className="h-4 w-4 text-[#19c8b8]" />
                </Link>
              )}

              <Link
                href={activeSlide.secondaryCtaHref}
                className="inline-flex h-12 items-center gap-2 rounded-full border border-white/35 bg-white/10 px-7 text-[14.5px] font-semibold text-white backdrop-blur-sm transition-all hover:border-white hover:bg-white/20"
              >
                <span>{activeSlide.secondaryCtaLabel}</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* Left / Right Controls */}
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous slide"
          className="absolute left-3 top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#0a2335]/35 text-white opacity-0 backdrop-blur-sm transition-all hover:bg-[#0a2335]/70 group-hover:opacity-100 md:inline-flex cursor-pointer"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={handleNext}
          aria-label="Next slide"
          className="absolute right-3 top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#0a2335]/35 text-white opacity-0 backdrop-blur-sm transition-all hover:bg-[#0a2335]/70 group-hover:opacity-100 md:inline-flex cursor-pointer"
        >
          <ChevronRight className="h-5 w-5" />
        </button>

        {/* Bottom Horizontal Bar Indicators */}
        <div className="relative z-10 flex items-center justify-center gap-2.5 pb-6">
          {slides.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Slide ${idx + 1}: ${slide.eyebrow}`}
              className={cn(
                "h-1.5 rounded-full transition-all duration-300 cursor-pointer",
                idx === activeIndex
                  ? "w-10 bg-white"
                  : "w-6 bg-white/35 hover:bg-white/60"
              )}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
