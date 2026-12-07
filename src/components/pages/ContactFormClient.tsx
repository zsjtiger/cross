"use client";

import React, { useState } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";

export function ContactFormClient() {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [phoneOrEmail, setPhoneOrEmail] = useState("");
  const [topic, setTopic] = useState("卓盈 Zoyine CRM 产品演示");
  const [notes, setNotes] = useState("");
  const [sent, setSent] = useState(false);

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
          您的预约与咨询信息已提交
        </h2>
        <p className="mt-2.5 max-w-[440px] text-[14.5px] leading-[1.75] text-[#4a6280]">
          感谢 <span className="font-semibold text-[#102a43]">{company}</span> 的{" "}
          <span className="font-semibold text-[#102a43]">{name}</span>，踏雪科技顾问将在 1 个工作日内通过{" "}
          <span className="font-semibold text-[#0a6f66]">{phoneOrEmail}</span> 与您对接「{topic}」。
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
          提交新的咨询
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
          在线预约产品演示与方案咨询
        </h2>
        <p className="mt-1 text-[14px] text-[#4a6280]">
          填写您的企业信息与关注方向，我们将安排行业资深产品专家为您一对一演示。
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-[13px] font-semibold text-[#33475e]">
            您的姓名 *
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="请输入姓名"
            className="w-full rounded-xl border border-[#e3ecf5] bg-[#f8fbfe] px-4 py-3 text-[14px] text-[#102a43] outline-none focus:border-[#0fa396] focus:bg-white"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-[13px] font-semibold text-[#33475e]">
            所在药企 / 机构名称 *
          </label>
          <input
            type="text"
            required
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="请输入企业全称"
            className="w-full rounded-xl border border-[#e3ecf5] bg-[#f8fbfe] px-4 py-3 text-[14px] text-[#102a43] outline-none focus:border-[#0fa396] focus:bg-white"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-[13px] font-semibold text-[#33475e]">
            联系电话 / 企业邮箱 *
          </label>
          <input
            type="text"
            required
            value={phoneOrEmail}
            onChange={(e) => setPhoneOrEmail(e.target.value)}
            placeholder="手机号码或公司邮箱"
            className="w-full rounded-xl border border-[#e3ecf5] bg-[#f8fbfe] px-4 py-3 text-[14px] text-[#102a43] outline-none focus:border-[#0fa396] focus:bg-white"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-[13px] font-semibold text-[#33475e]">
            期望了解的产品或方案
          </label>
          <select
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="w-full rounded-xl border border-[#e3ecf5] bg-[#f8fbfe] px-4 py-3 text-[14px] text-[#102a43] outline-none focus:border-[#0fa396] focus:bg-white"
          >
            <option value="卓盈 Zoyine CRM 产品演示">卓盈 Zoyine CRM 产品演示</option>
            <option value="CrossNow AI 智能体套件">CrossNow AI 智能体套件</option>
            <option value="市场准入与进院管理系统">市场准入与进院管理系统</option>
            <option value="主数据服务与 BI 大屏方案">主数据服务与 BI 大屏方案</option>
            <option value="开放 API 与企微/钉钉/飞书集成">开放 API 与企微/钉钉/飞书集成</option>
          </select>
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-[13px] font-semibold text-[#33475e]">
          需求说明（选填）
        </label>
        <textarea
          rows={4}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="请简述您当前关注的管线类型、团队规模或数字化痛点..."
          className="w-full resize-none rounded-xl border border-[#e3ecf5] bg-[#f8fbfe] px-4 py-3 text-[14px] text-[#102a43] outline-none focus:border-[#0fa396] focus:bg-white"
        />
      </div>

      <button
        type="submit"
        className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#0a6f66] text-[15px] font-semibold text-white shadow-[0_10px_26px_rgba(10,111,102,0.24)] transition-all hover:bg-[#095454] cursor-pointer"
      >
        <span>提交预约咨询</span>
        <ArrowUpRight className="h-4 w-4" />
      </button>
    </form>
  );
}
