import type { Metadata } from "next";
import { ResourcesPageView } from "@/components/pages/ResourcesPageView";

export const metadata: Metadata = {
  title: "资源中心与产品动态 — 踏雪科技 CrossNow",
  description:
    "获取 CrossNow 医药商业化白皮书、卓盈 Zoyine CRM 产品手册、MCP 开放架构白皮书以及踏雪科技最新产品迭代动态。",
};

export default function ResourcesPage() {
  return <ResourcesPageView />;
}
