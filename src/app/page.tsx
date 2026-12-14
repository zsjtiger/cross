import React from "react";
import type { Metadata } from "next";
import { HeroSlider } from "@/components/home/HeroSlider";
import { AnnouncementBar } from "@/components/home/AnnouncementBar";
import { AiPlatformSection } from "@/components/home/AiPlatformSection";
import { WhyCrossNowSection } from "@/components/home/WhyCrossNowSection";
import { SolutionsSection } from "@/components/home/SolutionsSection";
import { CaseStudiesSection } from "@/components/home/CaseStudiesSection";
import { ResourcesSection } from "@/components/home/ResourcesSection";
import { NewsSection } from "@/components/home/NewsSection";
import { ClientsSection } from "@/components/home/ClientsSection";
import { PreFooterCta } from "@/components/home/PreFooterCta";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildHomeJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  path: "/",
  title: "踏雪科技 CrossNow — 医药行业 AI CRM 与智能体套件",
  description:
    "AI赋能有临床价值的好药，让优秀的药企更卓越。踏雪科技打造面向生命科学与医药商业化团队的 AI CRM（卓盈 Zoyine）、SmartBuilder + Agentic AI 智能业务平台与 JanusAI 受控智能问数。",
  keywords: [
    "踏雪科技",
    "CrossNow",
    "卓盈 Zoyine CRM",
    "医药 CRM",
    "Agentic AI",
    "SmartBuilder",
    "受控智能问数",
    "生命科学数字化",
  ],
});

export default function HomePage() {
  return (
    <div className="space-y-8 md:space-y-12 pb-6">
      <JsonLd data={buildHomeJsonLd()} />
      <HeroSlider />
      <AnnouncementBar />
      <AiPlatformSection />
      <WhyCrossNowSection />
      <SolutionsSection />
      <CaseStudiesSection />
      <ResourcesSection />
      <NewsSection />
      <ClientsSection />
      <PreFooterCta />
    </div>
  );
}
