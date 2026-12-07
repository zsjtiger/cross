"use client";

import React from "react";
import { MapPin, Phone, Mail, Calendar, ShieldCheck } from "lucide-react";
import { HeroArtwork } from "@/components/visuals/CrossNowVisuals";
import { PreFooterCta } from "@/components/home/PreFooterCta";
import { useSiteContent } from "@/data/i18n";

export function AboutPageView() {
  const { content, ui, isEn } = useSiteContent();

  return (
    <div className="space-y-10 pb-8 pt-4 md:space-y-14">
      <section className="mx-auto max-w-[1380px] px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-[24px] px-6 py-14 text-white md:rounded-[32px] md:px-12 md:py-20 shadow-[0_24px_60px_rgba(9,60,72,0.18)]">
          <HeroArtwork variant="agent-era" />
          <div className="relative z-10 mx-auto max-w-[1200px]">
            <p className="text-[12.5px] font-semibold tracking-[0.14em] text-[#98f2e8] uppercase">
              {ui.aboutPage.eyebrow}
            </p>
            <h1 className="mt-3 max-w-[800px] text-[30px] font-extrabold leading-[1.3] tracking-[-0.025em] text-white sm:text-[44px]">
              {content.brandInfo.missionTitle}
            </h1>
            <p className="mt-3 text-[18px] font-semibold text-[#b8f7f0]">
              {content.brandInfo.missionSub}
            </p>
            <p className="mt-4 max-w-[680px] text-[15.5px] leading-[1.8] text-white/88">
              {isEn
                ? `CrossNow (Beijing CrossNow Technology Co., Ltd.), founded in ${content.brandInfo.founded}, ${ui.aboutPage.introSuffix}`
                : `踏雪科技（英文名：CrossNow）成立于 ${content.brandInfo.founded}，${ui.aboutPage.introSuffix}`}
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1380px] px-4 sm:px-6">
        <div className="rounded-[24px] border border-[#e3ecf5] bg-white px-6 py-14 md:rounded-[32px] md:px-10 md:py-16">
          <div className="mx-auto max-w-[1200px]">
            <p className="text-[13px] font-semibold tracking-[0.12em] text-[#0fa396] uppercase">
              {ui.aboutPage.timelineEyebrow}
            </p>
            <h2 className="mt-2 text-[28px] font-bold text-[#102a43] sm:text-[34px]">
              {ui.aboutPage.timelineTitle}
            </h2>

            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
              {ui.aboutPage.milestones.map((m) => (
                <div
                  key={m.date}
                  className="rounded-2xl border border-[#e3ecf5] bg-[#f8fbfe] p-6"
                >
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-[#eaf4f3] px-3 py-1 text-[12px] font-semibold text-[#0a6f66]">
                    <Calendar className="h-3.5 w-3.5" />
                    <span>{m.date}</span>
                  </div>
                  <h3 className="mt-4 text-[18px] font-bold leading-snug text-[#102a43]">
                    {m.title}
                  </h3>
                  <p className="mt-2.5 text-[13.5px] leading-[1.75] text-[#4a6280]">
                    {m.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="practice" className="mx-auto max-w-[1380px] px-4 sm:px-6">
        <div className="rounded-[24px] border border-[#e3ecf5] bg-[#eef4fa] px-6 py-14 md:rounded-[32px] md:px-10 md:py-16">
          <div className="mx-auto max-w-[1200px]">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
              {content.valuePillars.map((val) => (
                <div key={val.id} className="border-t-2 border-[#0fa396] pt-5">
                  <h3 className="text-[18px] font-bold text-[#102a43]">
                    {val.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-[1.75] text-[#4a6280]">
                    {val.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-12 rounded-[24px] bg-[#095454] p-7 text-white md:p-10">
              <p className="text-[12px] font-semibold tracking-[0.14em] text-[#19c8b8] uppercase">
                {ui.aboutPage.practiceEyebrow}
              </p>
              <h3 className="mt-1.5 text-[24px] font-bold text-white">
                {ui.aboutPage.practiceTitle}
              </h3>
              <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
                {content.practicePillars.map((p) => (
                  <div
                    key={p.title}
                    className="border-l-2 border-[#19c8b8] pl-4"
                  >
                    <h4 className="text-[16.5px] font-bold text-white">
                      {p.title}
                    </h4>
                    <p className="mt-2 text-[14px] leading-relaxed text-[#cde8e5]">
                      {p.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1380px] px-4 sm:px-6">
        <div className="rounded-[24px] border border-[#e3ecf5] bg-white px-6 py-12 md:rounded-[32px] md:px-10">
          <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-8 md:grid-cols-3">
            <div className="flex items-start gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#eaf4f3] text-[#0a6f66]">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <p className="text-[13px] font-semibold text-[#526e90]">
                  {ui.aboutPage.hqAddress}
                </p>
                <p className="mt-1 text-[15px] font-bold text-[#102a43]">
                  {content.brandInfo.address}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#eaf4f3] text-[#0a6f66]">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <p className="text-[13px] font-semibold text-[#526e90]">
                  {ui.aboutPage.hqPhone}
                </p>
                <p className="mt-1 text-[15px] font-bold text-[#102a43]">
                  {content.brandInfo.phone}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#eaf4f3] text-[#0a6f66]">
                <Mail className="h-5 w-5" />
              </div>
              <div>
                <p className="text-[13px] font-semibold text-[#526e90]">
                  {ui.aboutPage.hqEmail}
                </p>
                <p className="mt-1 text-[15px] font-bold text-[#102a43]">
                  {content.brandInfo.email}
                </p>
              </div>
            </div>
          </div>
          <div className="mx-auto mt-6 flex max-w-[1200px] items-center gap-2 border-t border-[#edf3fa] pt-5 text-[12.5px] text-[#526e90]">
            <ShieldCheck className="h-4 w-4 text-[#0fa396]" />
            <span>
              {ui.aboutPage.entityLabel}
              {content.brandInfo.legalEntity} · {ui.aboutPage.icpLabel}{" "}
              {content.brandInfo.icpPrimary} / {content.brandInfo.icpSecondary}
            </span>
          </div>
        </div>
      </section>

      <PreFooterCta />
    </div>
  );
}
