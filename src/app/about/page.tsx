import type { Metadata } from "next";
import { AboutPageView } from "@/components/pages/AboutPageView";

export const metadata: Metadata = {
  title: "关于踏雪科技 CrossNow — 专注于生命科学商业化智能化",
  description:
    "北京踏雪科技有限公司（CrossNow）成立于2022年3月，由行业资深从业者创办，秉持「好药不被埋没，生命不再等待」使命。",
};

export default function AboutPage() {
  return <AboutPageView />;
}
