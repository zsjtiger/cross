import type { Metadata } from "next";
import { ZhuoyingPageView } from "@/components/pages/ZhuoyingPageView";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildPageMetadata, buildZhuoyingJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  path: "/zhuoying",
  title: "卓盈 Zoyine CRM — 医药企业商业运营智能化平台 | 踏雪科技",
  description:
    "卓盈 Zoyine CRM 专为中国药企打造，包含 6 大商业化角色工作台与 12 大核心业务域，支持企业微信/钉钉/飞书与 AI 助手小夏深度协同。",
  keywords: [
    "卓盈 CRM",
    "Zoyine CRM",
    "医药 CRM",
    "AI 助手小夏",
    "医药代表工作台",
    "SFE 运营",
    "企业微信 CRM",
    "钉钉飞书 CRM",
  ],
});

export default function ZhuoyingCrmPage() {
  return (
    <>
      <JsonLd data={buildZhuoyingJsonLd()} />
      <ZhuoyingPageView />
    </>
  );
}
