import type { Metadata } from "next";
import { ZhuoyingPageView } from "@/components/pages/ZhuoyingPageView";

export const metadata: Metadata = {
  title: "卓盈 Zoyine CRM — 医药企业商业运营智能化平台 | 踏雪科技",
  description:
    "卓盈 Zoyine CRM 专为中国药企打造，包含 6 大商业化角色工作台与 12 大核心业务域，支持企业微信/钉钉/飞书与 AI 助手小夏深度协同。",
};

export default function ZhuoyingCrmPage() {
  return <ZhuoyingPageView />;
}
