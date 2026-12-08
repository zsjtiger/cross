"use client";

import React from "react";
import { useLanguage } from "@/components/layout/LanguageContext";

export function JanusArchitectureDiagram() {
  const { isEn } = useLanguage();

  const callers = isEn
    ? [
        { y: 60, title: "Coding Agents", sub: "Claude Code · Cursor" },
        { y: 158, title: "Chat Assistants", sub: "ChatGPT · Internal Bots" },
        { y: 256, title: "MCP Clients & Apps", sub: "CReport App · MCP Hosts" },
      ]
    : [
        { y: 60, title: "编码代理", sub: "Claude Code · Cursor" },
        { y: 158, title: "聊天助手", sub: "ChatGPT · 内部助手" },
        { y: 256, title: "MCP 客户端与应用", sub: "CReport 应用 · MCP 宿主" },
      ];

  const contextNodes = isEn
    ? [
        { x: 294, title: "Ontology (MDL)", sub: "Models · Rels · Terms", stroke: "#2f7fe0", fill: "#f4f8fe", subColor: "#4a6280" },
        { x: 440, title: "Knowledge", sub: "Rules · Enums · SQL", stroke: "#0fa396", fill: "#f2fbf9", subColor: "#0a6f66" },
        { x: 586, title: "Memory", sub: "Recall NL → SQL", stroke: "#0fa396", fill: "#f2fbf9", subColor: "#0a6f66" },
        { x: 732, title: "Governed Exec", sub: "Certified · Lineage", stroke: "#0a6f66", fill: "#eaf4f3", subColor: "#0a6f66" },
      ]
    : [
        { x: 294, title: "本体（MDL）", sub: "模型 · 关系 · 术语", stroke: "#2f7fe0", fill: "#f4f8fe", subColor: "#4a6280" },
        { x: 440, title: "知识", sub: "规则 · 枚举 · SQL 属性", stroke: "#0fa396", fill: "#f2fbf9", subColor: "#0a6f66" },
        { x: 586, title: "记忆", sub: "召回 NL → SQL", stroke: "#0fa396", fill: "#f2fbf9", subColor: "#0a6f66" },
        { x: 732, title: "受治理的执行", sub: "认证模型 · 溯源", stroke: "#0a6f66", fill: "#eaf4f3", subColor: "#0a6f66" },
      ];

  const govChain = isEn
    ? [
        { x: 310, title: "Token", sub: "Bearer" },
        { x: 420, title: "Role", sub: "janus_access.yml" },
        { x: 530, title: "Overrides", sub: "Allow-list" },
        { x: 640, title: "Model Rules", sub: "RLAC + CLAC" },
        { x: 750, title: "Audit", sub: "Every Call" },
      ]
    : [
        { x: 310, title: "令牌", sub: "Bearer" },
        { x: 420, title: "角色", sub: "janus_access.yml" },
        { x: 530, title: "覆盖", sub: "允许列表" },
        { x: 640, title: "模型规则", sub: "RLAC 行 · CLAC 列" },
        { x: 750, title: "审计", sub: "每次调用" },
      ];

  const auxCards = isEn
    ? [
        { x: 16, w: 250, title: "Review & Apply", sub: "Agent proposes · Human approves", stroke: "#d98040", fill: "#fffcf7", dashed: false, dot: "#d98040" },
        { x: 296, w: 260, title: "Drafts draft/", sub: "Inferred FKs · Terms · Attrs", stroke: "#d98040", fill: "#fffcf7", dashed: false, dot: "#d98040" },
        { x: 586, w: 260, title: "Embedding Model", sub: "Frozen · Optional", stroke: "#64748b", fill: "#f8fafc", dashed: true, dot: "#64748b" },
        { x: 876, w: 268, title: "Chat Model", sub: "Frozen · Optional", stroke: "#64748b", fill: "#f8fafc", dashed: true, dot: "#64748b" },
      ]
    : [
        { x: 16, w: 250, title: "审核与应用", sub: "代理提议 · 人工批准", stroke: "#d98040", fill: "#fffcf7", dashed: false, dot: "#d98040" },
        { x: 296, w: 260, title: "草稿 draft/", sub: "推断的外键 · 术语 · 属性", stroke: "#d98040", fill: "#fffcf7", dashed: false, dot: "#d98040" },
        { x: 586, w: 260, title: "嵌入模型", sub: "冻结 · 可选", stroke: "#64748b", fill: "#f8fafc", dashed: true, dot: "#64748b" },
        { x: 876, w: 268, title: "聊天模型", sub: "冻结 · 可选", stroke: "#64748b", fill: "#f8fafc", dashed: true, dot: "#64748b" },
      ];

  const legendItems = isEn
    ? [
        { x: 64, label: "Query & Data Flow", color: "#2f7fe0" },
        { x: 224, label: "Access Decision", color: "#0a6f66" },
        { x: 374, label: "Human Review", color: "#d98040" },
        { x: 518, label: "Execution & Data", color: "#0fa396" },
        { x: 678, label: "Optional Frozen Model", color: "#64748b" },
        { x: 862, label: "Denied Calls", color: "#c93b3b" },
      ]
    : [
        { x: 64, label: "查询与数据流", color: "#2f7fe0" },
        { x: 184, label: "访问决策", color: "#0a6f66" },
        { x: 288, label: "人工审核", color: "#d98040" },
        { x: 392, label: "执行与数据", color: "#0fa396" },
        { x: 498, label: "可选的冻结模型", color: "#64748b" },
        { x: 638, label: "被拒绝的调用", color: "#c93b3b" },
      ];

  return (
    <div className="overflow-hidden rounded-[22px] border border-[#e3ecf5] bg-[#f8fbfe] p-4 sm:p-6 shadow-[0_12px_32px_rgba(23,60,110,0.05)]">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#e3ecf5] pb-3">
        <div>
          <p className="text-[11.5px] font-bold tracking-[0.14em] text-[#0fa396] uppercase">
            {isEn ? "FIG 1 · JANUS ARCHITECTURE" : "图 1 · JANUS 架构"}
          </p>
          <h3 className="text-[17px] font-bold text-[#102a43]">
            {isEn
              ? "Governed Execution Path: From Question to Data"
              : "从提问到数据的受控路径"}
          </h3>
        </div>
        <span className="rounded-full bg-[#eaf4f3] px-3 py-1 text-[12px] font-semibold text-[#0a6f66]">
          {isEn
            ? "Versioned Semantic Layer · Deterministic RLAC/CLAC"
            : "统一语义层 · 系统级 RLAC/CLAC 权限校验"}
        </span>
      </div>

      <div className="overflow-x-auto">
        <svg
          viewBox="0 0 1160 660"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full min-w-[780px] h-auto"
          role="img"
          aria-label={
            isEn
              ? "Janus Architecture Governed Path Diagram"
              : "Janus 架构：从提问到数据的受控路径图"
          }
        >
          <defs>
            <marker id="arrowBlue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#2f7fe0" />
            </marker>
            <marker id="arrowTeal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#0a6f66" />
            </marker>
            <marker id="arrowEmerald" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#0fa396" />
            </marker>
          </defs>

          {/* LEFT COLUMN: CALLERS */}
          <rect x="16" y="28" width="230" height="350" rx="18" fill="#ffffff" stroke="#dce9f5" strokeWidth="1.2" />
          <rect x="81" y="14" width="100" height="26" rx="13" fill="#2f7fe0" />
          <text x="131" y="31" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="700">
            {isEn ? "Callers" : "调用方"}
          </text>

          {callers.map((item) => (
            <g key={item.title}>
              <rect x="32" y={item.y} width="198" height="82" rx="12" fill="#f8fbfe" stroke="#2f7fe0" strokeOpacity="0.65" strokeWidth="1.2" />
              <circle cx="48" cy={item.y + 29} r="4.5" fill="#2f7fe0" />
              <text x="60" y={item.y + 33} fill="#102a43" fontSize="13.5" fontWeight="700">
                {item.title}
              </text>
              <text x="48" y={item.y + 56} fill="#526e90" fontSize="11">
                {item.sub}
              </text>
            </g>
          ))}

          {/* Arrow Left Column -> Center */}
          <path d="M246 202H272" stroke="#2f7fe0" strokeWidth="2.2" markerEnd="url(#arrowBlue)" />

          {/* CENTER COLUMN: OPEN CONTEXT LAYER */}
          <rect x="276" y="28" width="608" height="350" rx="18" fill="#fffdf8" stroke="#d98040" strokeWidth="1.4" strokeDasharray="5 4" />
          <rect x="502" y="14" width="156" height="26" rx="13" fill="#d98040" />
          <text x="580" y="31" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="700">
            {isEn ? "Open Context Layer" : "开放上下文层"}
          </text>

          <text x="296" y="56" fill="#526e90" fontSize="11" fontWeight="600">
            {isEn
              ? "Core semantic project — fully reviewable and version-controlled"
              : "本项目的核心，全部可审阅、可版本管理"}
          </text>

          {/* 4 Context Cards */}
          {contextNodes.map((node) => (
            <g key={node.title}>
              <rect x={node.x} y="68" width="132" height="74" rx="12" fill={node.fill} stroke={node.stroke} strokeWidth="1.3" />
              <circle cx={node.x + 15} cy="93" r="4" fill={node.stroke} />
              <text x={node.x + 25} y="97" fill="#102a43" fontSize="12" fontWeight="700">
                {node.title}
              </text>
              <text x={node.x + 15} y="121" fill={node.subColor} fontSize="10.2" fontWeight="500">
                {node.sub}
              </text>
            </g>
          ))}

          {/* Governance & Access Box (CrossNow Deep Teal — zero purple) */}
          <rect x="294" y="158" width="570" height="204" rx="14" fill="#edf7f6" stroke="#0a6f66" strokeWidth="1.4" />
          <text x="312" y="182" fill="#0a6f66" fontSize="12" fontWeight="700">
            {isEn
              ? "Access Roles · Server-Defined & Token-Bound"
              : "访问角色 · 服务端定义，绑定令牌"}
          </text>

          {govChain.map((step, idx) => (
            <g key={step.title}>
              <rect x={step.x} y="198" width="100" height="86" rx="11" fill="#ffffff" stroke="#0a6f66" strokeOpacity="0.65" strokeWidth="1.2" />
              <text x={step.x + 50} y="229" textAnchor="middle" fill="#102a43" fontSize="12" fontWeight="700">
                {step.title}
              </text>
              <text x={step.x + 50} y="256" textAnchor="middle" fill="#4a6280" fontSize="9.8" fontWeight="600">
                {step.sub}
              </text>
              {idx < 4 && (
                <path
                  d={`M${step.x + 100} 241H${step.x + 109}`}
                  stroke="#0a6f66"
                  strokeWidth="1.6"
                  markerEnd="url(#arrowTeal)"
                />
              )}
            </g>
          ))}

          <text x="312" y="316" fill="#33475e" fontSize="11" fontWeight="500">
            {isEn
              ? "Roles resolve server-side; request overrides are allow-list bounded; fixed values always win."
              : "角色取值来自服务端，请求只能覆盖允许列表；固定值优先。"}
          </text>
          <text x="312" y="340" fill="#c93b3b" fontSize="11" fontWeight="700">
            {isEn
              ? "Denied calls are equally written into the audit log."
              : "被拒绝的调用同样写入审计。"}
          </text>

          {/* RIGHT COLUMN: DATA & AUDIT */}
          <rect x="914" y="28" width="230" height="350" rx="18" fill="#ffffff" stroke="#dce9f5" strokeWidth="1.2" />
          <rect x="974" y="14" width="110" height="26" rx="13" fill="#0fa396" />
          <text x="1029" y="31" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="700">
            {isEn ? "Data" : "数据"}
          </text>

          {/* Data Warehouses & DBs Card */}
          <rect x="930" y="62" width="198" height="84" rx="12" fill="#f2fbf9" stroke="#0fa396" strokeWidth="1.3" />
          <circle cx="946" cy="91" r="4.5" fill="#0fa396" />
          <text x="958" y="95" fill="#102a43" fontSize="13.5" fontWeight="700">
            {isEn ? "Warehouses & DBs" : "数据仓库与数据库"}
          </text>
          <text x="946" y="119" fill="#0a6f66" fontSize="10.5" fontWeight="500">
            {isEn ? "Data stays in place, zero copy" : "数据留在原处，不复制"}
          </text>

          {/* Audit Files Card */}
          <rect x="930" y="196" width="198" height="84" rx="12" fill="#edf7f6" stroke="#0a6f66" strokeWidth="1.3" />
          <circle cx="946" cy="225" r="4.5" fill="#0a6f66" />
          <text x="958" y="229" fill="#102a43" fontSize="13.5" fontWeight="700">
            {isEn ? "Audit Files" : "审计文件"}
          </text>
          <text x="946" y="253" fill="#4a6280" fontSize="10" fontWeight="500">
            {isEn ? "Token · Role · Lineage · SQL" : "令牌 · 角色 · 属性来源 · SQL"}
          </text>

          {/* Arrows Center -> Right Column */}
          <path d="M864 105H924" stroke="#0fa396" strokeWidth="2.2" markerEnd="url(#arrowEmerald)" />
          <path d="M850 241H924" stroke="#0a6f66" strokeWidth="1.8" strokeDasharray="4 4" markerEnd="url(#arrowTeal)" />

          {/* Vertical dashed connectors down to middle aux row */}
          <path d="M131 378V402" stroke="#64748b" strokeWidth="1.4" strokeDasharray="4 4" />
          <path d="M426 378V402" stroke="#64748b" strokeWidth="1.4" strokeDasharray="4 4" />
          <path d="M716 378V402" stroke="#64748b" strokeWidth="1.4" strokeDasharray="4 4" />
          <path d="M1010 378V402" stroke="#64748b" strokeWidth="1.4" strokeDasharray="4 4" />

          {/* MIDDLE AUXILIARY ROW */}
          {auxCards.map((card) => (
            <g key={card.title}>
              <rect
                x={card.x}
                y="404"
                width={card.w}
                height="62"
                rx="12"
                fill={card.fill}
                stroke={card.stroke}
                strokeWidth="1.2"
                strokeDasharray={card.dashed ? "5 4" : undefined}
              />
              <circle cx={card.x + 18} cy="427" r="4" fill={card.dot} />
              <text x={card.x + 30} y="431" fill="#102a43" fontSize="12.5" fontWeight="700">
                {card.title}
              </text>
              <text x={card.x + 30} y="451" fill="#526e90" fontSize="10.5">
                {card.sub}
              </text>
            </g>
          ))}

          {/* Compiled MDL Blue Arrow into Planning Engine */}
          <path d="M141 466V492" stroke="#2f7fe0" strokeWidth="2" markerEnd="url(#arrowBlue)" />
          <text x="150" y="484" fill="#2f7fe0" fontSize="10.5" fontWeight="600">
            {isEn ? "Compiled MDL" : "编译后的 MDL"}
          </text>

          {/* PLANNING ENGINE BAR */}
          <rect x="16" y="496" width="1128" height="56" rx="12" fill="#eef5fd" stroke="#2f7fe0" strokeWidth="1.4" />
          <text x="580" y="520" textAnchor="middle" fill="#102a43" fontSize="14.5" fontWeight="700">
            {isEn ? "Planning Engine: janus-core (Rust)" : "规划引擎：janus-core（Rust）"}
          </text>
          <text x="580" y="540" textAnchor="middle" fill="#4a6280" fontSize="11">
            {isEn
              ? "MDL Expansion · CTE Rewriting · Policy & Access Check"
              : "MDL 展开 · CTE 改写 · 策略与访问检查"}
          </text>

          {/* Arrow Planning Engine -> Connectors */}
          <path d="M386 552V572" stroke="#2f7fe0" strokeWidth="2" markerEnd="url(#arrowBlue)" />

          {/* BOTTOM CONNECTORS + DB ROW */}
          <rect x="16" y="576" width="744" height="50" rx="12" fill="#eef5fd" stroke="#2f7fe0" strokeWidth="1.4" />
          <text x="388" y="597" textAnchor="middle" fill="#102a43" fontSize="13.5" fontWeight="700">
            {isEn ? "Connectors" : "连接器"}
          </text>
          <text x="388" y="615" textAnchor="middle" fill="#4a6280" fontSize="11">
            {isEn ? "20 Data Sources · Dialect-Native SQL" : "20 个数据源 · 各方言 SQL"}
          </text>

          <path d="M760 601H830" stroke="#0fa396" strokeWidth="2.2" markerEnd="url(#arrowEmerald)" />

          <rect x="836" y="576" width="308" height="50" rx="12" fill="#eaf6f3" stroke="#0fa396" strokeWidth="1.4" />
          <text x="990" y="606" textAnchor="middle" fill="#102a43" fontSize="13.5" fontWeight="700">
            {isEn ? "Data Warehouses & Databases" : "数据仓库与数据库"}
          </text>

          {/* LEGEND BAR */}
          <text x="16" y="649" fill="#33475e" fontSize="11" fontWeight="700">
            {isEn ? "Legend" : "图例"}
          </text>
          {legendItems.map((item) => (
            <g key={item.label}>
              <rect x={item.x} y="638" width="13" height="13" rx="3.5" fill={item.color} fillOpacity="0.16" stroke={item.color} strokeWidth="1.5" />
              <text x={item.x + 19} y="649" fill="#4a6280" fontSize="11" fontWeight="500">
                {item.label}
              </text>
            </g>
          ))}
          <text x="1144" y="649" textAnchor="end" fill="#64748b" fontSize="10.5">
            {isEn ? "Janus Architecture · 1 / 1" : "Janus · 架构图 1 / 1"}
          </text>
        </svg>
      </div>
    </div>
  );
}

export function RoleAccessSplitDiagram() {
  const { isEn } = useLanguage();

  return (
    <div className="overflow-hidden rounded-[22px] border border-[#e3ecf5] bg-white p-4 sm:p-6 shadow-[0_10px_28px_rgba(23,60,110,0.05)]">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[#edf3fa] pb-3">
        <div>
          <p className="text-[11px] font-bold tracking-[0.14em] text-[#0fa396] uppercase">
            {isEn ? "ROW & COLUMN ACCESS EXECUTION FLOW" : "千人千权 · 行列权限执行机制示意图"}
          </p>
          <h4 className="text-[16px] font-bold text-[#102a43]">
            {isEn
              ? "Same Table & Identical Prompt → Role-Specific Enforced Results"
              : "同一个自然语言问题 · 同一张底层数据表 → 系统级差异化受控输出"}
          </h4>
        </div>
      </div>

      <svg
        viewBox="0 0 1120 245"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto"
        role="img"
        aria-label={
          isEn
            ? "Per-User Row and Column Governance Execution Flow"
            : "千人千权行列权限执行流程图"
        }
      >
        {/* Left: Shared Question & Certified Table */}
        <rect x="10" y="34" width="276" height="176" rx="16" fill="#f3f8fd" stroke="#cfe0f0" strokeWidth="1.4" />
        <rect x="26" y="50" width="136" height="22" rx="11" fill="#2f7fe0" />
        <text x="94" y="65" textAnchor="middle" fill="#ffffff" fontSize="10.5" fontWeight="700">
          {isEn ? "SHARED PROMPT & TABLE" : "同一问题 · 同一张认证表"}
        </text>
        <text x="26" y="96" fill="#102a43" fontSize="13" fontWeight="700">
          {isEn ? '"Monthly order total &"' : "“帮我看看本月订单总额"}
        </text>
        <text x="26" y="116" fill="#102a43" fontSize="13" fontWeight="700">
          {isEn ? 'profit margin"' : "和利润率”"}
        </text>
        <rect x="26" y="136" width="244" height="58" rx="10" fill="#ffffff" stroke="#d5e4f2" />
        <text x="40" y="158" fill="#0a6f66" fontSize="11" fontWeight="700">
          {isEn ? "MDL Model: certified_sales_orders" : "认证模型：certified_sales_orders"}
        </text>
        <text x="40" y="178" fill="#526e90" fontSize="10.5">
          {isEn ? "Cols: region · order_amount · profit_margin" : "字段：区域 · 订单总额 · 利润率"}
        </text>

        {/* Connector Left -> Policy Gate */}
        <path d="M286 122H344" stroke="#2f7fe0" strokeWidth="2" />

        {/* Center: janus-core Policy Gate */}
        <rect x="344" y="24" width="268" height="196" rx="18" fill="#095454" />
        <rect x="364" y="42" width="176" height="24" rx="12" fill="#19c8b8" fillOpacity="0.22" />
        <text x="452" y="58" textAnchor="middle" fill="#19c8b8" fontSize="10.5" fontWeight="700">
          {isEn ? "janus-core (Rust) Policy Gate" : "janus-core（Rust）受控决策"}
        </text>
        <text x="364" y="88" fill="#ffffff" fontSize="13.5" fontWeight="700">
          {isEn ? "Server-Side Bearer Role Check" : "服务端 Bearer 身份与角色校验"}
        </text>

        <rect x="364" y="102" width="228" height="30" rx="8" fill="#ffffff" fillOpacity="0.1" />
        <text x="378" y="121" fill="#d7f3ef" fontSize="10.5" fontWeight="600">
          {isEn ? "1. RLAC Row Filter Injection (CTE)" : "1. RLAC 行级过滤条件注入（CTE）"}
        </text>

        <rect x="364" y="140" width="228" height="30" rx="8" fill="#ffffff" fillOpacity="0.1" />
        <text x="378" y="159" fill="#d7f3ef" fontSize="10.5" fontWeight="600">
          {isEn ? "2. CLAC Restricted Column Block" : "2. CLAC 敏感列访问拦截"}
        </text>

        <rect x="364" y="178" width="228" height="30" rx="8" fill="#ffffff" fillOpacity="0.1" />
        <text x="378" y="197" fill="#98f2e8" fontSize="10.5" fontWeight="600">
          {isEn ? "3. Audit & Lineage Log Output" : "3. 全量计算血缘与审计写入"}
        </text>

        {/* Split Connectors Center -> Two Outputs */}
        <path d="M612 96C648 96 648 64 684 64" stroke="#d98040" strokeWidth="2" />
        <path d="M612 150C648 150 648 182 684 182" stroke="#0fa396" strokeWidth="2" />

        {/* Right Top: Regional Analyst */}
        <rect x="684" y="14" width="426" height="98" rx="14" fill="#fffaf5" stroke="#d98040" strokeWidth="1.4" />
        <rect x="702" y="28" width="132" height="22" rx="11" fill="#d98040" />
        <text x="768" y="43" textAnchor="middle" fill="#ffffff" fontSize="10.5" fontWeight="700">
          {isEn ? "Regional Analyst" : "区域分析师视角"}
        </text>
        <text x="846" y="43" fill="#c93b3b" fontSize="11" fontWeight="700">
          {isEn ? "profit_margin BLOCKED + Audited" : "仅看负责区域 · 利润率拒绝并写审计"}
        </text>
        <text x="702" y="72" fill="#102a43" fontSize="12" fontWeight="700">
          {isEn ? "East China Orders: ¥12,480,000" : "华东区订单总额：¥12,480,000"}
        </text>
        <text x="702" y="94" fill="#c93b3b" fontSize="11" fontWeight="600">
          {isEn ? "Profit Margin: Access Denied (CLAC) · PARTIAL_DENIED" : "利润率：无权限直接拦截（CLAC）· 状态：PARTIAL_DENIED"}
        </text>

        {/* Right Bottom: Business Manager */}
        <rect x="684" y="132" width="426" height="98" rx="14" fill="#f2fbf9" stroke="#0fa396" strokeWidth="1.4" />
        <rect x="702" y="146" width="132" height="22" rx="11" fill="#0a6f66" />
        <text x="768" y="161" textAnchor="middle" fill="#ffffff" fontSize="10.5" fontWeight="700">
          {isEn ? "Business Manager" : "业务经理视角"}
        </text>
        <text x="846" y="161" fill="#0a6f66" fontSize="11" fontWeight="700">
          {isEn ? "Full Regions + Margin Lineage" : "全量区域 + 完整利润指标与来源说明"}
        </text>
        <text x="702" y="190" fill="#102a43" fontSize="12" fontWeight="700">
          {isEn ? "All Regions Orders: ¥68,920,000 · Profit Margin: 31.4%" : "全量区域订单总额：¥68,920,000 · 综合利润率：31.4%"}
        </text>
        <text x="702" y="212" fill="#0a6f66" fontSize="11" fontWeight="600">
          {isEn ? "Certified Formula Verified · Audit Logged (ALLOWED)" : "认证口径溯源可查 · 状态：ALLOWED（审计留痕）"}
        </text>
      </svg>
    </div>
  );
}
