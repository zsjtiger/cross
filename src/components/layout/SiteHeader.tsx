"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Search,
  ChevronDown,
  ChevronRight,
  Menu,
  X,
  Phone,
  Mail,
  ArrowUpRight,
  UserCheck,
  Globe,
} from "lucide-react";
import { CrossNowLogo } from "./CrossNowLogo";
import { useSiteModals } from "./SiteModalContext";
import { useSiteContent } from "@/data/i18n";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const { openConsultModal, openSearchModal, openAuthModal } = useSiteModals();
  const { content, ui, toggleLang } = useSiteContent();

  const [megaOpen, setMegaOpen] = useState(false);
  const [activeCategoryId, setActiveCategoryId] = useState(
    content.megaMenu[0].id
  );
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const activeCategory =
    content.megaMenu.find((cat) => cat.id === activeCategoryId) ??
    content.megaMenu[0];

  const handleOpenMega = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setMegaOpen(true);
  };

  const handleCloseMegaDelayed = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
    }
    closeTimeoutRef.current = setTimeout(() => {
      setMegaOpen(false);
    }, 140);
  };

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Tier 1: Utility Top Bar */}
      <div className="hidden bg-[#09484b] text-[12px] text-[#d9efed] md:block">
        <div className="mx-auto flex h-9 max-w-[1380px] items-center justify-between px-6">
          <div className="flex items-center gap-6">
            <a
              href="tel:18531829771"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#19c8b8]"
            >
              <Phone className="h-3.5 w-3.5 text-[#19c8b8]" />
              <span>
                {ui.header.hotlinePrefix} {content.brandInfo.phone}
              </span>
            </a>
            <a
              href={`mailto:${content.brandInfo.email}`}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#19c8b8]"
            >
              <Mail className="h-3.5 w-3.5 text-[#19c8b8]" />
              <span>
                {ui.header.emailPrefix} {content.brandInfo.email}
              </span>
            </a>
          </div>
          <div className="flex items-center gap-5">
            <Link
              href="/crossnow"
              className="transition-colors hover:text-[#19c8b8]"
            >
              {ui.header.quickPlatform}
            </Link>
            <Link
              href="/zhuoying"
              className="transition-colors hover:text-[#19c8b8]"
            >
              {ui.header.quickCrm}
            </Link>
            <Link
              href="/governed-ask-data"
              className="transition-colors hover:text-[#19c8b8]"
            >
              {ui.header.quickAskData}
            </Link>
            <Link
              href="/solutions"
              className="transition-colors hover:text-[#19c8b8]"
            >
              {ui.header.quickSolutions}
            </Link>
            <button
              type="button"
              onClick={openAuthModal}
              className="inline-flex items-center gap-1 font-medium text-[#19c8b8] transition-colors hover:text-white cursor-pointer"
            >
              <UserCheck className="h-3.5 w-3.5" />
              <span>{ui.header.portalPass}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Tier 2: Main Navigation Bar */}
      <div className="relative border-b border-[#e3ecf5] bg-white/95 backdrop-blur-md shadow-[0_2px_14px_rgba(23,60,110,0.06)]">
        <div className="mx-auto flex h-[72px] max-w-[1380px] items-center justify-between px-4 sm:px-6">
          <Link
            href="/"
            className="shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0fa396] rounded-lg"
            aria-label="CrossNow Home"
          >
            <CrossNowLogo variant="dark" />
          </Link>

          {/* Desktop Nav */}
          <nav
            className="hidden items-center gap-0.5 xl:gap-1 lg:flex"
            aria-label="Main Navigation"
          >
            {/* Mega-Menu Trigger */}
            <div
              onMouseEnter={handleOpenMega}
              onMouseLeave={handleCloseMegaDelayed}
              className="relative"
            >
              <button
                type="button"
                onClick={() => setMegaOpen((prev) => !prev)}
                aria-expanded={megaOpen}
                className={cn(
                  "inline-flex items-center gap-1 rounded-full px-3 py-2 text-[13.5px] xl:text-[14px] font-medium transition-colors cursor-pointer whitespace-nowrap",
                  megaOpen ||
                    pathname.startsWith("/solutions") ||
                    pathname.startsWith("/governed-ask-data")
                    ? "bg-[#eaf4f3] text-[#0a6f66]"
                    : "text-[#4a6280] hover:bg-[#f3f8fd] hover:text-[#102a43]"
                )}
              >
                <span>{ui.header.navProducts}</span>
                <ChevronDown
                  className={cn(
                    "h-4 w-4 transition-transform duration-200",
                    megaOpen && "rotate-180"
                  )}
                />
              </button>
            </div>

            {ui.header.navLinks.map((item) => {
              const isActive =
                pathname === item.href || pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative rounded-full px-3 py-2 text-[13.5px] xl:text-[14px] font-medium transition-colors whitespace-nowrap",
                    isActive
                      ? "text-[#0a6f66] bg-[#eaf4f3]/70"
                      : "text-[#4a6280] hover:bg-[#f3f8fd] hover:text-[#102a43]"
                  )}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0.5 left-1/2 h-[2px] w-6 -translate-x-1/2 rounded-full bg-[#0a6f66]" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Utilities */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={openSearchModal}
              aria-label={ui.header.search}
              className="inline-flex h-10 items-center gap-1.5 rounded-full border border-transparent px-2.5 text-[13.5px] font-medium text-[#4a6280] transition-colors hover:border-[#e3ecf5] hover:bg-[#f3f8fd] hover:text-[#102a43] cursor-pointer"
            >
              <Search className="h-4 w-4" />
              <span className="hidden xl:inline">{ui.header.search}</span>
            </button>

            {/* Veeva-style Language Switch Pill */}
            <button
              type="button"
              onClick={toggleLang}
              aria-label="切换语言 / Switch Language"
              className="inline-flex h-9 sm:h-10 items-center gap-1.5 rounded-full border border-[#d4e2f0] bg-[#f8fbfe] px-3 sm:px-3.5 text-[12.5px] sm:text-[13px] font-semibold text-[#0a6f66] transition-all hover:border-[#0fa396] hover:bg-[#eaf4f3] cursor-pointer whitespace-nowrap"
            >
              <Globe className="h-3.5 w-3.5 text-[#0fa396]" />
              <span className="hidden sm:inline">{ui.header.langToggleText}</span>
              <span className="sm:hidden">{ui.header.langBadgeShort}</span>
            </button>

            <button
              type="button"
              onClick={() => openConsultModal()}
              className="hidden sm:inline-flex h-10 items-center gap-1.5 rounded-full bg-[#0a6f66] px-4 xl:px-5 text-[13.5px] font-semibold text-white shadow-[0_6px_18px_rgba(10,111,102,0.24)] transition-all hover:-translate-y-0.5 hover:bg-[#095454] cursor-pointer whitespace-nowrap"
            >
              <span>{ui.header.bookDemo}</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#e3ecf5] text-[#102a43] lg:hidden cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* Desktop 2-Column Mega-Menu */}
        {megaOpen && (
          <div
            onMouseEnter={handleOpenMega}
            onMouseLeave={handleCloseMegaDelayed}
            className="absolute left-0 right-0 top-full z-50 hidden border-b border-[#e3ecf5] bg-white shadow-[0_24px_56px_rgba(16,42,67,0.12)] lg:block"
          >
            <div className="mx-auto grid max-w-[1200px] grid-cols-12 gap-8 px-6 py-7">
              {/* Left Category Column */}
              <div className="col-span-4 border-r border-[#edf3fa] pr-6">
                <p className="mb-3 px-3 text-[11px] font-semibold tracking-wider text-[#526e90] uppercase">
                  {ui.header.megaEyebrow}
                </p>
                <ul className="space-y-1.5">
                  {content.megaMenu.map((cat) => {
                    const active = cat.id === activeCategory.id;
                    return (
                      <li key={cat.id}>
                        <button
                          type="button"
                          onMouseEnter={() => setActiveCategoryId(cat.id)}
                          onClick={() => setActiveCategoryId(cat.id)}
                          className={cn(
                            "flex w-full items-center justify-between rounded-xl px-4 py-3 text-left text-[14px] font-semibold transition-colors cursor-pointer",
                            active
                              ? "bg-[#0a6f66] text-white"
                              : "text-[#33475e] hover:bg-[#eef4fa]"
                          )}
                        >
                          <span>{cat.label}</span>
                          <ChevronRight className="h-4 w-4 shrink-0" />
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* Right Details Column */}
              <div className="col-span-8">
                <div className="mb-5 flex items-end justify-between border-b border-[#edf3fa] pb-4">
                  <div>
                    <h3 className="text-[18px] font-bold text-[#102a43]">
                      {activeCategory.heading}
                    </h3>
                    <p className="mt-1 text-[13.5px] text-[#4a6280]">
                      {activeCategory.summary}
                    </p>
                  </div>
                  <Link
                    href="/solutions"
                    onClick={() => setMegaOpen(false)}
                    className="inline-flex shrink-0 items-center gap-1 text-[13px] font-semibold text-[#0a6f66] hover:underline"
                  >
                    <span>{ui.header.allSolutions}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>

                <div className="grid grid-cols-2 gap-3.5">
                  {activeCategory.items.map((sub) => (
                    <Link
                      key={sub.title}
                      href={sub.href}
                      onClick={() => setMegaOpen(false)}
                      className="group rounded-xl border border-[#edf3fa] bg-[#f8fbfe] p-4 transition-all hover:border-[#19c8b8] hover:bg-white hover:shadow-[0_8px_24px_rgba(23,60,110,0.06)]"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[14.5px] font-semibold text-[#102a43] group-hover:text-[#0a6f66]">
                          {sub.title}
                        </span>
                        <ArrowUpRight className="h-4 w-4 text-[#526e90] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0a6f66]" />
                      </div>
                      <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#4a6280]">
                        {sub.desc}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="border-t border-[#e3ecf5] bg-white px-4 py-4 shadow-lg lg:hidden">
            <div className="space-y-1">
              <button
                type="button"
                onClick={() => setMobileProductsOpen((p) => !p)}
                className="flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-[15px] font-semibold text-[#102a43] hover:bg-[#f3f8fd] cursor-pointer"
              >
                <span>{ui.header.navProducts}</span>
                <ChevronDown
                  className={cn(
                    "h-4 w-4 transition-transform",
                    mobileProductsOpen && "rotate-180"
                  )}
                />
              </button>
              {mobileProductsOpen && (
                <div className="ml-3 space-y-1 border-l-2 border-[#19c8b8] pl-3 py-1">
                  {content.megaMenu.map((cat) => (
                    <Link
                      key={cat.id}
                      href={cat.items[0]?.href ?? "/solutions"}
                      onClick={() => setMobileMenuOpen(false)}
                      className="block rounded-lg px-3 py-2 text-[13.5px] font-medium text-[#4a6280] hover:bg-[#f3f8fd] hover:text-[#0a6f66]"
                    >
                      {cat.label}
                    </Link>
                  ))}
                </div>
              )}

              {ui.header.navLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    "block rounded-xl px-3.5 py-2.5 text-[15px] font-medium",
                    pathname === item.href
                      ? "bg-[#eaf4f3] text-[#0a6f66] font-semibold"
                      : "text-[#33475e] hover:bg-[#f3f8fd]"
                  )}
                >
                  {item.label}
                </Link>
              ))}
            </div>

            <div className="mt-4 flex flex-col gap-2.5 border-t border-[#edf3fa] pt-4">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  openConsultModal();
                }}
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#0a6f66] text-[14px] font-semibold text-white cursor-pointer"
              >
                <span>{ui.header.bookDemo}</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  openAuthModal();
                }}
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full border border-[#e3ecf5] bg-[#f3f8fd] text-[14px] font-medium text-[#33475e] cursor-pointer"
              >
                <span>{ui.header.mobileAuthBtn}</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
