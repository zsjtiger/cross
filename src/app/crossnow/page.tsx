import type { Metadata } from "next";
import { CrossNowPageView } from "@/components/pages/CrossNowPageView";

export const metadata: Metadata = {
  title: "CrossNow 平台功能介绍 — SmartBuilder 与 Agentic AI 业务平台",
  description:
    "CrossNow 平台支持企业搭建、运行和持续调整业务应用。管理员可通过 SmartBuilder 可视化配置，三端共用同一套业务数据，并将 Agentic AI 接入业务按钮实现业务本体与 MCP 双重调用。",
};

export default function CrossNowPlatformPage() {
  return <CrossNowPageView />;
}
