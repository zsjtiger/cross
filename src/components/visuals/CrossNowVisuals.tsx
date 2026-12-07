import React from "react";
import type { Lang } from "@/components/layout/LanguageContext";

export type HeroArtworkVariant = "ai-platform" | "zhuoying-crm" | "agent-era";
export type CaseStudyVariant =
  | "oncology-access"
  | "commercial-crm"
  | "sfe-masterdata"
  | "medical-agent";

export function HeroArtwork({ variant }: { variant: HeroArtworkVariant }) {
  if (variant === "zhuoying-crm") {
    return (
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(112deg, #094548 0%, #0a5b5e 42%, #116f8e 78%, #1e5cb3 100%)",
          }}
        />
        <div
          className="absolute -right-24 -top-20 h-[420px] w-[420px] rounded-full opacity-35 blur-3xl"
          style={{ background: "radial-gradient(circle, #19c8b8 0%, transparent 70%)" }}
        />
        <svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 1440 540"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="zcrm-plane-1" x1="760" y1="60" x2="1380" y2="480" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#19c8b8" stopOpacity="0.42" />
              <stop offset="55%" stopColor="#2f7fe0" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0.08" />
            </linearGradient>
            <linearGradient id="zcrm-plane-2" x1="880" y1="20" x2="1440" y2="520" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.28" />
              <stop offset="60%" stopColor="#19c8b8" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#2f7fe0" stopOpacity="0.06" />
            </linearGradient>
            <linearGradient id="zcrm-ribbon" x1="700" y1="490" x2="1420" y2="80" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#19c8b8" stopOpacity="0.0" />
              <stop offset="45%" stopColor="#19c8b8" stopOpacity="0.48" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0.65" />
            </linearGradient>
          </defs>

          <path
            d="M840 540C915 365 1030 190 1215 65C1305 5 1390 -20 1460 -10V540H840Z"
            fill="url(#zcrm-plane-1)"
          />
          <path
            d="M965 540C1025 390 1125 235 1295 115C1365 65 1425 45 1470 50V540H965Z"
            fill="url(#zcrm-plane-2)"
          />
          <path
            d="M720 515C890 420 1035 280 1170 110C1255 4 1345 -35 1435 -40"
            stroke="url(#zcrm-ribbon)"
            strokeWidth="2.5"
          />
          <path
            d="M800 540C975 430 1120 295 1245 135C1320 40 1395 0 1465 -5"
            stroke="#ffffff"
            strokeOpacity="0.24"
            strokeWidth="1.5"
          />
          <rect
            x="1040"
            y="108"
            width="280"
            height="176"
            rx="24"
            transform="rotate(-8 1040 108)"
            fill="#ffffff"
            fillOpacity="0.09"
            stroke="#ffffff"
            strokeOpacity="0.26"
          />
          <rect
            x="1105"
            y="225"
            width="260"
            height="168"
            rx="24"
            transform="rotate(-8 1105 225)"
            fill="#19c8b8"
            fillOpacity="0.14"
            stroke="#ffffff"
            strokeOpacity="0.32"
          />
        </svg>
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(9,69,72,0.88) 0%, rgba(9,69,72,0.62) 48%, rgba(9,69,72,0.12) 100%)",
          }}
        />
      </div>
    );
  }

  if (variant === "agent-era") {
    return (
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(110deg, #095454 0%, #0b4a56 46%, #0c354c 82%, #154e7c 100%)",
          }}
        />
        <div
          className="absolute right-[10%] top-[12%] h-[360px] w-[360px] rounded-full opacity-35 blur-3xl"
          style={{ background: "radial-gradient(circle, #19c8b8 0%, transparent 70%)" }}
        />
        <svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 1440 540"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="agent-ring-a" x1="880" y1="80" x2="1280" y2="420" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#19c8b8" stopOpacity="0.68" />
              <stop offset="100%" stopColor="#2f7fe0" stopOpacity="0.18" />
            </linearGradient>
            <linearGradient id="agent-ring-b" x1="1020" y1="120" x2="1380" y2="460" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.58" />
              <stop offset="100%" stopColor="#19c8b8" stopOpacity="0.14" />
            </linearGradient>
          </defs>

          <circle
            cx="1090"
            cy="245"
            r="155"
            fill="#19c8b8"
            fillOpacity="0.08"
            stroke="url(#agent-ring-a)"
            strokeWidth="26"
          />
          <circle
            cx="1225"
            cy="295"
            r="142"
            fill="#2f7fe0"
            fillOpacity="0.1"
            stroke="url(#agent-ring-b)"
            strokeWidth="20"
          />
          <circle cx="1158" cy="270" r="16" fill="#ffffff" fillOpacity="0.88" />
          <circle
            cx="1158"
            cy="270"
            r="34"
            stroke="#19c8b8"
            strokeOpacity="0.5"
            strokeWidth="1.5"
          />
          <path
            d="M780 510C935 370 1075 265 1440 165"
            stroke="#ffffff"
            strokeOpacity="0.22"
            strokeWidth="1.5"
          />
        </svg>
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(9,84,84,0.90) 0%, rgba(9,84,84,0.65) 48%, rgba(9,84,84,0.12) 100%)",
          }}
        />
      </div>
    );
  }

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(108deg, #095454 0%, #0a6f66 44%, #0fa396 78%, #2f7fe0 100%)",
        }}
      />
      <div
        className="absolute -right-12 -top-24 h-[460px] w-[460px] rounded-full opacity-40 blur-3xl"
        style={{ background: "radial-gradient(circle, #19c8b8 0%, transparent 72%)" }}
      />
      <div
        className="absolute bottom-[-80px] right-[18%] h-[300px] w-[360px] rounded-full opacity-30 blur-3xl"
        style={{ background: "radial-gradient(circle, #2f7fe0 0%, transparent 70%)" }}
      />
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 1440 540"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="hero-ribbon-1" x1="900" y1="-20" x2="1320" y2="540" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.56" />
            <stop offset="35%" stopColor="#19c8b8" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#2f7fe0" stopOpacity="0.16" />
          </linearGradient>
          <linearGradient id="hero-ribbon-2" x1="1010" y1="20" x2="1420" y2="540" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#eaf4f3" stopOpacity="0.48" />
            <stop offset="50%" stopColor="#2f7fe0" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#095454" stopOpacity="0.12" />
          </linearGradient>
          <linearGradient id="hero-ribbon-3" x1="1120" y1="-10" x2="1460" y2="480" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.62" />
            <stop offset="65%" stopColor="#19c8b8" stopOpacity="0.26" />
            <stop offset="100%" stopColor="#2f7fe0" stopOpacity="0.1" />
          </linearGradient>
        </defs>

        <path
          d="M930 540C975 340 1075 135 1275 -30H1365C1175 150 1085 350 1045 540H930Z"
          fill="url(#hero-ribbon-1)"
        />
        <path
          d="M1065 540C1110 345 1205 145 1395 -25H1465C1285 160 1205 355 1170 540H1065Z"
          fill="url(#hero-ribbon-2)"
        />
        <path
          d="M1195 540C1235 370 1320 190 1480 40V185C1375 300 1315 415 1290 540H1195Z"
          fill="url(#hero-ribbon-3)"
        />
        <path
          d="M930 540C975 340 1075 135 1275 -30"
          stroke="#ffffff"
          strokeOpacity="0.45"
          strokeWidth="1.5"
        />
        <path
          d="M1065 540C1110 345 1205 145 1395 -25"
          stroke="#ffffff"
          strokeOpacity="0.38"
          strokeWidth="1.25"
        />
      </svg>
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(9,84,84,0.88) 0%, rgba(9,84,84,0.62) 48%, rgba(9,84,84,0.08) 100%)",
        }}
      />
    </div>
  );
}

export function CaseStudyVisual({
  variant,
  lang = "zh",
}: {
  variant: CaseStudyVariant;
  lang?: Lang;
}) {
  const isEn = lang === "en";

  if (variant === "oncology-access") {
    const stages = isEn
      ? [
          { x: 24, step: "01", title: "Pre-Access", sub: "Target & tiering", h: 150, accent: "#19c8b8" },
          { x: 136, step: "02", title: "Dossier", sub: "Material prep", h: 128, accent: "#0fa396" },
          { x: 248, step: "03", title: "Ramp-Up", sub: "Committee track", h: 110, accent: "#2f7fe0" },
          { x: 360, step: "04", title: "Growth", sub: "Share retention", h: 96, accent: "#d98040" },
        ]
      : [
          { x: 24, step: "01", title: "准入前", sub: "立项与名单分级", h: 150, accent: "#19c8b8" },
          { x: 136, step: "02", title: "进院准备", sub: "药事材料齐套", h: 128, accent: "#0fa396" },
          { x: 248, step: "03", title: "上量阶段", sub: "提单审核决议", h: 110, accent: "#2f7fe0" },
          { x: 360, step: "04", title: "持续增长", sub: "安全运营复盘", h: 96, accent: "#d98040" },
        ];

    return (
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-br from-[#0b474a] via-[#0d3548] to-[#122b3e] p-6">
        <div
          className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full opacity-35 blur-2xl"
          style={{ background: "radial-gradient(circle, #19c8b8 0%, transparent 72%)" }}
        />
        <svg
          viewBox="0 0 480 340"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="relative h-full w-full"
          role="img"
          aria-label="Hospital Access Funnel Diagram"
        >
          <text x="20" y="26" fill="#19c8b8" fontSize="11" fontWeight="600" letterSpacing="1.6">
            {isEn ? "ACCESS PIPELINE · HOSPITAL LISTING FUNNEL" : "ACCESS PIPELINE · 准入全流程漏斗"}
          </text>
          <line x1="20" y1="42" x2="460" y2="42" stroke="#ffffff" strokeOpacity="0.14" />

          <path d="M84 148H396" stroke="#19c8b8" strokeOpacity="0.45" strokeWidth="2" strokeDasharray="4 4" />

          {stages.map((col) => (
            <g key={col.step}>
              <rect
                x={col.x}
                y={82}
                width="96"
                height="160"
                rx="14"
                fill="#ffffff"
                fillOpacity="0.06"
                stroke="#ffffff"
                strokeOpacity="0.16"
              />
              <rect
                x={col.x + 12}
                y={96}
                width="32"
                height="20"
                rx="10"
                fill={col.accent}
                fillOpacity="0.22"
              />
              <text x={col.x + 28} y={110} textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="700">
                {col.step}
              </text>
              <text x={col.x + 12} y={142} fill="#ffffff" fontSize="12.5" fontWeight="700">
                {col.title}
              </text>
              <text x={col.x + 12} y={162} fill="#cbe4e8" fontSize="9.5">
                {col.sub}
              </text>
              <rect
                x={col.x + 12}
                y={216}
                width="72"
                height="6"
                rx="3"
                fill="#ffffff"
                fillOpacity="0.12"
              />
              <rect
                x={col.x + 12}
                y={216}
                width={col.h * 0.45}
                height="6"
                rx="3"
                fill={col.accent}
              />
            </g>
          ))}

          <rect x="24" y="264" width="210" height="52" rx="12" fill="#0fa396" fillOpacity="0.18" stroke="#19c8b8" strokeOpacity="0.35" />
          <text x="40" y="286" fill="#19c8b8" fontSize="11" fontWeight="700">
            {isEn ? "Offense · New Access" : "进攻线 · 新增准入"}
          </text>
          <text x="40" y="303" fill="#e2f4f2" fontSize="10">
            {isEn ? "Targeted listing & cross-team speed" : "精准选院 · 多部门协同提效"}
          </text>

          <rect x="246" y="264" width="210" height="52" rx="12" fill="#2f7fe0" fillOpacity="0.16" stroke="#2f7fe0" strokeOpacity="0.35" />
          <text x="262" y="286" fill="#88beff" fontSize="11" fontWeight="700">
            {isEn ? "Defense · Retention" : "防守线 · 存量保全"}
          </text>
          <text x="262" y="303" fill="#e2eefb" fontSize="10">
            {isEn ? "Audit-logged scientific engagement" : "学术经营留痕 · 稳固临床份额"}
          </text>
        </svg>
      </div>
    );
  }

  if (variant === "commercial-crm") {
    const portals = isEn
      ? ["WeCom", "DingTalk", "Feishu", "Enterprise SSO"]
      : ["企业微信", "钉钉集成", "飞书门户", "企业统一认证"];
    const mods = isEn
      ? ["Call Logs", "Territories", "Events", "BI Cockpit"]
      : ["合规拜访管理", "辖区与指标", "智能会议与学术", "BI 洞察大屏"];

    return (
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-br from-[#0c2c3d] via-[#0b4352] to-[#095454] p-6">
        <div
          className="pointer-events-none absolute -bottom-10 right-0 h-44 w-44 rounded-full opacity-30 blur-2xl"
          style={{ background: "radial-gradient(circle, #2f7fe0 0%, transparent 72%)" }}
        />
        <svg
          viewBox="0 0 480 340"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="relative h-full w-full"
          role="img"
          aria-label="Zoyine AI CRM Architecture Diagram"
        >
          <text x="20" y="26" fill="#19c8b8" fontSize="11" fontWeight="600" letterSpacing="1.6">
            {isEn ? "ZOYINE CRM · 6 WORKBENCHES · 12 DOMAINS" : "ZOYINE CRM · 6大角色 · 12大核心域"}
          </text>
          <line x1="20" y1="42" x2="460" y2="42" stroke="#ffffff" strokeOpacity="0.14" />

          {portals.map((portal, i) => (
            <g key={portal}>
              <rect
                x="24"
                y={68 + i * 54}
                width="118"
                height="40"
                rx="10"
                fill="#ffffff"
                fillOpacity="0.08"
                stroke="#ffffff"
                strokeOpacity="0.18"
              />
              <circle cx="42" cy={88 + i * 54} r="5" fill="#19c8b8" />
              <text x="54" y={92 + i * 54} fill="#ffffff" fontSize="11" fontWeight="600">
                {portal}
              </text>
              <path
                d={`M142 ${88 + i * 54} C175 ${88 + i * 54} 175 168 198 168`}
                stroke="#19c8b8"
                strokeOpacity="0.45"
                strokeWidth="1.5"
              />
            </g>
          ))}

          <rect
            x="198"
            y="84"
            width="136"
            height="172"
            rx="18"
            fill="#0fa396"
            fillOpacity="0.22"
            stroke="#19c8b8"
            strokeOpacity="0.65"
            strokeWidth="1.5"
          />
          <text x="266" y="122" textAnchor="middle" fill="#19c8b8" fontSize="11" fontWeight="700">
            AI CORE
          </text>
          <text x="266" y="148" textAnchor="middle" fill="#ffffff" fontSize="14.5" fontWeight="800">
            {isEn ? "Zoyine CRM" : "卓盈 Zoyine"}
          </text>
          <text x="266" y="172" textAnchor="middle" fill="#d9f2ef" fontSize="10.5">
            {isEn ? "Copilot 'XiaoXia'" : "AI 助手 · 小夏驱动"}
          </text>
          <rect x="220" y="194" width="92" height="22" rx="11" fill="#ffffff" fillOpacity="0.14" />
          <text x="266" y="209" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="600">
            {isEn ? "500+ Open APIs" : "500+ 开放 API"}
          </text>
          <rect x="220" y="222" width="92" height="22" rx="11" fill="#2f7fe0" fillOpacity="0.28" />
          <text x="266" y="237" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="600">
            {isEn ? "100+ MCP Tools" : "100+ MCP 工具"}
          </text>

          {mods.map((mod, i) => (
            <g key={mod}>
              <path
                d={`M334 168 C355 168 355 ${88 + i * 54} 374 ${88 + i * 54}`}
                stroke="#2f7fe0"
                strokeOpacity="0.55"
                strokeWidth="1.5"
              />
              <rect
                x="374"
                y={68 + i * 54}
                width="86"
                height="40"
                rx="10"
                fill="#2f7fe0"
                fillOpacity="0.16"
                stroke="#6eb2ff"
                strokeOpacity="0.35"
              />
              <text x="417" y={92 + i * 54} textAnchor="middle" fill="#ffffff" fontSize="10.5" fontWeight="600">
                {mod}
              </text>
            </g>
          ))}

          <rect x="24" y="282" width="436" height="36" rx="10" fill="#ffffff" fillOpacity="0.06" stroke="#ffffff" strokeOpacity="0.14" />
          <text x="242" y="304" textAnchor="middle" fill="#cbe4e8" fontSize="11">
            {isEn
              ? "Built for primary care, oncology & rare disease workflows"
              : "覆盖普药 · 肿瘤 · 罕见病等多类医药商业化管理场景"}
          </text>
        </svg>
      </div>
    );
  }

  if (variant === "sfe-masterdata") {
    const assets = isEn
      ? [
          { x: 24, title: "Hospital Master", sub: "Tiers & potential" },
          { x: 172, title: "HCP Profiles", sub: "Segmentation & tags" },
          { x: 320, title: "Territories", sub: "Dynamic alignment" },
        ]
      : [
          { x: 24, title: "医院主数据", sub: "等级 · 潜力评估" },
          { x: 172, title: "HCP 医生档案", sub: "分级 · 学术标签" },
          { x: 320, title: "辖区与指标", sub: "多角色动态映射" },
        ];

    const bars = isEn
      ? [
          { y: 206, w: 300, label: "Target Hospital Reach", color: "#19c8b8" },
          { y: 234, w: 235, label: "Compliant Calls & Events", color: "#0fa396" },
          { y: 262, w: 172, label: "Formulary Submissions", color: "#2f7fe0" },
          { y: 290, w: 128, label: "Sell-Out Volume Loop", color: "#d98040" },
        ]
      : [
          { y: 206, w: 300, label: "目标医院盘点覆盖", color: "#19c8b8" },
          { y: 234, w: 235, label: "合规拜访与会议触达", color: "#0fa396" },
          { y: 262, w: 172, label: "进院准入审批推进", color: "#2f7fe0" },
          { y: 290, w: 128, label: "销量增量与回款闭环", color: "#d98040" },
        ];

    return (
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-br from-[#095454] via-[#0c3f52] to-[#11314f] p-6">
        <svg
          viewBox="0 0 480 340"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="relative h-full w-full"
          role="img"
          aria-label="Master Data and SFE Funnel Diagram"
        >
          <text x="20" y="26" fill="#19c8b8" fontSize="11" fontWeight="600" letterSpacing="1.6">
            {isEn ? "MASTER DATA & SFE · COMMERCIAL INTELLIGENCE" : "MASTER DATA & SFE · 主数据与商业智能"}
          </text>
          <line x1="20" y1="42" x2="460" y2="42" stroke="#ffffff" strokeOpacity="0.14" />

          {assets.map((card) => (
            <g key={card.title}>
              <rect x={card.x} y="66" width="136" height="72" rx="14" fill="#ffffff" fillOpacity="0.07" stroke="#ffffff" strokeOpacity="0.18" />
              <text x={card.x + 16} y="96" fill="#ffffff" fontSize="12.5" fontWeight="700">{card.title}</text>
              <text x={card.x + 16} y="118" fill="#a8d8d4" fontSize="10.5">{card.sub}</text>
            </g>
          ))}

          <rect x="24" y="158" width="432" height="156" rx="16" fill="#ffffff" fillOpacity="0.05" stroke="#ffffff" strokeOpacity="0.14" />
          <text x="44" y="186" fill="#ffffff" fontSize="12" fontWeight="700">
            {isEn ? "Regional Potential × Commercial Execution Funnel" : "区域潜力 × 商业化执行漏斗"}
          </text>
          {bars.map((row) => (
            <g key={row.label}>
              <text x="44" y={row.y + 4} fill="#cde3ee" fontSize="10">{row.label}</text>
              <rect x="186" y={row.y - 7} width="244" height="12" rx="6" fill="#ffffff" fillOpacity="0.09" />
              <rect x="186" y={row.y - 7} width={row.w * 0.72} height="12" rx="6" fill={row.color} />
            </g>
          ))}
        </svg>
      </div>
    );
  }

  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-br from-[#0a4a4e] via-[#095454] to-[#0d2d45] p-6">
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-30 blur-3xl"
        style={{ background: "radial-gradient(circle, #19c8b8 0%, transparent 72%)" }}
      />
      <svg
        viewBox="0 0 480 340"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative h-full w-full"
        role="img"
        aria-label="Dual-Agent Collaboration Diagram"
      >
        <text x="20" y="26" fill="#19c8b8" fontSize="11" fontWeight="600" letterSpacing="1.6">
          {isEn ? "AGENT-TO-AGENT · AUTHORIZED OUTREACH" : "AGENT-TO-AGENT · 合规授权智能触达"}
        </text>
        <line x1="20" y1="42" x2="460" y2="42" stroke="#ffffff" strokeOpacity="0.14" />

        <rect x="24" y="88" width="154" height="148" rx="18" fill="#ffffff" fillOpacity="0.08" stroke="#19c8b8" strokeOpacity="0.45" />
        <circle cx="101" cy="126" r="20" fill="#19c8b8" fillOpacity="0.22" stroke="#19c8b8" strokeOpacity="0.8" />
        <text x="101" y="131" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="700">EA</text>
        <text x="101" y="170" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="700">
          {isEn ? "Enterprise Agent" : "企业智能体"}
        </text>
        <text x="101" y="192" textAnchor="middle" fill="#cce7e4" fontSize="10">
          {isEn ? "Rep supervision" : "代表协同与监督"}
        </text>
        <text x="101" y="210" textAnchor="middle" fill="#8ee3da" fontSize="10">
          {isEn ? "Medical brief prep" : "医学循证内容检索"}
        </text>

        <path d="M178 148H302" stroke="#19c8b8" strokeWidth="2" />
        <path d="M178 176H302" stroke="#2f7fe0" strokeWidth="2" strokeDasharray="5 4" />
        <rect x="204" y="142" width="72" height="40" rx="20" fill="#0c2c3d" stroke="#19c8b8" strokeWidth="1.5" />
        <text x="240" y="160" textAnchor="middle" fill="#19c8b8" fontSize="10" fontWeight="800">A2A</text>
        <text x="240" y="174" textAnchor="middle" fill="#ffffff" fontSize="9.5">
          {isEn ? "Authorized" : "合规授权"}
        </text>

        <rect x="302" y="88" width="154" height="148" rx="18" fill="#2f7fe0" fillOpacity="0.14" stroke="#6eb2ff" strokeOpacity="0.45" />
        <circle cx="379" cy="126" r="20" fill="#2f7fe0" fillOpacity="0.26" stroke="#8ec2ff" strokeOpacity="0.85" />
        <text x="379" y="131" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="700">HCP</text>
        <text x="379" y="170" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="700">
          {isEn ? "HCP Agent" : "医生智能体"}
        </text>
        <text x="379" y="192" textAnchor="middle" fill="#dbeaff" fontSize="10">
          {isEn ? "Clinical interaction" : "医学专业侧交互"}
        </text>
        <text x="379" y="210" textAnchor="middle" fill="#9bc7ff" fontSize="10">
          {isEn ? "Tailored evidence Q&A" : "个性化临床问答"}
        </text>

        <rect x="24" y="264" width="432" height="48" rx="14" fill="#ffffff" fillOpacity="0.06" stroke="#ffffff" strokeOpacity="0.14" />
        <text x="240" y="292" textAnchor="middle" fill="#d9f2ef" fontSize="10.5">
          {isEn
            ? "Scientific engagement connected safely under explicit authorization"
            : "回归学术本源 · 在高合规授权前提下实现药企与医生侧智能连接"}
        </text>
      </svg>
    </div>
  );
}

export function ResourcePrismVisual() {
  return (
    <div className="relative flex h-44 w-full items-center justify-center overflow-hidden" aria-hidden="true">
      <svg
        width="240"
        height="176"
        viewBox="0 0 240 176"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="drop-shadow-[0_18px_32px_rgba(9,45,60,0.35)]"
      >
        <defs>
          <linearGradient id="prism-face-l" x1="40" y1="20" x2="120" y2="160" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#19c8b8" stopOpacity="0.45" />
          </linearGradient>
          <linearGradient id="prism-face-r" x1="120" y1="18" x2="205" y2="150" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#19c8b8" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#2f7fe0" stopOpacity="0.55" />
          </linearGradient>
          <linearGradient id="prism-face-b" x1="50" y1="120" x2="195" y2="165" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#095454" stopOpacity="0.78" />
            <stop offset="100%" stopColor="#2f7fe0" stopOpacity="0.85" />
          </linearGradient>
        </defs>

        <circle cx="122" cy="88" r="68" fill="#19c8b8" fillOpacity="0.22" />
        <polygon points="120,16 48,122 120,148" fill="url(#prism-face-l)" stroke="#ffffff" strokeOpacity="0.65" strokeWidth="1" />
        <polygon points="120,16 192,122 120,148" fill="url(#prism-face-r)" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="1" />
        <polygon points="48,122 120,148 192,122 120,164" fill="url(#prism-face-b)" stroke="#ffffff" strokeOpacity="0.35" strokeWidth="1" />
        <line x1="120" y1="16" x2="158" y2="135" stroke="#d98040" strokeOpacity="0.55" strokeWidth="1.5" />
        <line x1="120" y1="16" x2="120" y2="148" stroke="#ffffff" strokeOpacity="0.8" strokeWidth="1.5" />
      </svg>
    </div>
  );
}
