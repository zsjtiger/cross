import type { Metadata } from "next";
import React from "react";
import { MapPin, Phone, Mail, Clock, ShieldCheck } from "lucide-react";
import { BRAND_INFO } from "@/data/site-content";
import { HeroArtwork } from "@/components/visuals/CrossNowVisuals";
import { ContactFormClient } from "@/components/pages/ContactFormClient";

export const metadata: Metadata = {
  title: "联系我们与预约演示 — 踏雪科技 CrossNow",
  description:
    "联系北京踏雪科技有限公司，预约卓盈 Zoyine CRM 与 CrossNow AI 智能体套件现场演示。地址：北京市朝阳区霄云路28号国樽赢地中心910。",
};

export default function ContactPage() {
  return (
    <div className="space-y-10 pb-12 pt-4 md:space-y-12">
      <section className="mx-auto max-w-[1380px] px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-[24px] px-6 py-12 text-white md:rounded-[32px] md:px-12 md:py-16 shadow-[0_24px_60px_rgba(9,60,72,0.18)]">
          <HeroArtwork variant="ai-platform" />
          <div className="relative z-10 mx-auto max-w-[1200px]">
            <p className="text-[12.5px] font-semibold tracking-[0.14em] text-[#98f2e8] uppercase">
              CONTACT CROSSNOW
            </p>
            <h1 className="mt-3 text-[30px] font-extrabold leading-[1.3] tracking-[-0.025em] text-white sm:text-[42px]">
              联系踏雪科技，开启医药商业化智能升级
            </h1>
            <p className="mt-3 max-w-[620px] text-[15.5px] leading-[1.8] text-white/88">
              无论是预约卓盈 CRM 与 AI 智能体产品演示，还是咨询企业级开放接口与私有化合规部署，我们均竭诚为您服务。
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1380px] px-4 sm:px-6">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ContactFormClient />
          </div>

          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            <div className="rounded-[24px] border border-[#e3ecf5] bg-white p-7 shadow-[0_12px_36px_rgba(23,60,110,0.06)] space-y-6">
              <div>
                <p className="text-[12px] font-semibold tracking-wider text-[#0fa396] uppercase">
                  DIRECT CONTACT
                </p>
                <h2 className="mt-1.5 text-[22px] font-bold text-[#102a43]">
                  官方联系方式
                </h2>
              </div>

              <ul className="space-y-5">
                <li className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#eaf4f3] text-[#0a6f66]">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-[12.5px] font-semibold text-[#526e90]">
                      办公地址
                    </p>
                    <p className="mt-0.5 text-[15px] font-semibold text-[#102a43]">
                      {BRAND_INFO.address}
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#eaf4f3] text-[#0a6f66]">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-[12.5px] font-semibold text-[#526e90]">
                      联系电话
                    </p>
                    <a
                      href={`tel:${BRAND_INFO.phone}`}
                      className="mt-0.5 block text-[15px] font-semibold text-[#102a43] hover:text-[#0a6f66]"
                    >
                      {BRAND_INFO.phone}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#eaf4f3] text-[#0a6f66]">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-[12.5px] font-semibold text-[#526e90]">
                      商务与支持邮箱
                    </p>
                    <a
                      href={`mailto:${BRAND_INFO.email}`}
                      className="mt-0.5 block text-[15px] font-semibold text-[#102a43] hover:text-[#0a6f66]"
                    >
                      {BRAND_INFO.email}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#eaf4f3] text-[#0a6f66]">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-[12.5px] font-semibold text-[#526e90]">
                      服务响应时间
                    </p>
                    <p className="mt-0.5 text-[14px] text-[#33475e]">
                      周一至周五 9:00 – 18:00（企业客户支持 7×24 应急响应）
                    </p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="rounded-[24px] bg-[#095454] p-7 text-white">
              <div className="flex items-center gap-2 text-[#19c8b8]">
                <ShieldCheck className="h-5 w-5" />
                <span className="text-[12.5px] font-semibold uppercase tracking-wider">
                  COMPLIANCE & SECURITY
                </span>
              </div>
              <h3 className="mt-3 text-[19px] font-bold text-white">
                严守医药行业数据安全与合规标准
              </h3>
              <p className="mt-2 text-[13.5px] leading-[1.75] text-[#cde8e5]">
                提供多租户安全隔离、字段级权限管控、Amazon Web Services 中国区合规 SaaS 部署及企业私有化对接方案。
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
