import type { Metadata } from "next";
import { ContactPageView } from "@/components/pages/ContactPageView";

export const metadata: Metadata = {
  title: "联系我们与预约演示 — 踏雪科技 CrossNow",
  description:
    "联系北京踏雪科技有限公司，预约卓盈 Zoyine CRM 与 CrossNow AI 智能体套件现场演示。地址：北京市朝阳区霄云路28号国樽赢地中心910。",
};

export default function ContactPage() {
  return <ContactPageView />;
}
