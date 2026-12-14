import type { Metadata } from "next";
import { GovernedAskDataPageView } from "@/components/pages/GovernedAskDataPageView";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildGovernedAskDataJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  path: "/governed-ask-data",
  title: "受控智能问数（Governed Ask-Data）— 踏雪科技 CrossNow",
  description:
    "同一张数据表，千人千权。JanusAI 受控智能问数把业务口径与行/列级角色权限沉淀在统一语义层，原生直连 20 种数据源，全量血缘溯源与审计留痕。",
  keywords: [
    "受控智能问数",
    "Governed Ask-Data",
    "JanusAI",
    "janus-core",
    "RLAC",
    "CLAC",
    "语义层 MDL",
    "企业级 AI 问数",
  ],
});

export default function GovernedAskDataPage() {
  return (
    <>
      <JsonLd data={buildGovernedAskDataJsonLd()} />
      <GovernedAskDataPageView />
    </>
  );
}
