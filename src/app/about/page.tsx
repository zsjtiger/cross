import type { Metadata } from "next";
import { AboutPageView } from "@/components/pages/AboutPageView";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildAboutJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  path: "/about",
  title: "关于踏雪科技 CrossNow — 专注于生命科学商业化智能化",
  description:
    "北京踏雪科技有限公司（CrossNow）成立于2022年3月，由行业资深从业者创办，秉持「好药不被埋没，生命不再等待」使命。",
  keywords: [
    "关于踏雪科技",
    "北京踏雪科技有限公司",
    "CrossNow 使命",
    "生命科学数字化",
    "医药商业化 AI",
  ],
});

export default function AboutPage() {
  return (
    <>
      <JsonLd data={buildAboutJsonLd()} />
      <AboutPageView />
    </>
  );
}
