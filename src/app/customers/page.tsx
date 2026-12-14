import type { Metadata } from "next";
import { CustomersPageView } from "@/components/pages/CustomersPageView";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildCustomersJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  path: "/customers",
  title: "合作客户与行业实践 — 踏雪科技 CrossNow",
  description:
    "与华润双鹤、华东医药、施维雅、辉瑞、恒瑞医药等领先药企同行，持续推进医药商业化与医学循证数字化升级。",
  keywords: [
    "踏雪科技客户",
    "CrossNow 合作药企",
    "医药 CRM 案例",
    "肿瘤管线准入",
    "SFE 主数据",
    "辉瑞",
    "恒瑞医药",
    "华润双鹤",
  ],
});

export default function CustomersPage() {
  return (
    <>
      <JsonLd data={buildCustomersJsonLd()} />
      <CustomersPageView />
    </>
  );
}
