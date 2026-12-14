"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, MapPin, Phone, Mail } from "lucide-react";
import { CrossNowLogo } from "./CrossNowLogo";
import { useSiteModals } from "./SiteModalContext";
import { useSiteContent } from "@/data/i18n";
import { withBasePath } from "@/lib/utils";

export function SiteFooter() {
  const { openAuthModal, openConsultModal } = useSiteModals();
  const { content, ui } = useSiteContent();

  return (
    <footer className="mt-16 bg-[#0a2335] text-white">
      {/* Top Portal Strip */}
      <div className="border-b border-white/10">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-5 px-6 py-8 md:flex-row md:items-center">
          <div className="border-l-[3px] border-[#19c8b8] pl-4">
            <h2 className="text-[18px] font-bold text-white">
              {ui.footer.portalTitle}
            </h2>
            <p className="mt-1 text-[13.5px] text-[#a6c2d4]">
              {ui.footer.portalDesc}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={openAuthModal}
              className="inline-flex h-11 items-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 text-[13.5px] font-semibold text-white transition-all hover:border-[#19c8b8] hover:bg-[#0fa396] cursor-pointer"
            >
              <span>{ui.footer.portalBtn}</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => openConsultModal()}
              className="inline-flex h-11 items-center gap-2 rounded-full bg-[#19c8b8] px-6 text-[13.5px] font-semibold text-[#0a2335] transition-all hover:bg-[#3adac9] cursor-pointer"
            >
              <span>{ui.footer.demoBtn}</span>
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
            <Link href="/" aria-label="CrossNow">
              <CrossNowLogo variant="light" />
            </Link>
            <p className="text-[14px] leading-relaxed text-[#b2cad9]">
              {content.brandInfo.missionTitle} · {content.brandInfo.missionSub}
              {" "}
              {ui.footer.taglineSuffix}
            </p>

            <ul className="space-y-2.5 text-[13px] text-[#9ab5c7]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#19c8b8]" />
                <span>
                  {ui.footer.addressLabel}
                  {content.brandInfo.address}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#19c8b8]" />
                <a
                  href="tel:18531829771"
                  className="hover:text-white transition-colors"
                >
                  {ui.footer.phoneLabel}
                  {content.brandInfo.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#19c8b8]" />
                <a
                  href={`mailto:${content.brandInfo.email}`}
                  className="hover:text-white transition-colors"
                >
                  {ui.footer.emailLabel}
                  {content.brandInfo.email}
                </a>
              </li>
            </ul>
          </div>

          {/* 4 Navigation Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
            {ui.footer.columns.map((col) => (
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
          <p>
            {ui.footer.copyrightPrefix} {content.brandInfo.legalEntity}{" "}
            {ui.footer.copyrightSuffix}
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={content.brandInfo.icpUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#19c8b8] transition-colors"
            >
              {content.brandInfo.icpPrimary}
            </a>
            <a
              href={content.brandInfo.icpUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#19c8b8] transition-colors"
            >
              {content.brandInfo.icpSecondary}
            </a>
            <Link
              href="/contact"
              className="hover:text-[#19c8b8] transition-colors"
            >
              {ui.footer.privacy}
            </Link>
            <span className="text-white/20" aria-hidden="true">
              |
            </span>
            <a
              href={withBasePath("/llms.txt")}
              className="hover:text-[#19c8b8] transition-colors"
            >
              llms.txt
            </a>
            <a
              href={withBasePath("/llms-full.txt")}
              className="hover:text-[#19c8b8] transition-colors"
            >
              llms-full.txt
            </a>
            <a
              href={withBasePath("/entity.json")}
              className="hover:text-[#19c8b8] transition-colors"
            >
              entity.json
            </a>
            <a
              href={withBasePath("/sitemap.xml")}
              className="hover:text-[#19c8b8] transition-colors"
            >
              sitemap.xml
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
