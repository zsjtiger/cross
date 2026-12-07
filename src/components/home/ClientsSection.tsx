"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { type PharmaClient } from "@/data/site-content";
import { useSiteContent } from "@/data/i18n";

function ClientCard({ client }: { client: PharmaClient }) {
  return (
    <div className="flex h-[78px] w-[240px] shrink-0 items-center justify-between rounded-2xl border border-[#e3ecf5] bg-white px-5 shadow-[0_8px_22px_rgba(23,60,110,0.05)] transition-all hover:border-[#19c8b8]">
      <div>
        <p className="text-[15.5px] font-bold text-[#102a43] leading-tight">
          {client.name}
        </p>
        <p className="mt-0.5 text-[11.5px] font-medium text-[#526e90]">
          {client.enName}
        </p>
      </div>
      <span className="h-2 w-2 rounded-full bg-[#19c8b8]" aria-hidden="true" />
    </div>
  );
}

export function ClientsSection() {
  const { content, ui } = useSiteContent();
  const rowOne = content.clients.slice(0, 6);
  const rowTwo = content.clients.slice(5);

  return (
    <section
      className="mx-auto max-w-[1380px] px-4 sm:px-6"
      aria-labelledby="clients-heading"
    >
      <div className="relative overflow-hidden rounded-[24px] border border-[#e3ecf5] bg-white py-14 shadow-[0_12px_36px_rgba(23,60,110,0.05)] md:rounded-[32px] md:py-20">
        {/* Header Row */}
        <div className="relative z-10 mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-5 px-6 md:flex-row md:items-end md:px-10">
          <div>
            <p className="text-[13px] font-semibold tracking-[0.12em] text-[#0fa396] uppercase">
              {ui.clientsSection.eyebrow}
            </p>
            <h2
              id="clients-heading"
              className="mt-2 text-[28px] font-bold tracking-[-0.02em] text-[#102a43] sm:text-[38px]"
            >
              {ui.clientsSection.heading}
            </h2>
          </div>

          <Link
            href="/customers"
            className="inline-flex h-12 shrink-0 items-center gap-2 rounded-full border border-[#d4e2f0] bg-white px-7 text-[14px] font-semibold text-[#102a43] transition-all hover:border-[#0fa396] hover:text-[#0a6f66]"
          >
            <span>{ui.clientsSection.cta}</span>
            <ArrowUpRight className="h-4 w-4 text-[#0fa396]" />
          </Link>
        </div>

        {/* Subtle Watermark + 2-Row Smooth Marquee */}
        <div className="relative mt-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center select-none"
          >
            <span className="text-[84px] font-black tracking-[0.08em] text-[#eef4fa] sm:text-[136px]">
              CROSSNOW
            </span>
          </div>

          <div className="cn-marquee-wrapper relative z-10 space-y-4 overflow-hidden py-2">
            {/* Row 1 */}
            <div className="cn-marquee-left gap-4">
              {rowOne.map((client) => (
                <ClientCard key={client.name} client={client} />
              ))}
              {rowOne.map((client) => (
                <div key={`dup-1-${client.name}`} aria-hidden="true">
                  <ClientCard client={client} />
                </div>
              ))}
            </div>

            {/* Row 2 */}
            <div className="cn-marquee-right gap-4">
              {rowTwo.map((client) => (
                <ClientCard key={client.name} client={client} />
              ))}
              {rowTwo.map((client) => (
                <div key={`dup-2-${client.name}`} aria-hidden="true">
                  <ClientCard client={client} />
                </div>
              ))}
            </div>
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-20 w-16 bg-gradient-to-r from-white to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-20 w-16 bg-gradient-to-l from-white to-transparent"
          />
        </div>
      </div>
    </section>
  );
}
