"use client";

import React from "react";
import { HeroArtwork } from "@/components/visuals/CrossNowVisuals";
import { ResourcesExplorer } from "@/components/pages/ResourcesExplorer";
import { PreFooterCta } from "@/components/home/PreFooterCta";
import { useSiteContent } from "@/data/i18n";

export function ResourcesPageView() {
  const { ui } = useSiteContent();

  return (
    <div className="space-y-10 pb-8 pt-4 md:space-y-14">
      <section className="mx-auto max-w-[1380px] px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-[24px] px-6 py-14 text-white md:rounded-[32px] md:px-12 md:py-20 shadow-[0_24px_60px_rgba(9,60,72,0.18)]">
          <HeroArtwork variant="zhuoying-crm" />
          <div className="relative z-10 mx-auto max-w-[1200px]">
            <p className="text-[12.5px] font-semibold tracking-[0.14em] text-[#98f2e8] uppercase">
              {ui.resourcesPage.eyebrow}
            </p>
            <h1 className="mt-3 max-w-[760px] text-[30px] font-extrabold leading-[1.3] tracking-[-0.025em] text-white sm:text-[44px]">
              {ui.resourcesPage.title}
            </h1>
            <p className="mt-4 max-w-[640px] text-[15.5px] leading-[1.8] text-white/88">
              {ui.resourcesPage.desc}
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1380px] px-4 sm:px-6">
        <ResourcesExplorer />
      </section>

      <PreFooterCta />
    </div>
  );
}
