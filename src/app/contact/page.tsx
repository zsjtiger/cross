import type { Metadata } from "next";
import { ContactPageView } from "@/components/pages/ContactPageView";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildContactJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  path: "/contact",
  title: "联系我们与预约演示 — 踏雪科技 CrossNow",
  description:
    "联系北京踏雪科技有限公司，预约卓盈 Zoyine CRM 与 CrossNow AI 智能体套件现场演示。地址：北京市朝阳区霄云路28号国樽赢地中心910。",
  keywords: [
    "联系踏雪科技",
    "预约 CrossNow 演示",
    "预约卓盈 CRM 演示",
    "北京踏雪科技有限公司地址",
  ],
});

export default function ContactPage() {
  return (
    <>
      <JsonLd data={buildContactJsonLd()} />
      <ContactPageView />
    </>
  );
}
