import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Noto_Sans_SC } from "next/font/google";
import "@/styles/globals.css";
import { withBasePath } from "@/lib/utils";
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

export const metadata: Metadata = {
  title: "踏雪科技 CrossNow — 医药行业 AI CRM 与智能体套件",
  description:
    "AI赋能有临床价值的好药，让优秀的药企更卓越。踏雪科技打造面向生命科学与医药商业化团队的 AI CRM（卓盈 Zoyine）与 SmartBuilder + Agentic AI 智能业务平台。",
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
