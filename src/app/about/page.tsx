import type { Metadata } from "next";
import React from "react";
import { MapPin, Phone, Mail, Calendar, ShieldCheck } from "lucide-react";
import {
  BRAND_INFO,
  PRACTICE_PILLARS,
  VALUE_PILLARS,
} from "@/data/site-content";
import { HeroArtwork } from "@/components/visuals/CrossNowVisuals";
import { PreFooterCta } from "@/components/home/PreFooterCta";

export const metadata: Metadata = {
  title: "关于踏雪科技 CrossNow — 专注于生命科学商业化智能化",
  description:
    "北京踏雪科技有限公司（CrossNow）成立于2022年3月，由行业资深从业者创办，秉持「好药不被埋没，生命不再等待」使命。",
};

const MILESTONES = [
  {
    date: "2022 年 3 月",
    title: "北京踏雪科技有限公司（CrossNow）创立",
    desc: "由深耕生命科学数字化与商业化一线多年的资深从业者共同创办，专注服务医药行业。",
  },
  {
    date: "2023 年 9 月",
    title: "首款核心产品正式发布并开启月度迭代",
    desc: "推出面向高合规药企场景的新一代商业运营与 CRM 平台，坚持每月持续迭代进化。",
  },
  {
    date: "2024 — 2025 年",
    title: "卓盈 Zoyine CRM 打通多端生态与 AI 助理",
    desc: "深度集成企业微信、钉钉、飞书与企业统一认证，服务十余家跨国及本土领先药企。",
  },
  {
    date: "2026 年至今",
    title: "全面迈向 CrossNow AI 智能体套件时代",
    desc: "开放 500+ 企业级 API 与 100+ 医药 MCP 工具，推动药企向企业智能体与医生智能体协同迈进。",
  },
];

export default function AboutPage() {
  return (
    <div className="space-y-10 pb-8 pt-4 md:space-y-14">
      <section className="mx-auto max-w-[1380px] px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-[24px] px-6 py-14 text-white md:rounded-[32px] md:px-12 md:py-20 shadow-[0_24px_60px_rgba(9,60,72,0.18)]">
          <HeroArtwork variant="agent-era" />
          <div className="relative z-10 mx-auto max-w-[1200px]">
            <p className="text-[12.5px] font-semibold tracking-[0.14em] text-[#98f2e8] uppercase">
              ABOUT CROSSNOW · 关于踏雪科技
            </p>
            <h1 className="mt-3 max-w-[800px] text-[30px] font-extrabold leading-[1.3] tracking-[-0.025em] text-white sm:text-[44px]">
              {BRAND_INFO.missionTitle}
            </h1>
            <p className="mt-3 text-[18px] font-semibold text-[#b8f7f0]">
              {BRAND_INFO.missionSub}
            </p>
            <p className="mt-4 max-w-[680px] text-[15.5px] leading-[1.8] text-white/88">
              踏雪科技（英文名：CrossNow）成立于 {BRAND_INFO.founded}，是由一群医药行业资深从业者创办的科技型公司，专注服务生命科学行业，提供营销及医学管理数字化与 AI 智能体解决方案。
            </p>
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="mx-auto max-w-[1380px] px-4 sm:px-6">
        <div className="rounded-[24px] border border-[#e3ecf5] bg-white px-6 py-14 md:rounded-[32px] md:px-10 md:py-16">
          <div className="mx-auto max-w-[1200px]">
            <p className="text-[13px] font-semibold tracking-[0.12em] text-[#0fa396] uppercase">
              GROWTH TIMELINE
            </p>
            <h2 className="mt-2 text-[28px] font-bold text-[#102a43] sm:text-[34px]">
              聚焦高临床价值管线，持续月度打磨进化
            </h2>

            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
              {MILESTONES.map((m) => (
                <div
                  key={m.date}
                  className="rounded-2xl border border-[#e3ecf5] bg-[#f8fbfe] p-6"
                >
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-[#eaf4f3] px-3 py-1 text-[12px] font-semibold text-[#0a6f66]">
                    <Calendar className="h-3.5 w-3.5" />
                    <span>{m.date}</span>
                  </div>
                  <h3 className="mt-4 text-[18px] font-bold leading-snug text-[#102a43]">
                    {m.title}
                  </h3>
                  <p className="mt-2.5 text-[13.5px] leading-[1.75] text-[#4a6280]">
                    {m.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values & Practice */}
      <section id="practice" className="mx-auto max-w-[1380px] px-4 sm:px-6">
        <div className="rounded-[24px] border border-[#e3ecf5] bg-[#eef4fa] px-6 py-14 md:rounded-[32px] md:px-10 md:py-16">
          <div className="mx-auto max-w-[1200px]">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
              {VALUE_PILLARS.map((val) => (
                <div key={val.id} className="border-t-2 border-[#0fa396] pt-5">
                  <h3 className="text-[18px] font-bold text-[#102a43]">
                    {val.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-[1.75] text-[#4a6280]">
                    {val.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-12 rounded-[24px] bg-[#095454] p-7 text-white md:p-10">
              <p className="text-[12px] font-semibold tracking-[0.14em] text-[#19c8b8] uppercase">
                BUSINESS PRACTICE · 业务实践
              </p>
              <h3 className="mt-1.5 text-[24px] font-bold text-white">
                从商业化数据沉淀到合规智能触达
              </h3>
              <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
                {PRACTICE_PILLARS.map((p) => (
                  <div
                    key={p.title}
                    className="border-l-2 border-[#19c8b8] pl-4"
                  >
                    <h4 className="text-[16.5px] font-bold text-white">
                      {p.title}
                    </h4>
                    <p className="mt-2 text-[14px] leading-relaxed text-[#cde8e5]">
                      {p.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Beijing HQ Card */}
      <section className="mx-auto max-w-[1380px] px-4 sm:px-6">
        <div className="rounded-[24px] border border-[#e3ecf5] bg-white px-6 py-12 md:rounded-[32px] md:px-10">
          <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-8 md:grid-cols-3">
            <div className="flex items-start gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#eaf4f3] text-[#0a6f66]">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <p className="text-[13px] font-semibold text-[#526e90]">总部地址</p>
                <p className="mt-1 text-[15px] font-bold text-[#102a43]">
                  {BRAND_INFO.address}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#eaf4f3] text-[#0a6f66]">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <p className="text-[13px] font-semibold text-[#526e90]">官方热线</p>
                <p className="mt-1 text-[15px] font-bold text-[#102a43]">
                  {BRAND_INFO.phone}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#eaf4f3] text-[#0a6f66]">
                <Mail className="h-5 w-5" />
              </div>
              <div>
                <p className="text-[13px] font-semibold text-[#526e90]">商务与支持邮箱</p>
                <p className="mt-1 text-[15px] font-bold text-[#102a43]">
                  {BRAND_INFO.email}
                </p>
              </div>
            </div>
          </div>
          <div className="mx-auto mt-6 flex max-w-[1200px] items-center gap-2 border-t border-[#edf3fa] pt-5 text-[12.5px] text-[#526e90]">
            <ShieldCheck className="h-4 w-4 text-[#0fa396]" />
            <span>
              主体企业：{BRAND_INFO.legalEntity} · 备案号 {BRAND_INFO.icpPrimary} / {BRAND_INFO.icpSecondary}
            </span>
          </div>
        </div>
      </section>

      <PreFooterCta />
    </div>
  );
}
