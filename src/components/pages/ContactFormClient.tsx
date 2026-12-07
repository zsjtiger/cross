"use client";

import React, { useState } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { useSiteContent } from "@/data/i18n";

export function ContactFormClient() {
  const { ui, isEn } = useSiteContent();
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [phoneOrEmail, setPhoneOrEmail] = useState("");
  const [topicOverride, setTopicOverride] = useState("");
  const [notes, setNotes] = useState("");
  const [sent, setSent] = useState(false);

  const selectedTopic = topicOverride || ui.modals.topicOptions[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !company.trim() || !phoneOrEmail.trim()) return;
    setSent(true);
  };

  if (sent) {
    return (
      <div className="flex h-full flex-col items-center justify-center rounded-[24px] border border-[#e3ecf5] bg-white p-8 text-center shadow-[0_12px_36px_rgba(23,60,110,0.06)]">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#eaf4f3] text-[#0a6f66]">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <h2 className="mt-4 text-[22px] font-bold text-[#102a43]">
          {ui.contactPage.successTitle}
        </h2>
        <p className="mt-2.5 max-w-[440px] text-[14.5px] leading-[1.75] text-[#4a6280]">
          {isEn ? (
            <>
              Thank you, <span className="font-semibold text-[#102a43]">{name}</span>{" "}
              ({company}). A CrossNow specialist will reach out via{" "}
              <span className="font-semibold text-[#0a6f66]">{phoneOrEmail}</span>{" "}
              regarding &ldquo;{selectedTopic}&rdquo;.
            </>
          ) : (
            <>
              感谢 <span className="font-semibold text-[#102a43]">{company}</span> 的{" "}
              <span className="font-semibold text-[#102a43]">{name}</span>，踏雪科技顾问将在 1 个工作日内通过{" "}
              <span className="font-semibold text-[#0a6f66]">{phoneOrEmail}</span> 与您对接「{selectedTopic}」。
            </>
          )}
        </p>
        <button
          type="button"
          onClick={() => {
            setSent(false);
            setName("");
            setCompany("");
            setPhoneOrEmail("");
            setNotes("");
          }}
          className="mt-6 inline-flex h-11 items-center rounded-full bg-[#0a6f66] px-7 text-[14px] font-semibold text-white hover:bg-[#095454] cursor-pointer"
        >
          {ui.contactPage.successBtn}
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-[24px] border border-[#e3ecf5] bg-white p-7 shadow-[0_12px_36px_rgba(23,60,110,0.06)] md:p-9"
    >
      <div>
        <h2 className="text-[22px] font-bold text-[#102a43]">
          {ui.contactPage.formTitle}
        </h2>
        <p className="mt-1 text-[14px] text-[#4a6280]">
          {ui.contactPage.formDesc}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-[13px] font-semibold text-[#33475e]">
            {ui.modals.labelName}
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={ui.modals.phName}
            className="w-full rounded-xl border border-[#e3ecf5] bg-[#f8fbfe] px-4 py-3 text-[14px] text-[#102a43] outline-none focus:border-[#0fa396] focus:bg-white"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-[13px] font-semibold text-[#33475e]">
            {ui.modals.labelCompany}
          </label>
          <input
            type="text"
            required
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder={ui.modals.phCompany}
            className="w-full rounded-xl border border-[#e3ecf5] bg-[#f8fbfe] px-4 py-3 text-[14px] text-[#102a43] outline-none focus:border-[#0fa396] focus:bg-white"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-[13px] font-semibold text-[#33475e]">
            {ui.modals.labelContact}
          </label>
          <input
            type="text"
            required
            value={phoneOrEmail}
            onChange={(e) => setPhoneOrEmail(e.target.value)}
            placeholder={ui.modals.phContact}
            className="w-full rounded-xl border border-[#e3ecf5] bg-[#f8fbfe] px-4 py-3 text-[14px] text-[#102a43] outline-none focus:border-[#0fa396] focus:bg-white"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-[13px] font-semibold text-[#33475e]">
            {ui.modals.labelTopic}
          </label>
          <select
            value={selectedTopic}
            onChange={(e) => setTopicOverride(e.target.value)}
            className="w-full rounded-xl border border-[#e3ecf5] bg-[#f8fbfe] px-4 py-3 text-[14px] text-[#102a43] outline-none focus:border-[#0fa396] focus:bg-white"
          >
            {ui.modals.topicOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-[13px] font-semibold text-[#33475e]">
          {ui.modals.labelNotes}
        </label>
        <textarea
          rows={4}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder={ui.modals.phNotes}
          className="w-full resize-none rounded-xl border border-[#e3ecf5] bg-[#f8fbfe] px-4 py-3 text-[14px] text-[#102a43] outline-none focus:border-[#0fa396] focus:bg-white"
        />
      </div>

      <button
        type="submit"
        className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#0a6f66] text-[15px] font-semibold text-white shadow-[0_10px_26px_rgba(10,111,102,0.24)] transition-all hover:bg-[#095454] cursor-pointer"
      >
        <span>{ui.contactPage.submitBtn}</span>
        <ArrowUpRight className="h-4 w-4" />
      </button>
    </form>
  );
}
