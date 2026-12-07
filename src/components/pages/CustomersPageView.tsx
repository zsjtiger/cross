"use client";

import React from "react";
import { CaseStudyVisual, HeroArtwork } from "@/components/visuals/CrossNowVisuals";
import { PreFooterCta } from "@/components/home/PreFooterCta";
import { useSiteContent } from "@/data/i18n";

export function CustomersPageView() {
  const { content, ui, lang } = useSiteContent();

  return (
    <div className="space-y-10 pb-8 pt-4 md:space-y-14">
      <section className="mx-auto max-w-[1380px] px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-[24px] px-6 py-14 text-white md:rounded-[32px] md:px-12 md:py-20 shadow-[0_24px_60px_rgba(9,60,72,0.18)]">
          <HeroArtwork variant="ai-platform" />
          <div className="relative z-10 mx-auto max-w-[1200px]">
            <p className="text-[12.5px] font-semibold tracking-[0.14em] text-[#98f2e8] uppercase">
              {ui.customersPage.eyebrow}
            </p>
            <h1 className="mt-3 max-w-[780px] text-[30px] font-extrabold leading-[1.3] tracking-[-0.025em] text-white sm:text-[44px]">
              {ui.customersPage.title}
            </h1>
            <p className="mt-4 max-w-[660px] text-[15.5px] leading-[1.8] text-white/88">
              {ui.customersPage.desc}
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1380px] px-4 sm:px-6">
        <div className="rounded-[24px] border border-[#e3ecf5] bg-white px-6 py-14 md:rounded-[32px] md:px-10 md:py-16">
          <div className="mx-auto max-w-[1200px]">
            <p className="text-[13px] font-semibold tracking-[0.12em] text-[#0fa396] uppercase">
              {ui.customersPage.partnersEyebrow}
            </p>
            <h2 className="mt-2 text-[28px] font-bold text-[#102a43] sm:text-[34px]">
              {ui.customersPage.partnersTitle}
            </h2>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {content.clients.map((client) => (
                <div
                  key={client.name}
                  className="flex flex-col justify-between rounded-2xl border border-[#e3ecf5] bg-[#f8fbfe] p-5 transition-all hover:border-[#19c8b8] hover:bg-white hover:shadow-[0_10px_26px_rgba(23,60,110,0.06)]"
                >
                  <div>
                    <span className="inline-block rounded-full bg-[#eaf4f3] px-2.5 py-0.5 text-[11px] font-semibold text-[#0a6f66]">
                      {client.category}
                    </span>
                    <h3 className="mt-3 text-[18px] font-bold text-[#102a43]">
                      {client.name}
                    </h3>
                    <p className="mt-0.5 text-[12.5px] font-medium text-[#526e90]">
                      {client.enName}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="cases" className="mx-auto max-w-[1380px] px-4 sm:px-6">
        <div
          className="rounded-[24px] px-6 py-14 text-white md:rounded-[32px] md:px-10 md:py-16"
          style={{
            background:
              "linear-gradient(135deg, #0c2c3d 0%, #0a424d 55%, #095454 100%)",
          }}
        >
          <div className="mx-auto max-w-[1200px] space-y-10">
            <div>
              <p className="text-[13px] font-semibold tracking-[0.12em] text-[#19c8b8] uppercase">
                {ui.customersPage.casesEyebrow}
              </p>
              <h2 className="mt-2 text-[28px] font-bold text-white sm:text-[34px]">
                {ui.customersPage.casesTitle}
              </h2>
            </div>

            <div className="space-y-8">
              {content.caseStudies.map((cs, idx) => (
                <div
                  key={cs.id}
                  className="grid grid-cols-1 items-center gap-8 rounded-2xl border border-white/15 bg-white/[0.04] p-6 lg:grid-cols-12 lg:p-8"
                >
                  <div className="lg:col-span-5">
                    <CaseStudyVisual variant={cs.variant} lang={lang} />
                  </div>
                  <div className="lg:col-span-7 space-y-4">
                    <span className="inline-block rounded-full bg-[#19c8b8]/20 px-3 py-1 text-[12px] font-semibold text-[#19c8b8]">
                      {ui.customersPage.casePrefix}
                      {idx + 1} · {cs.subtitle}
                    </span>
                    <h3 className="text-[23px] font-bold text-white">
                      {cs.company}
                    </h3>
                    <p className="text-[15px] leading-[1.8] text-[#d0e6e8]">
                      {cs.description}
                    </p>
                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 pt-2">
                      {cs.outcomes.map((out) => (
                        <div
                          key={out}
                          className="rounded-xl border border-white/12 bg-white/[0.06] px-3.5 py-2.5 text-[13px] font-medium text-[#e0f4f2]"
                        >
                          {out}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <PreFooterCta />
    </div>
  );
}
