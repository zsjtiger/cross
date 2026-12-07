import type { Metadata } from "next";
import { SolutionsPageView } from "@/components/pages/SolutionsPageView";

export const metadata: Metadata = {
  title: "全链条解决方案 — 踏雪科技 CrossNow",
  description:
    "从市场策略、阶段主线、两条战线到多角色协同与系统能力，助力药企建立高临床价值管线商业化运营闭环。",
};

export default function SolutionsPage() {
  return <SolutionsPageView />;
}
