"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useSiteModals } from "@/components/layout/SiteModalContext";
import { useSiteContent } from "@/data/i18n";

export function PreFooterCta() {
  const { openConsultModal } = useSiteModals();
  const { ui } = useSiteContent();

  return (
    <section
      className="mx-auto max-w-[1380px] px-4 sm:px-6"
      aria-label={ui.preFooter.primaryBtn}
    >
      <div
        className="relative overflow-hidden rounded-[24px] px-6 py-14 text-center text-white md:rounded-[32px] md:py-16 shadow-[0_22px_54px_rgba(9,60,72,0.22)]"
        style={{
          background:
            "linear-gradient(115deg, #095454 0%, #0a6f66 48%, #2f7fe0 100%)",
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 -top-12 h-64 w-64 rounded-full opacity-35 blur-3xl"
          style={{
            background: "radial-gradient(circle, #19c8b8 0%, transparent 70%)",
          }}
        />

        <div className="relative z-10 mx-auto max-w-[760px]">
          <p className="text-[13px] font-semibold tracking-[0.14em] text-[#9ff3ea] uppercase">
            {ui.preFooter.eyebrow}
          </p>
          <h2 className="mt-3 text-[28px] font-bold leading-snug tracking-[-0.02em] text-white sm:text-[38px]">
            {ui.preFooter.heading}
          </h2>
          <p className="mx-auto mt-3 max-w-[600px] text-[15px] leading-[1.75] text-white/88">
            {ui.preFooter.desc}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <button
              type="button"
              onClick={() => openConsultModal()}
              className="inline-flex h-12 items-center gap-2 rounded-full bg-[#0a2335] px-8 text-[14.5px] font-semibold text-white shadow-[0_12px_28px_rgba(10,35,53,0.34)] transition-all hover:-translate-y-0.5 hover:bg-[#102a43] cursor-pointer"
            >
              <span>{ui.preFooter.primaryBtn}</span>
              <ArrowUpRight className="h-4 w-4 text-[#19c8b8]" />
            </button>

            <Link
              href="/contact"
              className="inline-flex h-12 items-center gap-2 rounded-full border border-white/35 bg-white/10 px-8 text-[14.5px] font-semibold text-white backdrop-blur-sm transition-all hover:border-white hover:bg-white/20"
            >
              <span>{ui.preFooter.secondaryBtn}</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
