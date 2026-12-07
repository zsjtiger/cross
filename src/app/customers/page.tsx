import type { Metadata } from "next";
import { CustomersPageView } from "@/components/pages/CustomersPageView";

export const metadata: Metadata = {
  title: "合作客户与行业实践 — 踏雪科技 CrossNow",
  description:
    "与华润双鹤、华东医药、施维雅、辉瑞、恒瑞医药等领先药企同行，持续推进医药商业化与医学循证数字化升级。",
};

export default function CustomersPage() {
  return <CustomersPageView />;
}
