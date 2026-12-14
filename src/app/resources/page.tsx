import type { Metadata } from "next";
import { ResourcesPageView } from "@/components/pages/ResourcesPageView";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildPageMetadata, buildResourcesJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  path: "/resources",
  title: "资源中心与产品动态 — 踏雪科技 CrossNow",
  description:
    "获取 CrossNow 医药商业化白皮书、卓盈 Zoyine CRM 产品手册、MCP 开放架构白皮书以及踏雪科技最新产品迭代动态。",
  keywords: [
    "医药商业化白皮书",
    "卓盈 CRM 产品手册",
    "MCP 工具白皮书",
    "CrossNow 动态",
    "AI to Agent",
    "踏雪科技资源中心",
  ],
});

export default function ResourcesPage() {
  return (
    <>
      <JsonLd data={buildResourcesJsonLd()} />
      <ResourcesPageView />
    </>
  );
}
