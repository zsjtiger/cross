import type { Metadata } from "next";
import React from "react";
import { HeroArtwork } from "@/components/visuals/CrossNowVisuals";
import { ResourcesExplorer } from "@/components/pages/ResourcesExplorer";
import { PreFooterCta } from "@/components/home/PreFooterCta";

export const metadata: Metadata = {
  title: "资源中心与产品动态 — 踏雪科技 CrossNow",
  description:
    "获取 CrossNow 医药商业化白皮书、卓盈 Zoyine CRM 产品手册、MCP 开放架构白皮书以及踏雪科技最新产品迭代动态。",
};

export default function ResourcesPage() {
  return (
    <div className="space-y-10 pb-8 pt-4 md:space-y-14">
      <section className="mx-auto max-w-[1380px] px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-[24px] px-6 py-14 text-white md:rounded-[32px] md:px-12 md:py-20 shadow-[0_24px_60px_rgba(9,60,72,0.18)]">
          <HeroArtwork variant="zhuoying-crm" />
          <div className="relative z-10 mx-auto max-w-[1200px]">
            <p className="text-[12.5px] font-semibold tracking-[0.14em] text-[#98f2e8] uppercase">
              RESOURCES & INSIGHTS
            </p>
            <h1 className="mt-3 max-w-[760px] text-[30px] font-extrabold leading-[1.3] tracking-[-0.025em] text-white sm:text-[44px]">
              新资汇聚，洞见直达：医药商业化智能化研究与产品动态
            </h1>
            <p className="mt-4 max-w-[640px] text-[15.5px] leading-[1.8] text-white/88">
              汇集踏雪科技面向高临床价值管线的市场准入实战指南、AI CRM 产品手册及持续月度迭代发布记录。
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
