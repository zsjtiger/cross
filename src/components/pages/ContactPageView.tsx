"use client";

import React from "react";
import { MapPin, Phone, Mail, Clock, ShieldCheck } from "lucide-react";
import { HeroArtwork } from "@/components/visuals/CrossNowVisuals";
import { ContactFormClient } from "@/components/pages/ContactFormClient";
import { useSiteContent } from "@/data/i18n";

export function ContactPageView() {
  const { content, ui } = useSiteContent();

  return (
    <div className="space-y-10 pb-12 pt-4 md:space-y-12">
      <section className="mx-auto max-w-[1380px] px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-[24px] px-6 py-12 text-white md:rounded-[32px] md:px-12 md:py-16 shadow-[0_24px_60px_rgba(9,60,72,0.18)]">
          <HeroArtwork variant="ai-platform" />
          <div className="relative z-10 mx-auto max-w-[1200px]">
            <p className="text-[12.5px] font-semibold tracking-[0.14em] text-[#98f2e8] uppercase">
              {ui.contactPage.eyebrow}
            </p>
            <h1 className="mt-3 text-[30px] font-extrabold leading-[1.3] tracking-[-0.025em] text-white sm:text-[42px]">
              {ui.contactPage.title}
            </h1>
            <p className="mt-3 max-w-[620px] text-[15.5px] leading-[1.8] text-white/88">
              {ui.contactPage.desc}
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
                  {ui.contactPage.directEyebrow}
                </p>
                <h2 className="mt-1.5 text-[22px] font-bold text-[#102a43]">
                  {ui.contactPage.directTitle}
                </h2>
              </div>

              <ul className="space-y-5">
                <li className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#eaf4f3] text-[#0a6f66]">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-[12.5px] font-semibold text-[#526e90]">
                      {ui.contactPage.addressLabel}
                    </p>
                    <p className="mt-0.5 text-[15px] font-semibold text-[#102a43]">
                      {content.brandInfo.address}
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#eaf4f3] text-[#0a6f66]">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-[12.5px] font-semibold text-[#526e90]">
                      {ui.contactPage.phoneLabel}
                    </p>
                    <a
                      href="tel:18531829771"
                      className="mt-0.5 block text-[15px] font-semibold text-[#102a43] hover:text-[#0a6f66]"
                    >
                      {content.brandInfo.phone}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#eaf4f3] text-[#0a6f66]">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-[12.5px] font-semibold text-[#526e90]">
                      {ui.contactPage.emailLabel}
                    </p>
                    <a
                      href={`mailto:${content.brandInfo.email}`}
                      className="mt-0.5 block text-[15px] font-semibold text-[#102a43] hover:text-[#0a6f66]"
                    >
                      {content.brandInfo.email}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#eaf4f3] text-[#0a6f66]">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-[12.5px] font-semibold text-[#526e90]">
                      {ui.contactPage.hoursLabel}
                    </p>
                    <p className="mt-0.5 text-[14px] text-[#33475e]">
                      {ui.contactPage.hoursValue}
                    </p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="rounded-[24px] bg-[#095454] p-7 text-white">
              <div className="flex items-center gap-2 text-[#19c8b8]">
                <ShieldCheck className="h-5 w-5" />
                <span className="text-[12.5px] font-semibold uppercase tracking-wider">
                  COMPLIANCE &amp; SECURITY
                </span>
              </div>
              <h3 className="mt-3 text-[19px] font-bold text-white">
                {ui.contactPage.secTitle}
              </h3>
              <p className="mt-2 text-[13.5px] leading-[1.75] text-[#cde8e5]">
                {ui.contactPage.secDesc}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
