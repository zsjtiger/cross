"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, MapPin, Phone, Mail } from "lucide-react";
import { CrossNowLogo } from "./CrossNowLogo";
import { useSiteModals } from "./SiteModalContext";
import { BRAND_INFO } from "@/data/site-content";

const FOOTER_COLUMNS = [
  {
    title: "产品与方案",
    links: [
      { label: "CrossNow AI 智能体套件", href: "/crossnow" },
      { label: "卓盈 Zoyine CRM", href: "/zhuoying" },
      { label: "市场准入与进院管理", href: "/solutions#access" },
      { label: "主数据与医生洞察", href: "/solutions#master-data" },
      { label: "BI 洞察与智能决策", href: "/solutions#bi" },
    ],
  },
  {
    title: "AI 与开放生态",
    links: [
      { label: "AI to Agent 演进架构", href: "/crossnow#ai-evolution" },
      { label: "企业智能体 & 医生智能体", href: "/crossnow#a2a" },
      { label: "100+ 医药 MCP 工具", href: "/crossnow#architecture" },
      { label: "500+ 开放 API 接口", href: "/crossnow#architecture" },
      { label: "企微 / 钉钉 / 飞书集成", href: "/zhuoying#portals" },
    ],
  },
  {
    title: "客户与资源",
    links: [
      { label: "合作药企名录", href: "/customers" },
      { label: "行业商业化实践", href: "/customers#cases" },
      { label: "行业白皮书与手册", href: "/resources" },
      { label: "月度迭代与动态", href: "/resources#news" },
    ],
  },
  {
    title: "关于踏雪科技",
    links: [
      { label: "企业使命与历程", href: "/about" },
      { label: "核心业务实践", href: "/about#practice" },
      { label: "预约产品演示", href: "/contact" },
      { label: "联系我们", href: "/contact" },
    ],
  },
];

export function SiteFooter() {
  const { openAuthModal, openConsultModal } = useSiteModals();

  return (
    <footer className="mt-16 bg-[#0a2335] text-white">
      {/* Top Portal Strip (mirrors Veeva Connect community banner) */}
      <div className="border-b border-white/10">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-5 px-6 py-8 md:flex-row md:items-center">
          <div className="border-l-[3px] border-[#19c8b8] pl-4">
            <h2 className="text-[18px] font-bold text-white">
              CrossNow 官网通行证与产品体验中心
            </h2>
            <p className="mt-1 text-[13.5px] text-[#a6c2d4]">
              一次注册，即可获取行业白皮书私域资料并预约卓盈 Zoyine CRM 与智能体产品演示
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={openAuthModal}
              className="inline-flex h-11 items-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 text-[13.5px] font-semibold text-white transition-all hover:border-[#19c8b8] hover:bg-[#0fa396] cursor-pointer"
            >
              <span>进入用户中心</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => openConsultModal("获取完整白皮书与测试账号")}
              className="inline-flex h-11 items-center gap-2 rounded-full bg-[#19c8b8] px-6 text-[13.5px] font-semibold text-[#0a2335] transition-all hover:bg-[#3adac9] cursor-pointer"
            >
              <span>预约专属演示</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Directory */}
      <div className="mx-auto max-w-[1200px] px-6 py-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" aria-label="踏雪科技 CrossNow">
              <CrossNowLogo variant="light" />
            </Link>
            <p className="text-[14px] leading-relaxed text-[#b2cad9]">
              {BRAND_INFO.missionTitle} · {BRAND_INFO.missionSub}。
              专注于服务生命科学行业，提供医药行业 AI CRM 与智能体套件。
            </p>

            <ul className="space-y-2.5 text-[13px] text-[#9ab5c7]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#19c8b8]" />
                <span>地址：{BRAND_INFO.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#19c8b8]" />
                <a
                  href={`tel:${BRAND_INFO.phone}`}
                  className="hover:text-white transition-colors"
                >
                  联系电话：{BRAND_INFO.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#19c8b8]" />
                <a
                  href={`mailto:${BRAND_INFO.email}`}
                  className="hover:text-white transition-colors"
                >
                  邮箱：{BRAND_INFO.email}
                </a>
              </li>
            </ul>
          </div>

          {/* 4 Navigation Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title}>
                <h3 className="text-[13.5px] font-bold tracking-wide text-white">
                  {col.title}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((item) => (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        className="text-[13px] text-[#9ab5c7] transition-colors hover:text-[#19c8b8]"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-white/10 bg-[#071a28]">
        <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-3 px-6 py-5 text-[12px] text-[#7c99ad] sm:flex-row">
          <p>© 2026 {BRAND_INFO.legalEntity} 版权所有</p>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={BRAND_INFO.icpUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#19c8b8] transition-colors"
            >
              {BRAND_INFO.icpPrimary}
            </a>
            <a
              href={BRAND_INFO.icpUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#19c8b8] transition-colors"
            >
              {BRAND_INFO.icpSecondary}
            </a>
            <Link href="/contact" className="hover:text-[#19c8b8] transition-colors">
              合规与隐私声明
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
