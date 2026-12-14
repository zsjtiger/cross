import type { Metadata } from "next";
import { SolutionsPageView } from "@/components/pages/SolutionsPageView";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildPageMetadata, buildSolutionsJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  path: "/solutions",
  title: "全链条解决方案 — 踏雪科技 CrossNow",
  description:
    "从市场策略、阶段主线、两条战线到多角色协同与系统能力，助力药企建立高临床价值管线商业化运营闭环。",
  keywords: [
    "医药商业化解决方案",
    "市场准入",
    "进院管理",
    "医院主数据",
    "医生洞察",
    "医学循证",
    "SFE BI",
    "CrossNow",
  ],
});

export default function SolutionsPage() {
  return (
    <>
      <JsonLd data={buildSolutionsJsonLd()} />
      <SolutionsPageView />
    </>
  );
}
