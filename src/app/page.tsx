import React from "react";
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

export default function HomePage() {
  return (
    <div className="space-y-8 md:space-y-12 pb-6">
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