import type { Metadata } from "next";
import { GovernedAskDataPageView } from "@/components/pages/GovernedAskDataPageView";

export const metadata: Metadata = {
  title: "受控智能问数（Governed Ask-Data）— 踏雪科技 CrossNow",
  description:
    "同一张数据表，千人千权。JanusAI 受控智能问数把业务口径与行/列级角色权限沉淀在统一语义层，原生直连 20 种数据源，全量血缘溯源与审计留痕。",
};

export default function GovernedAskDataPage() {
  return <GovernedAskDataPageView />;
}
