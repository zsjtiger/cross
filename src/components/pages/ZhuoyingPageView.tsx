"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Bot, KeyRound, Smartphone } from "lucide-react";
import { HeroArtwork } from "@/components/visuals/CrossNowVisuals";
import { ZhuoyingRoleTabs } from "@/components/pages/ZhuoyingRoleTabs";
import { PreFooterCta } from "@/components/home/PreFooterCta";
import { useSiteContent } from "@/data/i18n";

export function ZhuoyingPageView() {
  const { content, ui } = useSiteContent();

  return (
    <div className="space-y-10 pb-8 pt-4 md:space-y-14">
      {/* Hero */}
      <section className="mx-auto max-w-[1380px] px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-[24px] px-6 py-14 text-white md:rounded-[32px] md:px-12 md:py-20 shadow-[0_24px_60px_rgba(9,60,72,0.18)]">
          <HeroArtwork variant="zhuoying-crm" />
          <div className="relative z-10 mx-auto max-w-[1200px]">
            <p className="text-[12.5px] font-semibold tracking-[0.14em] text-[#98f2e8] uppercase">
              {ui.zhuoyingPage.eyebrow}
            </p>
            <h1 className="mt-3 max-w-[780px] text-[30px] font-extrabold leading-[1.3] tracking-[-0.025em] text-white sm:text-[44px]">
              {ui.zhuoyingPage.title}
            </h1>
            <p className="mt-4 max-w-[660px] text-[15.5px] leading-[1.8] text-white/88">
              {ui.zhuoyingPage.desc}
            </p>
            <div className="mt-8 flex flex-wrap gap-3.5">
              <Link
                href="/contact"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-[#0a2335] px-7 text-[14.5px] font-semibold text-white hover:bg-[#102a43]"
              >
                <span>{ui.zhuoyingPage.ctaDemo}</span>
                <ArrowUpRight className="h-4 w-4 text-[#19c8b8]" />
              </Link>
              <Link
                href="/crossnow"
                className="inline-flex h-12 items-center gap-2 rounded-full border border-white/35 bg-white/10 px-7 text-[14.5px] font-semibold text-white backdrop-blur-sm hover:bg-white/20"
              >
                <span>{ui.zhuoyingPage.ctaCrossNow}</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6 Role Workbenches */}
      <section className="mx-auto max-w-[1380px] px-4 sm:px-6">
        <div className="rounded-[24px] border border-[#e3ecf5] bg-white px-6 py-14 md:rounded-[32px] md:px-10 md:py-16">
          <div className="mx-auto max-w-[1200px]">
            <p className="text-[13px] font-semibold tracking-[0.12em] text-[#0fa396] uppercase">
              {ui.zhuoyingPage.rolesEyebrow}
            </p>
            <h2 className="mt-2 text-[28px] font-bold text-[#102a43] sm:text-[34px]">
              {ui.zhuoyingPage.rolesTitle}
            </h2>
            <p className="mt-2 max-w-[680px] text-[15px] text-[#4a6280]">
              {ui.zhuoyingPage.rolesDesc}
            </p>

            <ZhuoyingRoleTabs />
          </div>
        </div>
      </section>

      {/* 12 Core Domains */}
      <section id="domains" className="mx-auto max-w-[1380px] px-4 sm:px-6">
        <div className="rounded-[24px] border border-[#e3ecf5] bg-[#eef4fa] px-6 py-14 md:rounded-[32px] md:px-10 md:py-16">
          <div className="mx-auto max-w-[1200px]">
            <p className="text-[13px] font-semibold tracking-[0.12em] text-[#0fa396] uppercase">
              {ui.zhuoyingPage.domainsEyebrow}
            </p>
            <h2 className="mt-2 text-[28px] font-bold text-[#102a43] sm:text-[34px]">
              {ui.zhuoyingPage.domainsTitle}
            </h2>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {content.zoyineDomains.map((domain) => (
                <div
                  key={domain.code}
                  className="rounded-2xl border border-[#e3ecf5] bg-white p-5 shadow-[0_8px_22px_rgba(23,60,110,0.04)]"
                >
                  <span className="text-[12px] font-bold tracking-wider text-[#0fa396]">
                    {ui.zhuoyingPage.domainPrefix} {domain.code}
                  </span>
                  <h3 className="mt-1.5 text-[18px] font-bold text-[#102a43]">
                    {domain.name}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-[#4a6280]">
                    {domain.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* AI Assistant XiaoXia + Multi-Portal Integrations */}
      <section id="ai-assistant" className="mx-auto max-w-[1380px] px-4 sm:px-6">
        <div id="portals" className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="rounded-[24px] bg-[#095454] p-8 text-white md:rounded-[32px] md:p-10 lg:col-span-5">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#19c8b8]/20 text-[#19c8b8]">
              <Bot className="h-6 w-6" />
            </div>
            <p className="mt-5 text-[12px] font-semibold tracking-[0.14em] text-[#19c8b8] uppercase">
              {ui.zhuoyingPage.aiEyebrow}
            </p>
            <h2 className="mt-2 text-[26px] font-bold text-white">
              {ui.zhuoyingPage.aiTitle}
            </h2>
            <p className="mt-3 text-[14.5px] leading-[1.8] text-[#cde8e5]">
              {ui.zhuoyingPage.aiDesc}
            </p>
            <ul className="mt-5 space-y-3 text-[14px] text-[#e1f5f2]">
              {ui.zhuoyingPage.aiPoints.map((pt) => (
                <li key={pt} className="border-l-2 border-[#19c8b8] pl-3.5">
                  {pt}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[24px] border border-[#e3ecf5] bg-white p-8 md:rounded-[32px] md:p-10 lg:col-span-7">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#eaf4f3] text-[#0a6f66]">
                <KeyRound className="h-5 w-5" />
              </div>
              <div>
                <p className="text-[12px] font-semibold tracking-[0.12em] text-[#0fa396] uppercase">
                  {ui.zhuoyingPage.portalsEyebrow}
                </p>
                <h2 className="text-[24px] font-bold text-[#102a43]">
                  {ui.zhuoyingPage.portalsTitle}
                </h2>
              </div>
            </div>

            <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {ui.zhuoyingPage.portals.map((portal) => (
                <div
                  key={portal.name}
                  className="rounded-2xl border border-[#edf3fa] bg-[#f8fbfe] p-5"
                >
                  <div className="flex items-center gap-2">
                    <Smartphone className="h-4 w-4 text-[#0fa396]" />
                    <h3 className="text-[16px] font-bold text-[#102a43]">
                      {portal.name}
                    </h3>
                  </div>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-[#4a6280]">
                    {portal.desc}
                  </p>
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
