import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Noto_Sans_SC } from "next/font/google";
import "@/styles/globals.css";
import { withBasePath } from "@/lib/utils";
import {
  SITE_URL,
  absoluteUrl,
  buildPageMetadata,
  buildRootJsonLd,
} from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { LanguageProvider } from "@/components/layout/LanguageContext";
import { SiteModalProvider } from "@/components/layout/SiteModalContext";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { FloatingConsultButton } from "@/components/layout/FloatingConsultButton";
import { InteractiveModals } from "@/components/layout/InteractiveModals";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const notoSansSc = Noto_Sans_SC({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "900"],
  variable: "--font-noto-sc",
  display: "swap",
});

const baseMeta = buildPageMetadata({
  path: "/",
  title: "踏雪科技 CrossNow — 医药行业 AI CRM 与智能体套件",
  description:
    "AI赋能有临床价值的好药，让优秀的药企更卓越。踏雪科技打造面向生命科学与医药商业化团队的 AI CRM（卓盈 Zoyine）、SmartBuilder + Agentic AI 智能业务平台与 JanusAI 受控智能问数。",
  keywords: [
    "踏雪科技",
    "CrossNow",
    "卓盈 CRM",
    "Zoyine CRM",
    "医药 AI CRM",
    "生命科学 CRM",
    "SmartBuilder",
    "Agentic AI",
    "MCP",
    "受控智能问数",
    "Governed Ask-Data",
    "JanusAI",
  ],
});

export const metadata: Metadata = {
  ...baseMeta,
  metadataBase: new URL(`${SITE_URL}/`),
  alternates: {
    ...baseMeta.alternates,
    types: {
      "text/plain": [
        { url: absoluteUrl("/llms.txt"), title: "CrossNow LLMs Context Index" },
        {
          url: absoluteUrl("/llms-full.txt"),
          title: "CrossNow Full Bilingual LLM Dossier",
        },
      ],
      "application/feed+json": [
        { url: absoluteUrl("/feed.json"), title: "CrossNow JSON Feed 1.1" },
      ],
      "application/ld+json": [
        { url: absoluteUrl("/entity.json"), title: "CrossNow Structured Entity Profile" },
      ],
    },
  },
  icons: {
    icon: [
      { url: withBasePath("/favicon.ico"), type: "image/x-icon" },
      { url: withBasePath("/favicon.png"), sizes: "32x32", type: "image/png" },
    ],
    shortcut: [{ url: withBasePath("/favicon.ico"), type: "image/x-icon" }],
    apple: [
      {
        url: withBasePath("/apple-touch-icon.png"),
        sizes: "180x180",
        type: "image/png",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="zh-CN"
      className={`${plusJakarta.variable} ${notoSansSc.variable}`}
    >
      <body className="min-h-screen flex flex-col">
        <JsonLd data={buildRootJsonLd()} />
        <LanguageProvider>
          <SiteModalProvider>
            <SiteHeader />
            <main className="flex-1">{children}</main>
            <SiteFooter />
            <FloatingConsultButton />
            <InteractiveModals />
          </SiteModalProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
