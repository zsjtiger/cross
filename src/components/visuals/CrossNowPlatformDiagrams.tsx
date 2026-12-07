"use client";

import React from "react";
import { useLanguage } from "@/components/layout/LanguageContext";

export function PlatformArchitectureDiagram() {
  const { isEn } = useLanguage();

  const devices = isEn
    ? [
        { x: 340, w: 240, title: "Desktop (PC)", sub: "SmartBuilder · Bulk Ops · Reports" },
        { x: 595, w: 240, title: "Tablet", sub: "On-Site Decks · Entry · Sign-off" },
        { x: 850, w: 240, title: "Mobile", sub: "Quick Logs · Alerts · AI Copilot" },
      ]
    : [
        { x: 340, w: 240, title: "PC 桌面端", sub: "SmartBuilder 配置 · 集中处理 · 报表" },
        { x: 595, w: 240, title: "平板端", sub: "现场查阅 · 录入 · 手写签名/PDF" },
        { x: 850, w: 240, title: "手机端", sub: "随手登记 · 未读通知 · AI 助手" },
      ];

  const pageViews = isEn
    ? [
        { x: 340, w: 96, label: "Forms" },
        { x: 446, w: 96, label: "Lists" },
        { x: 552, w: 96, label: "Kanban" },
        { x: 658, w: 96, label: "Calendar" },
        { x: 764, w: 96, label: "Reports" },
      ]
    : [
        { x: 340, w: 96, label: "表单录入" },
        { x: 446, w: 96, label: "列表检索" },
        { x: 552, w: 96, label: "看板跟进" },
        { x: 658, w: 96, label: "日历排期" },
        { x: 764, w: 96, label: "业务报表" },
      ];

  const sbBoxes = isEn
    ? [
        { x: 26, title: "App & Menus", sub: "Navigation & home" },
        { x: 154, title: "Models & Fields", sub: "Relations & rules" },
        { x: 282, title: "Layout & Buttons", sub: "Tabs & AI triggers" },
        { x: 410, title: "Rules & Migrate", sub: "Alerts & export" },
      ]
    : [
        { x: 26, title: "应用与入口", sub: "菜单与默认首页" },
        { x: 154, title: "模型与字段", sub: "关联 · 显示规则" },
        { x: 282, title: "布局与按钮", sub: "页签 · 业务按钮" },
        { x: 410, title: "自动化与迁移", sub: "通知 · 跨环境导入导出" },
      ];

  const aiBoxes = isEn
    ? [
        { x: 586, title: "Role Agents", sub: "Sales / Service / Ops", accent: "#19c8b8" },
        { x: 714, title: "Ontology Calls", sub: "HCP & Call Graph", accent: "#19c8b8" },
        { x: 842, title: "MCP Tools", sub: "Med Docs & Clinic", accent: "#6eb2ff" },
        { x: 970, title: "Structured Brief", sub: "Verify & Auto-fill", accent: "#d98040" },
      ]
    : [
        { x: 586, title: "岗位智能体", sub: "销售/客服/运营配置", accent: "#19c8b8" },
        { x: 714, title: "业务本体调用", sub: "医生/拜访/会议穿透", accent: "#19c8b8" },
        { x: 842, title: "MCP 外部调用", sub: "医学库 · 出诊排班", accent: "#6eb2ff" },
        { x: 970, title: "结构化建议", sub: "可核对与字段回填", accent: "#d98040" },
      ];

  const baseBoxes = isEn
    ? [
        { x: 340, w: 180, title: "Models & Ontology", sub: "Account · Visit · Meeting" },
        { x: 534, w: 180, title: "Master-Detail & UI", sub: "1:N Tasks · Sign · PDF" },
        { x: 728, w: 175, title: "RecordType Engine", sub: "Initial · Follow · Review" },
        { x: 917, w: 175, title: "3-Layer Permissions", sub: "Model · Row · Column" },
      ]
    : [
        { x: 340, w: 180, title: "业务模型与业务本体", sub: "客户 · 拜访 · 会议 · 跟进" },
        { x: 534, w: 180, title: "主表与明细 / 控件", sub: "一对多待办 · 签名 · PDF" },
        { x: 728, w: 175, title: "RecordType 记录类型", sub: "首访 · 跟进 · 售后回访" },
        { x: 917, w: 175, title: "三层权限管控", sub: "模型权限 · 行权限 · 列权限" },
      ];

  return (
    <div className="overflow-hidden rounded-[22px] border border-[#e3ecf5] bg-[#f8fbfe] p-4 sm:p-6 shadow-[0_12px_32px_rgba(23,60,110,0.05)]">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#e3ecf5] pb-3">
        <div>
          <p className="text-[11.5px] font-bold tracking-[0.14em] text-[#0fa396] uppercase">
            CROSSNOW PLATFORM ARCHITECTURE
          </p>
          <h3 className="text-[17px] font-bold text-[#102a43]">
            {isEn
              ? "CrossNow 4-Layer Platform Architecture"
              : "CrossNow 平台四层全景架构图"}
          </h3>
        </div>
        <span className="rounded-full bg-[#eaf4f3] px-3 py-1 text-[12px] font-semibold text-[#0a6f66]">
          {isEn
            ? "One Unified Dataset · Synchronized Permissions & AI"
            : "同一套业务数据 · 统一权限与智能调度"}
        </span>
      </div>

      <svg
        viewBox="0 0 1120 430"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto"
        role="img"
        aria-label={
          isEn
            ? "CrossNow 4-Layer Platform Architecture Diagram"
            : "CrossNow 平台四层全景架构图"
        }
      >
        {/* Layer 1 */}
        <rect x="10" y="10" width="1100" height="78" rx="16" fill="#ffffff" stroke="#d5e4f2" strokeWidth="1.2" />
        <text x="30" y="34" fill="#0a6f66" fontSize="11.5" fontWeight="700" letterSpacing="1">
          {isEn ? "L1 · MULTI-DEVICE ACCESS" : "L1 · 三端统一访问"}
        </text>
        <text x="30" y="56" fill="#526e90" fontSize="11.5">
          {isEn ? "Shared data & permissions adapted per screen" : "共享业务数据与权限 · 页面与控件按终端自适应"}
        </text>

        {devices.map((dev) => (
          <g key={dev.title}>
            <rect x={dev.x} y="22" width={dev.w} height="54" rx="12" fill="#f3f8fd" stroke="#cfe0f0" />
            <text x={dev.x + 16} y="44" fill="#102a43" fontSize="13" fontWeight="700">
              {dev.title}
            </text>
            <text x={dev.x + 16} y="63" fill="#4a6280" fontSize="10.5">
              {dev.sub}
            </text>
          </g>
        ))}

        <path d="M460 88V106M715 88V106M970 88V106" stroke="#0fa396" strokeWidth="1.5" strokeDasharray="3 3" />

        {/* Layer 2 */}
        <rect x="10" y="106" width="1100" height="78" rx="16" fill="#eef4fa" stroke="#cfe0f0" strokeWidth="1.2" />
        <text x="30" y="130" fill="#0a6f66" fontSize="11.5" fontWeight="700" letterSpacing="1">
          {isEn ? "L2 · PAGES & ACTION BUTTONS" : "L2 · 业务页面与交互入口"}
        </text>
        <text x="30" y="152" fill="#526e90" fontSize="11.5">
          {isEn ? "Multi-view pages wired directly to business actions" : "同一套数据以多视图呈现并直连业务动作"}
        </text>

        {pageViews.map((pg) => (
          <g key={pg.label}>
            <rect x={pg.x} y="122" width={pg.w} height="46" rx="10" fill="#ffffff" stroke="#d5e4f2" />
            <text x={pg.x + pg.w / 2} y="150" textAnchor="middle" fill="#102a43" fontSize="12.5" fontWeight="600">
              {pg.label}
            </text>
          </g>
        ))}

        <rect x="872" y="120" width="218" height="50" rx="12" fill="#0a6f66" />
        <text x="981" y="142" textAnchor="middle" fill="#98f2e8" fontSize="10.5" fontWeight="700">
          {isEn ? "ACTION BUTTONS · TRIGGER AI" : "业务按钮 · 办理与调用 AI"}
        </text>
        <text x="981" y="159" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="600">
          {isEn ? "Submit / Visit Prep / Tasks" : "提交拜访 / 生成准备 / 提取待办"}
        </text>

        <path d="M295 184V202M825 184V202" stroke="#0fa396" strokeWidth="1.5" strokeDasharray="3 3" />

        {/* Layer 3 */}
        <rect x="10" y="202" width="540" height="114" rx="18" fill="#ffffff" stroke="#0fa396" strokeWidth="1.5" />
        <rect x="26" y="216" width="196" height="24" rx="12" fill="#eaf4f3" />
        <text x="124" y="232" textAnchor="middle" fill="#0a6f66" fontSize="11" fontWeight="700">
          {isEn ? "SmartBuilder Config Studio" : "SmartBuilder 可视化配置引擎"}
        </text>
        <text x="234" y="232" fill="#4a6280" fontSize="11.5">
          {isEn ? "Admins build & adapt apps visually" : "管理员从零搭建或持续调整应用"}
        </text>

        {sbBoxes.map((box) => (
          <g key={box.title}>
            <rect x={box.x} y="250" width="122" height="52" rx="10" fill="#f3f8fd" stroke="#dce9f5" />
            <text x={box.x + 61} y="272" textAnchor="middle" fill="#102a43" fontSize="12" fontWeight="700">
              {box.title}
            </text>
            <text x={box.x + 61} y="290" textAnchor="middle" fill="#526e90" fontSize="10">
              {box.sub}
            </text>
          </g>
        ))}

        <rect x="570" y="202" width="540" height="114" rx="18" fill="#095454" />
        <rect x="586" y="216" width="170" height="24" rx="12" fill="#19c8b8" fillOpacity="0.22" />
        <text x="671" y="232" textAnchor="middle" fill="#19c8b8" fontSize="11" fontWeight="700">
          {isEn ? "Agentic AI Dual Engine" : "Agentic AI 智能体引擎"}
        </text>
        <text x="768" y="232" fill="#cdeae7" fontSize="11.5">
          {isEn ? "Combine Ontology & MCP per task" : "同一次任务组合业务本体与 MCP 调用"}
        </text>

        {aiBoxes.map((box) => (
          <g key={box.title}>
            <rect
              x={box.x}
              y="250"
              width="122"
              height="52"
              rx="10"
              fill="#ffffff"
              fillOpacity="0.08"
              stroke={box.accent}
              strokeOpacity="0.45"
            />
            <text x={box.x + 61} y="272" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="700">
              {box.title}
            </text>
            <text x={box.x + 61} y="290" textAnchor="middle" fill="#cdeae7" fontSize="10">
              {box.sub}
            </text>
          </g>
        ))}

        <path d="M295 316V334M825 316V334" stroke="#0fa396" strokeWidth="1.5" strokeDasharray="3 3" />

        {/* Layer 4 */}
        <rect x="10" y="334" width="1100" height="84" rx="16" fill="#0c2c3d" />
        <text x="30" y="362" fill="#19c8b8" fontSize="11.5" fontWeight="700" letterSpacing="1">
          {isEn ? "L4 · BUSINESS ONTOLOGY & PERMISSIONS" : "L4 · 统一业务本体与三层安全权限底座"}
        </text>
        <text x="30" y="388" fill="#a8c9d8" fontSize="11.5">
          {isEn ? "Defines object semantics, relations & bounds" : "定义业务对象含义、关系与操作边界"}
        </text>

        {baseBoxes.map((base) => (
          <g key={base.title}>
            <rect x={base.x} y="346" width={base.w} height="60" rx="12" fill="#ffffff" fillOpacity="0.08" stroke="#ffffff" strokeOpacity="0.16" />
            <text x={base.x + base.w / 2} y="371" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="700">
              {base.title}
            </text>
            <text x={base.x + base.w / 2} y="391" textAnchor="middle" fill="#a8d8d4" fontSize="10">
              {base.sub}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

export function OntologyAndPermissionsDiagram() {
  const { isEn } = useLanguage();

  const recordTypes = isEn
    ? [
        { y: 152, tag: "Initial", desc: "Needs & key contacts", color: "#0a6f66" },
        { y: 198, tag: "Follow-up", desc: "Progress & next steps", color: "#2f7fe0" },
        { y: 244, tag: "Review", desc: "Feedback & open issues", color: "#d98040" },
      ]
    : [
        { y: 152, tag: "首次拜访", desc: "记录客户需求与关键联系人", color: "#0a6f66" },
        { y: 198, tag: "项目跟进", desc: "记录项目进展与下一步计划", color: "#2f7fe0" },
        { y: 244, tag: "售后回访", desc: "记录使用反馈与待解决问题", color: "#d98040" },
      ];

  const followUps = isEn
    ? [
        { y: 206, title: "Follow-up Row #1", meta: "Task · Owner · Deadline" },
        { y: 252, title: "Follow-up Row #2", meta: "Task · Owner · Deadline" },
      ]
    : [
        { y: 206, title: "跟进事项明细 #1", meta: "内容 · 负责人 · 截止日期" },
        { y: 252, title: "跟进事项明细 #2", meta: "内容 · 负责人 · 截止日期" },
      ];

  const modelOps = isEn
    ? [
        { x: 256, label: "View", on: true },
        { x: 322, label: "Create", on: true },
        { x: 388, label: "Edit", on: true },
        { x: 454, label: "Delete", on: false },
      ]
    : [
        { x: 256, label: "查看", on: true },
        { x: 322, label: "新建", on: true },
        { x: 388, label: "修改", on: true },
        { x: 454, label: "删除", on: false },
      ];

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      {/* Left: Business Ontology + Master/Detail + RecordType */}
      <div className="rounded-[20px] border border-[#e3ecf5] bg-white p-5 sm:p-6 shadow-[0_10px_28px_rgba(23,60,110,0.05)]">
        <div className="mb-3 flex items-center justify-between border-b border-[#edf3fa] pb-3">
          <div>
            <span className="text-[11px] font-bold tracking-wider text-[#0fa396] uppercase">
              ONTOLOGY &amp; RECORDTYPE
            </span>
            <h4 className="text-[16px] font-bold text-[#102a43]">
              {isEn
                ? "Business Ontology, Master-Detail & RecordType"
                : "业务本体关联、主表明细与记录类型结构"}
            </h4>
          </div>
        </div>

        <svg
          viewBox="0 0 540 315"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto"
          role="img"
          aria-label="Business Ontology & RecordType Diagram"
        >
          <rect x="170" y="10" width="200" height="54" rx="14" fill="#095454" />
          <text x="270" y="34" textAnchor="middle" fill="#ffffff" fontSize="14.5" fontWeight="700">
            {isEn ? "Account (Customer)" : "客户（Account）"}
          </text>
          <text x="270" y="52" textAnchor="middle" fill="#98f2e8" fontSize="10.5">
            {isEn ? "Core Business Ontology Hub" : "核心业务本体 · 统一关联入口"}
          </text>

          <path d="M235 64V88H126V110" stroke="#0fa396" strokeWidth="1.8" />
          <path d="M305 64V88H408V110" stroke="#2f7fe0" strokeWidth="1.8" />
          <text x="172" y="83" textAnchor="middle" fill="#0a6f66" fontSize="10.5" fontWeight="600">
            {isEn ? "1 : N Link" : "1 : N 关联"}
          </text>
          <text x="366" y="83" textAnchor="middle" fill="#2f7fe0" fontSize="10.5" fontWeight="600">
            {isEn ? "1 : N Link" : "1 : N 关联"}
          </text>

          <rect x="12" y="110" width="244" height="194" rx="16" fill="#f3f8fd" stroke="#cfe0f0" />
          <text x="26" y="136" fill="#102a43" fontSize="14" fontWeight="700">
            {isEn ? "Visit" : "拜访（Visit）"}
          </text>
          <text x="242" y="136" textAnchor="end" fill="#0a6f66" fontSize="10.5" fontWeight="600">
            {isEn ? "Tailored by RecordType" : "按 RecordType 动态呈现"}
          </text>

          {recordTypes.map((rt) => (
            <g key={rt.tag}>
              <rect x="26" y={rt.y} width="216" height="38" rx="10" fill="#ffffff" stroke="#e3ecf5" />
              <rect x="34" y={rt.y + 8} width="64" height="22" rx="11" fill={rt.color} fillOpacity="0.12" />
              <text x="66" y={rt.y + 23} textAnchor="middle" fill={rt.color} fontSize="10.5" fontWeight="700">
                {rt.tag}
              </text>
              <text x="106" y={rt.y + 23} fill="#4a6280" fontSize="10.5">
                {rt.desc}
              </text>
            </g>
          ))}

          <rect x="278" y="110" width="250" height="194" rx="16" fill="#f3f8fd" stroke="#cfe0f0" />
          <text x="294" y="136" fill="#102a43" fontSize="14" fontWeight="700">
            {isEn ? "Meeting (Master Record)" : "会议（Meeting 主表）"}
          </text>
          <rect x="294" y="150" width="218" height="36" rx="10" fill="#ffffff" stroke="#dce8f4" />
          <text x="308" y="172" fill="#33475e" fontSize="11" fontWeight="600">
            {isEn ? "Topic · Time · Summary · Files" : "会议主题 · 时间 · 纪要摘要 · 附件"}
          </text>

          <path d="M403 186V204" stroke="#2f7fe0" strokeWidth="1.6" />
          <text x="415" y="199" fill="#2f7fe0" fontSize="10" fontWeight="700">
            {isEn ? "Spawns 1..N rows" : "产生多条明细"}
          </text>

          {followUps.map((item) => (
            <g key={item.title}>
              <rect x="294" y={item.y} width="218" height="38" rx="10" fill="#ffffff" stroke="#2f7fe0" strokeOpacity="0.45" />
              <circle cx="310" cy={item.y + 19} r="4" fill="#2f7fe0" />
              <text x="322" y={item.y + 17} fill="#102a43" fontSize="11.5" fontWeight="700">
                {item.title}
              </text>
              <text x="322" y={item.y + 31} fill="#526e90" fontSize="10">
                {item.meta}
              </text>
            </g>
          ))}
        </svg>
      </div>

      {/* Right: 3-Layer Permissions Matrix */}
      <div className="rounded-[20px] border border-[#e3ecf5] bg-white p-5 sm:p-6 shadow-[0_10px_28px_rgba(23,60,110,0.05)]">
        <div className="mb-3 flex items-center justify-between border-b border-[#edf3fa] pb-3">
          <div>
            <span className="text-[11px] font-bold tracking-wider text-[#0fa396] uppercase">
              THREE-LAYER ACCESS CONTROL
            </span>
            <h4 className="text-[16px] font-bold text-[#102a43]">
              {isEn
                ? "Model, Row & Column Permission Governance"
                : "模型权限、行权限与列权限精细隔离机制"}
            </h4>
          </div>
        </div>

        <svg
          viewBox="0 0 540 315"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto"
          role="img"
          aria-label="Model Row and Column Permissions Diagram"
        >
          <rect x="12" y="10" width="516" height="82" rx="14" fill="#f3f8fd" stroke="#cfe0f0" />
          <rect x="26" y="24" width="122" height="24" rx="12" fill="#095454" />
          <text x="87" y="40" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="700">
            {isEn ? "1. Model Level" : "1. 模型权限"}
          </text>
          <text x="26" y="70" fill="#4a6280" fontSize="11">
            {isEn ? "View / Create / Edit / Delete objects" : "控制对象级查看 / 新建 / 修改 / 删除"}
          </text>
          {modelOps.map((op) => (
            <g key={op.label}>
              <rect
                x={op.x}
                y="26"
                width="58"
                height="48"
                rx="10"
                fill={op.on ? "#ffffff" : "#eef4fa"}
                stroke={op.on ? "#0fa396" : "#d5e4f2"}
              />
              <text x={op.x + 29} y="48" textAnchor="middle" fill="#102a43" fontSize="11.5" fontWeight="700">
                {op.label}
              </text>
              <text
                x={op.x + 29}
                y="64"
                textAnchor="middle"
                fill={op.on ? "#0a6f66" : "#8ba1b8"}
                fontSize="10"
                fontWeight="600"
              >
                {op.on ? (isEn ? "Allow" : "允许") : (isEn ? "Scoped" : "受控")}
              </text>
            </g>
          ))}

          <rect x="12" y="106" width="516" height="92" rx="14" fill="#f3f8fd" stroke="#cfe0f0" />
          <rect x="26" y="120" width="122" height="24" rx="12" fill="#0a6f66" />
          <text x="87" y="136" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="700">
            {isEn ? "2. Row Level" : "2. 行权限"}
          </text>
          <text x="26" y="168" fill="#4a6280" fontSize="11">
            {isEn ? "Controls which records are visible" : "控制可访问的业务记录范围"}
          </text>

          <rect x="218" y="118" width="144" height="68" rx="12" fill="#ffffff" stroke="#d5e4f2" />
          <text x="232" y="140" fill="#102a43" fontSize="11.5" fontWeight="700">
            {isEn ? "Sales Rep Scope" : "销售人员视角"}
          </text>
          <text x="232" y="160" fill="#0a6f66" fontSize="10.5">
            {isEn ? "Own visit logs only" : "仅查看本人负责拜访"}
          </text>
          <rect x="232" y="168" width="56" height="6" rx="3" fill="#19c8b8" />

          <rect x="372" y="118" width="144" height="68" rx="12" fill="#ffffff" stroke="#0fa396" />
          <text x="386" y="140" fill="#102a43" fontSize="11.5" fontWeight="700">
            {isEn ? "Manager Scope" : "团队主管视角"}
          </text>
          <text x="386" y="160" fill="#2f7fe0" fontSize="10.5">
            {isEn ? "Full team visit logs" : "查看全团队拜访记录"}
          </text>
          <rect x="386" y="168" width="112" height="6" rx="3" fill="#2f7fe0" />

          <rect x="12" y="212" width="516" height="92" rx="14" fill="#0c2c3d" />
          <rect x="26" y="226" width="122" height="24" rx="12" fill="#19c8b8" fillOpacity="0.22" />
          <text x="87" y="242" textAnchor="middle" fill="#19c8b8" fontSize="11" fontWeight="700">
            {isEn ? "3. Column Level" : "3. 列权限"}
          </text>
          <text x="26" y="274" fill="#b7d4e2" fontSize="11">
            {isEn ? "Controls sensitive field access/edit" : "控制敏感字段访问或编辑权限"}
          </text>

          <rect x="218" y="224" width="90" height="68" rx="10" fill="#ffffff" fillOpacity="0.08" stroke="#ffffff" strokeOpacity="0.16" />
          <text x="263" y="250" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="600">
            {isEn ? "Visit Date" : "拜访时间"}
          </text>
          <text x="263" y="272" textAnchor="middle" fill="#98f2e8" fontSize="10">
            {isEn ? "All editable" : "全员可编辑"}
          </text>

          <rect x="318" y="224" width="90" height="68" rx="10" fill="#ffffff" fillOpacity="0.08" stroke="#ffffff" strokeOpacity="0.16" />
          <text x="363" y="250" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="600">
            {isEn ? "Key Contact" : "关键联系人"}
          </text>
          <text x="363" y="272" textAnchor="middle" fill="#98f2e8" fontSize="10">
            {isEn ? "Role scoped" : "按角色读写"}
          </text>

          <rect x="418" y="224" width="98" height="68" rx="10" fill="#d98040" fillOpacity="0.18" stroke="#d98040" strokeOpacity="0.6" />
          <text x="467" y="250" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="700">
            {isEn ? "Pricing Quote" : "商务报价"}
          </text>
          <text x="467" y="272" textAnchor="middle" fill="#ffbe8f" fontSize="9.5" fontWeight="600">
            {isEn ? "Authorized only" : "仅授权人员可见"}
          </text>
        </svg>
      </div>
    </div>
  );
}

export function MultiDeviceSyncDiagram() {
  const { isEn } = useLanguage();

  return (
    <div className="rounded-[20px] border border-[#e3ecf5] bg-white p-5 sm:p-6 shadow-[0_10px_28px_rgba(23,60,110,0.05)]">
      <svg
        viewBox="0 0 1100 260"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto"
        role="img"
        aria-label="PC Tablet and Mobile Shared Data Diagram"
      >
        <g>
          <rect x="20" y="14" width="360" height="164" rx="16" fill="#f3f8fd" stroke="#0a6f66" strokeWidth="1.6" />
          <rect x="34" y="26" width="332" height="22" rx="6" fill="#095454" />
          <text x="48" y="41" fill="#ffffff" fontSize="11" fontWeight="700">
            {isEn ? "Desktop (PC) · SmartBuilder & Bulk Ops" : "PC 桌面端 · SmartBuilder 与集中处理"}
          </text>
          <rect x="34" y="56" width="84" height="108" rx="8" fill="#ffffff" stroke="#d9e7f4" />
          <text x="76" y="76" textAnchor="middle" fill="#0a6f66" fontSize="10" fontWeight="700">
            {isEn ? "App Config" : "应用配置"}
          </text>
          <rect x="44" y="86" width="64" height="8" rx="4" fill="#d9e7f4" />
          <rect x="44" y="102" width="52" height="8" rx="4" fill="#d9e7f4" />
          <rect x="44" y="118" width="60" height="8" rx="4" fill="#19c8b8" />

          <rect x="126" y="56" width="142" height="108" rx="8" fill="#ffffff" stroke="#d9e7f4" />
          <text x="140" y="76" fill="#102a43" fontSize="10" fontWeight="700">
            {isEn ? "List / Kanban / Cal" : "列表 / 看板 / 日历"}
          </text>
          <rect x="140" y="88" width="114" height="24" rx="6" fill="#eef4fa" />
          <rect x="140" y="120" width="114" height="24" rx="6" fill="#eef4fa" />

          <rect x="276" y="56" width="90" height="108" rx="8" fill="#ffffff" stroke="#d9e7f4" />
          <text x="321" y="76" textAnchor="middle" fill="#102a43" fontSize="10" fontWeight="700">
            {isEn ? "Reports" : "业务报表"}
          </text>
          <rect x="290" y="120" width="14" height="32" rx="4" fill="#19c8b8" />
          <rect x="312" y="102" width="14" height="50" rx="4" fill="#0a6f66" />
          <rect x="334" y="90" width="14" height="62" rx="4" fill="#2f7fe0" />
        </g>

        <g>
          <rect x="425" y="20" width="310" height="158" rx="18" fill="#f3f8fd" stroke="#2f7fe0" strokeWidth="1.6" />
          <rect x="439" y="32" width="282" height="22" rx="6" fill="#0c2c3d" />
          <text x="453" y="47" fill="#ffffff" fontSize="11" fontWeight="700">
            {isEn ? "Tablet · On-Site Review & Sign-Off" : "平板端 · 拜访与会议现场协同"}
          </text>
          <rect x="439" y="62" width="136" height="102" rx="10" fill="#ffffff" stroke="#d9e7f4" />
          <text x="453" y="84" fill="#102a43" fontSize="10" fontWeight="700">
            {isEn ? "PDF Preview" : "PDF 资料预览"}
          </text>
          <rect x="453" y="96" width="108" height="52" rx="6" fill="#eef4fa" />
          <text x="507" y="126" textAnchor="middle" fill="#526e90" fontSize="10">
            {isEn ? "Solution Deck" : "方案资料演示"}
          </text>

          <rect x="585" y="62" width="136" height="102" rx="10" fill="#ffffff" stroke="#d9e7f4" />
          <text x="599" y="84" fill="#102a43" fontSize="10" fontWeight="700">
            {isEn ? "Capture & Sign" : "现场录入与签名"}
          </text>
          <rect x="599" y="96" width="108" height="22" rx="6" fill="#eaf4f3" />
          <text x="653" y="111" textAnchor="middle" fill="#0a6f66" fontSize="9.5" fontWeight="600">
            {isEn ? "Verify Follow-ups" : "核对会议待办"}
          </text>
          <path d="M608 144C626 130 644 150 662 136C674 128 686 144 696 138" stroke="#0a6f66" strokeWidth="2" strokeLinecap="round" />
        </g>

        <g>
          <rect x="795" y="14" width="285" height="164" rx="20" fill="#f3f8fd" stroke="#0fa396" strokeWidth="1.6" />
          <rect x="809" y="26" width="257" height="22" rx="6" fill="#0a6f66" />
          <text x="823" y="41" fill="#ffffff" fontSize="11" fontWeight="700">
            {isEn ? "Mobile · Quick Entry & AI Copilot" : "手机端 · 随时登记与 AI 助手"}
          </text>
          <rect x="812" y="58" width="250" height="32" rx="8" fill="#ffffff" stroke="#d9e7f4" />
          <circle cx="828" cy="74" r="5" fill="#d98040" />
          <text x="842" y="78" fill="#102a43" fontSize="10" fontWeight="600">
            {isEn ? "Unread Alert → Open Record Directly" : "未读通知 · 点击链接直达拜访记录"}
          </text>

          <rect x="812" y="98" width="120" height="66" rx="10" fill="#ffffff" stroke="#d9e7f4" />
          <text x="872" y="124" textAnchor="middle" fill="#102a43" fontSize="10.5" fontWeight="700">
            {isEn ? "Log Visit Fast" : "随手登记拜访"}
          </text>
          <text x="872" y="144" textAnchor="middle" fill="#526e90" fontSize="9.5">
            {isEn ? "Update follow-ups" : "即时补充跟进"}
          </text>

          <rect x="942" y="98" width="120" height="66" rx="10" fill="#095454" />
          <text x="1002" y="124" textAnchor="middle" fill="#19c8b8" fontSize="10.5" fontWeight="700">
            {isEn ? "Invoke AI" : "调用 AI 助手"}
          </text>
          <text x="1002" y="144" textAnchor="middle" fill="#ffffff" fontSize="9.5">
            {isEn ? "Generate visit prep" : "生成拜访准备"}
          </text>
        </g>

        <path d="M200 178V200M580 178V200M938 178V200" stroke="#0fa396" strokeWidth="2" />
        <circle cx="200" cy="200" r="4" fill="#0fa396" />
        <circle cx="580" cy="200" r="4" fill="#2f7fe0" />
        <circle cx="938" cy="200" r="4" fill="#0fa396" />

        <rect x="20" y="200" width="1060" height="46" rx="23" fill="#095454" />
        <text x="550" y="228" textAnchor="middle" fill="#ffffff" fontSize="13.5" fontWeight="700">
          {isEn
            ? "One Unified Dataset · Real-Time Model/Row/Column Permissions · Device-Adapted Layouts"
            : "同一套业务数据 · 模型权限 / 行权限 / 列权限实时同步 · 页面与控件按终端自适应"}
        </text>
      </svg>
    </div>
  );
}

export function SmartBuilderStudioDiagram() {
  const { isEn } = useLanguage();

  const controls = isEn
    ? [
        { y: 64, label: "Text / Number / Currency" },
        { y: 102, label: "DateTime / Picklist" },
        { y: 140, label: "Lookup / Rich Text" },
        { y: 178, label: "Files / Image / PDF Preview" },
        { y: 216, label: "Handwritten Signature" },
        { y: 254, label: "RecordType Config" },
      ]
    : [
        { y: 64, label: "文本 / 数字 / 金额" },
        { y: 102, label: "日期时间 / 选项" },
        { y: 140, label: "关联记录 / 富文本" },
        { y: 178, label: "附件 / 图片 / PDF预览" },
        { y: 216, label: "手写签名控件" },
        { y: 254, label: "RecordType 记录类型" },
      ];

  const migrateSteps = isEn
    ? [
        { x: 200, label: "Export SmartBuilder Config" },
        { x: 500, label: "Validate in Sandbox" },
        { x: 780, label: "Promote to Production" },
      ]
    : [
        { x: 200, label: "导出 SmartBuilder 自定义配置" },
        { x: 500, label: "测试环境联调与验证" },
        { x: 780, label: "生产环境平滑上线" },
      ];

  return (
    <div className="rounded-[22px] border border-[#e3ecf5] bg-[#f8fbfe] p-4 sm:p-6 shadow-[0_12px_32px_rgba(23,60,110,0.05)]">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#e3ecf5] pb-3">
        <div>
          <p className="text-[11.5px] font-bold tracking-[0.14em] text-[#0fa396] uppercase">
            SMARTBUILDER VISUAL STUDIO
          </p>
          <h3 className="text-[17px] font-bold text-[#102a43]">
            {isEn
              ? "SmartBuilder Visual App Studio & Environment Migration"
              : "SmartBuilder 可视化应用编排与环境迁移流程"}
          </h3>
        </div>
        <span className="rounded-full bg-[#eaf4f3] px-3 py-1 text-[12px] font-semibold text-[#0a6f66]">
          {isEn
            ? "Build from Scratch · Extend · Migrate"
            : "从零搭建 · 敏捷扩展 · 跨环境迁移"}
        </span>
      </div>

      <svg
        viewBox="0 0 1100 375"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto"
        role="img"
        aria-label="SmartBuilder Visual Studio Diagram"
      >
        {/* Left Panel */}
        <rect x="10" y="10" width="250" height="284" rx="16" fill="#ffffff" stroke="#d5e4f2" />
        <text x="28" y="38" fill="#102a43" fontSize="13" fontWeight="700">
          {isEn ? "1. Models & Controls" : "1. 模型与字段控件库"}
        </text>
        <line x1="28" y1="50" x2="242" y2="50" stroke="#edf3fa" />
        {controls.map((ctrl) => (
          <g key={ctrl.label}>
            <rect x="26" y={ctrl.y} width="218" height="30" rx="8" fill="#f3f8fd" stroke="#dce9f5" />
            <circle cx="42" cy={ctrl.y + 15} r="4" fill="#0fa396" />
            <text x="54" y={ctrl.y + 19} fill="#33475e" fontSize="11" fontWeight="600">
              {ctrl.label}
            </text>
          </g>
        ))}

        {/* Center Canvas */}
        <rect x="276" y="10" width="528" height="284" rx="16" fill="#ffffff" stroke="#0fa396" strokeWidth="1.5" />
        <rect x="292" y="24" width="496" height="34" rx="10" fill="#eef4fa" />
        <text x="308" y="45" fill="#102a43" fontSize="12.5" fontWeight="700">
          {isEn ? "2. Layout Builder · Visit Plan & Meeting" : "2. 页面布局编排 ·「拜访计划 / 会议管理」"}
        </text>
        <text x="774" y="45" textAnchor="end" fill="#0a6f66" fontSize="11" fontWeight="600">
          {isEn ? "Forms · Tabs · Details" : "表单 · 页签 · 明细"}
        </text>

        <rect x="292" y="68" width="242" height="72" rx="10" fill="#f8fbfe" stroke="#dce9f5" />
        <text x="306" y="88" fill="#0a6f66" fontSize="11" fontWeight="700">
          {isEn ? "Master Form Section" : "主表信息分组"}
        </text>
        <text x="306" y="108" fill="#33475e" fontSize="11">
          {isEn ? "Hospital & HCP · Academic Follow-up" : "关联医院/医生 · 记录类型：学术跟进"}
        </text>
        <text x="306" y="126" fill="#526e90" fontSize="10">
          {isEn ? "Visit Time · Target HCP · Topic" : "计划时间 · 拜访医生 · 学术主题"}
        </text>

        <rect x="546" y="68" width="242" height="72" rx="10" fill="#f8fbfe" stroke="#dce9f5" />
        <text x="560" y="88" fill="#2f7fe0" fontSize="11" fontWeight="700">
          {isEn ? "Detail Grid (1:N Follow-ups)" : "明细区域（多条跟进事项）"}
        </text>
        <text x="560" y="108" fill="#33475e" fontSize="11">
          {isEn ? "Task · Assignee · Due Date" : "待办内容 · 负责人 · 截止日期"}
        </text>
        <text x="560" y="126" fill="#526e90" fontSize="10">
          {isEn ? "Custom list columns, search & filters" : "支持按列表展示列、搜索与筛选"}
        </text>

        <rect x="292" y="152" width="496" height="126" rx="12" fill="#095454" />
        <text x="310" y="178" fill="#19c8b8" fontSize="11" fontWeight="700">
          {isEn
            ? "Action Buttons (Trigger Workflows or AI Agents In-Context)"
            : "配置业务按钮（在当前记录直接办理业务或调用智能体）"}
        </text>

        <rect x="310" y="194" width="144" height="42" rx="21" fill="#ffffff" fillOpacity="0.14" stroke="#ffffff" strokeOpacity="0.35" />
        <text x="382" y="219" textAnchor="middle" fill="#ffffff" fontSize="11.5" fontWeight="700">
          {isEn ? "Submit Visit Log" : "提交拜访记录"}
        </text>

        <rect x="468" y="194" width="144" height="42" rx="21" fill="#19c8b8" />
        <text x="540" y="219" textAnchor="middle" fill="#082430" fontSize="11.5" fontWeight="800">
          {isEn ? "Generate Visit Prep" : "生成拜访准备"}
        </text>

        <rect x="626" y="194" width="144" height="42" rx="21" fill="#2f7fe0" />
        <text x="698" y="219" textAnchor="middle" fill="#ffffff" fontSize="11.5" fontWeight="700">
          {isEn ? "Extract Action Items" : "提取会议待办"}
        </text>

        <text x="310" y="262" fill="#b8eae4" fontSize="10.5">
          {isEn
            ? "Bind role agents with Business Ontology & MCP tools directly to form buttons"
            : "支持将岗位智能体与业务本体 / MCP 工具直接绑定至页面按钮"}
        </text>

        {/* Right Panel */}
        <rect x="820" y="10" width="270" height="284" rx="16" fill="#ffffff" stroke="#d5e4f2" />
        <text x="838" y="38" fill="#102a43" fontSize="13" fontWeight="700">
          {isEn ? "3. Rules & Automation" : "3. 规则、自动化与审批"}
        </text>
        <line x1="838" y1="50" x2="1072" y2="50" stroke="#edf3fa" />

        <rect x="836" y="64" width="238" height="64" rx="10" fill="#f3f8fd" stroke="#dce9f5" />
        <text x="850" y="84" fill="#0a6f66" fontSize="11" fontWeight="700">
          {isEn ? "Conditional Field Rules" : "字段规则与显示条件"}
        </text>
        <text x="850" y="104" fill="#33475e" fontSize="10.5">
          {isEn ? "If Follow-up Required = Yes" : "若「需要跟进 = 是」"}
        </text>
        <text x="850" y="120" fill="#526e90" fontSize="10">
          {isEn ? "→ Show Assignee & Deadline" : "→ 显示负责人与截止日期（必填）"}
        </text>

        <rect x="836" y="140" width="238" height="64" rx="10" fill="#f3f8fd" stroke="#dce9f5" />
        <text x="850" y="160" fill="#2f7fe0" fontSize="11" fontWeight="700">
          {isEn ? "Automated Notifications" : "自动化通知规则"}
        </text>
        <text x="850" y="180" fill="#33475e" fontSize="10.5">
          {isEn ? "Trigger on create / field change" : "记录创建或字段变化触发"}
        </text>
        <text x="850" y="196" fill="#526e90" fontSize="10">
          {isEn ? "→ Push alert + deep link" : "→ 推送系统通知与移动端链接"}
        </text>

        <rect x="836" y="216" width="238" height="64" rx="10" fill="#f3f8fd" stroke="#dce9f5" />
        <text x="850" y="236" fill="#102a43" fontSize="11" fontWeight="700">
          {isEn ? "Approval Policies" : "关键操作审批配置"}
        </text>
        <text x="850" y="256" fill="#33475e" fontSize="10.5">
          {isEn ? "Configurable approval gates" : "启用审批模块后按条件流转"}
        </text>
        <text x="850" y="272" fill="#526e90" fontSize="10">
          {isEn ? "→ Balance speed & governance" : "→ 兼顾流程合规与执行效率"}
        </text>

        {/* Bottom Deployment Pipeline */}
        <rect x="10" y="308" width="1080" height="58" rx="14" fill="#eef4fa" stroke="#cfe0f0" />
        <text x="30" y="342" fill="#0a6f66" fontSize="12" fontWeight="700">
          {isEn ? "4. Config Migration:" : "4. 应用配置迁移链路："}
        </text>
        {migrateSteps.map((step, i) => (
          <g key={step.label}>
            <rect x={step.x} y="319" width="246" height="36" rx="18" fill="#ffffff" stroke="#d5e4f2" />
            <text x={step.x + 123} y="341" textAnchor="middle" fill="#102a43" fontSize="11.5" fontWeight="600">
              {step.label}
            </text>
            {i < 2 && (
              <path
                d={`M${step.x + 252} 337H${step.x + 292}`}
                stroke="#0fa396"
                strokeWidth="2"
                strokeLinecap="round"
              />
            )}
          </g>
        ))}
      </svg>
    </div>
  );
}

export function AgenticAiWorkflowDiagram() {
  const { isEn } = useLanguage();

  const ontologyNodes = isEn
    ? [
        { x: 312, title: "Plan → HCP", sub: "Resolve hospital & doc" },
        { x: 452, title: "History & Prefs", sub: "HCP focus & habits" },
        { x: 592, title: "Meetings & Tasks", sub: "Clinical Q&A & tasks" },
      ]
    : [
        { x: 312, title: "拜访计划 → 医生", sub: "锁定目标医院与医生" },
        { x: 452, title: "历史拜访与偏好", sub: "沟通偏好与历史关注" },
        { x: 592, title: "会议纪要与待办", sub: "学术提问与待跟进项" },
      ];

  const mcpNodes = isEn
    ? [
        { x: 312, title: "MCP Router", sub: "Scope & tool auth" },
        { x: 452, title: "Medical Library", sub: "Match clinical papers" },
        { x: 592, title: "Clinic Schedule", sub: "Check HCP visit slots" },
      ]
    : [
        { x: 312, title: "MCP 协议路由", sub: "校验工具权限与上下文" },
        { x: 452, title: "医学资料库检索", sub: "匹配临床文献与资料" },
        { x: 592, title: "日程与排班查询", sub: "核对医生出诊可访时段" },
      ];

  const outputDims = isEn
    ? [
        "Target HCP · Priority doctor & dept",
        "Visit Time · Post-clinic open slot",
        "Materials · Trials & slide deck",
        "HCP Prefs · Style & focus areas",
        "Next Advice · Agenda & follow-up",
        "Evidence · Calls, meetings & docs",
      ]
    : [
        "目标医生 · 需拜访医生与科室定位",
        "拜访时间 · 契合出诊与空闲时段",
        "所需资料 · 临床文献与合规单页",
        "医生偏好 · 沟通习惯与学术关注",
        "下次建议 · 核心议题与行动策略",
        "推荐依据 · 历史拜访/会议/文献",
      ];

  return (
    <div className="rounded-[22px] border border-white/15 bg-[#072633]/75 p-4 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-white/12 pb-3">
        <div>
          <p className="text-[11.5px] font-bold tracking-[0.14em] text-[#19c8b8] uppercase">
            DUAL-ENGINE AGENTIC EXECUTION
          </p>
          <h3 className="text-[17px] font-bold text-white">
            {isEn
              ? "Dual-Engine Agentic AI: Business Ontology + MCP Calls"
              : "Agentic AI 双引擎协同链路：业务本体调用 + MCP 调用"}
          </h3>
        </div>
        <span className="rounded-full bg-[#19c8b8]/15 px-3 py-1 text-[12px] font-semibold text-[#19c8b8]">
          {isEn
            ? "Combine Internal & External Tools · Reviewable Output"
            : "同一次任务组合内外部工具 · 输出可核对建议"}
        </span>
      </div>

      <svg
        viewBox="0 0 1100 350"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto"
        role="img"
        aria-label="Dual-Engine Agentic AI Workflow Diagram"
      >
        {/* Step 01 */}
        <rect x="12" y="88" width="210" height="174" rx="18" fill="#ffffff" fillOpacity="0.08" stroke="#ffffff" strokeOpacity="0.22" />
        <text x="117" y="122" textAnchor="middle" fill="#98f2e8" fontSize="11" fontWeight="700">
          {isEn ? "STEP 01 · TRIGGER" : "STEP 01 · 员工触发"}
        </text>
        <text x="117" y="148" textAnchor="middle" fill="#ffffff" fontSize="14.5" fontWeight="700">
          {isEn ? "HCP Visit Context" : "医生拜访计划上下文"}
        </text>
        <rect x="34" y="168" width="166" height="42" rx="21" fill="#19c8b8" />
        <text x="117" y="194" textAnchor="middle" fill="#082430" fontSize="12" fontWeight="800">
          {isEn ? "Generate Visit Prep" : "「生成拜访准备」"}
        </text>
        <text x="117" y="238" textAnchor="middle" fill="#cdeae7" fontSize="10.5">
          {isEn ? "or 'Extract Meeting Tasks'" : "或「提取会议待办」按钮"}
        </text>

        <path d="M222 162C258 162 258 88 292 88" stroke="#19c8b8" strokeWidth="2" />
        <path d="M222 192C258 192 258 262 292 262" stroke="#6eb2ff" strokeWidth="2" />

        {/* Path A */}
        <rect x="292" y="16" width="440" height="148" rx="18" fill="#095454" fillOpacity="0.85" stroke="#19c8b8" strokeOpacity="0.55" />
        <rect x="312" y="30" width="194" height="24" rx="12" fill="#19c8b8" fillOpacity="0.22" />
        <text x="409" y="46" textAnchor="middle" fill="#19c8b8" fontSize="11" fontWeight="700">
          {isEn ? "Path A · Business Ontology" : "路径 A · 业务本体调用（平台内）"}
        </text>
        <text x="518" y="46" fill="#d7f3ef" fontSize="11">
          {isEn ? "Query relations & records" : "依据对象关系读取或执行授权操作"}
        </text>

        {ontologyNodes.map((node, idx) => (
          <g key={node.title}>
            <rect x={node.x} y="68" width="124" height="78" rx="12" fill="#ffffff" fillOpacity="0.08" stroke="#ffffff" strokeOpacity="0.16" />
            <text x={node.x + 62} y="98" textAnchor="middle" fill="#ffffff" fontSize="11.5" fontWeight="700">
              {node.title}
            </text>
            <text x={node.x + 62} y="122" textAnchor="middle" fill="#98f2e8" fontSize="10">
              {node.sub}
            </text>
            {idx < 2 && (
              <path d={`M${node.x + 124} 107H${node.x + 140}`} stroke="#19c8b8" strokeWidth="1.6" />
            )}
          </g>
        ))}

        {/* Path B */}
        <rect x="292" y="186" width="440" height="148" rx="18" fill="#0c2c3d" fillOpacity="0.95" stroke="#2f7fe0" strokeOpacity="0.6" />
        <rect x="312" y="200" width="194" height="24" rx="12" fill="#2f7fe0" fillOpacity="0.24" />
        <text x="409" y="216" textAnchor="middle" fill="#8bc2ff" fontSize="11" fontWeight="700">
          {isEn ? "Path B · External MCP Calls" : "路径 B · MCP 调用（外部工具）"}
        </text>
        <text x="518" y="216" fill="#cfe2f7" fontSize="11">
          {isEn ? "Scoped by tool auth policy" : "取决于已配置工具与授权范围"}
        </text>

        {mcpNodes.map((node, idx) => (
          <g key={node.title}>
            <rect x={node.x} y="238" width="124" height="78" rx="12" fill="#ffffff" fillOpacity="0.07" stroke="#ffffff" strokeOpacity="0.16" />
            <text x={node.x + 62} y="268" textAnchor="middle" fill="#ffffff" fontSize="11.5" fontWeight="700">
              {node.title}
            </text>
            <text x={node.x + 62} y="292" textAnchor="middle" fill="#9bc7ff" fontSize="10">
              {node.sub}
            </text>
            {idx < 2 && (
              <path d={`M${node.x + 124} 277H${node.x + 140}`} stroke="#6eb2ff" strokeWidth="1.6" />
            )}
          </g>
        ))}

        <path d="M732 88C768 88 768 158 802 158" stroke="#19c8b8" strokeWidth="2" />
        <path d="M732 262C768 262 768 192 802 192" stroke="#6eb2ff" strokeWidth="2" />

        {/* Step 03 */}
        <rect x="802" y="28" width="286" height="294" rx="18" fill="#ffffff" fillOpacity="0.1" stroke="#19c8b8" strokeOpacity="0.65" />
        <text x="945" y="56" textAnchor="middle" fill="#19c8b8" fontSize="11" fontWeight="700">
          {isEn ? "STEP 03 · SYNTHESIS" : "STEP 03 · 综合输出"}
        </text>
        <text x="945" y="78" textAnchor="middle" fill="#ffffff" fontSize="15" fontWeight="700">
          {isEn ? "6-Dimension Brief" : "多维结构化推荐清单"}
        </text>

        {outputDims.map((dim, idx) => (
          <g key={dim}>
            <rect x="822" y={94 + idx * 31} width="246" height="24" rx="7" fill="#06212c" fillOpacity="0.82" stroke="#ffffff" strokeOpacity="0.14" />
            <circle cx="836" cy={106 + idx * 31} r="3.5" fill={idx === 5 ? "#d98040" : "#19c8b8"} />
            <text x="848" y={110 + idx * 31} fill="#e8f6f5" fontSize="10.5" fontWeight="600">
              {dim}
            </text>
          </g>
        ))}

        <text x="945" y="302" textAnchor="middle" fill="#98f2e8" fontSize="10.5" fontWeight="600">
          {isEn
            ? "Checklist or field auto-fill · Human edit"
            : "展示为清单或填入业务字段 · 人工核对编辑"}
        </text>
      </svg>
    </div>
  );
}
