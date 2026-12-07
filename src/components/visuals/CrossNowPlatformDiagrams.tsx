import React from "react";

export function PlatformArchitectureDiagram() {
  return (
    <div className="overflow-hidden rounded-[22px] border border-[#e3ecf5] bg-[#f8fbfe] p-4 sm:p-6 shadow-[0_12px_32px_rgba(23,60,110,0.05)]">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#e3ecf5] pb-3">
        <div>
          <p className="text-[11.5px] font-bold tracking-[0.14em] text-[#0fa396] uppercase">
            CROSSNOW PLATFORM ARCHITECTURE
          </p>
          <h3 className="text-[17px] font-bold text-[#102a43]">
            CrossNow 平台四层全景架构图
          </h3>
        </div>
        <span className="rounded-full bg-[#eaf4f3] px-3 py-1 text-[12px] font-semibold text-[#0a6f66]">
          同一套业务数据 · 统一权限与智能调度
        </span>
      </div>

      <svg
        viewBox="0 0 1120 430"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto"
        role="img"
        aria-label="CrossNow 平台四层全景架构图：三端访问、业务页面、SmartBuilder 与 Agentic AI 双引擎、业务本体与权限底座"
      >
        {/* Layer 1: Multi-Device Access */}
        <rect x="10" y="10" width="1100" height="78" rx="16" fill="#ffffff" stroke="#d5e4f2" strokeWidth="1.2" />
        <text x="30" y="34" fill="#0a6f66" fontSize="11.5" fontWeight="700" letterSpacing="1">
          L1 · 三端统一访问
        </text>
        <text x="30" y="56" fill="#526e90" fontSize="12">
          共享业务数据与权限 · 页面与控件按终端自适应
        </text>

        {[
          { x: 340, w: 240, title: "PC 桌面端", sub: "SmartBuilder 配置 · 集中处理 · 报表" },
          { x: 595, w: 240, title: "平板端", sub: "现场查阅 · 录入 · 手写签名/PDF" },
          { x: 850, w: 240, title: "手机端", sub: "随手登记 · 未读通知 · AI 助手" },
        ].map((dev) => (
          <g key={dev.title}>
            <rect x={dev.x} y="22" width={dev.w} height="54" rx="12" fill="#f3f8fd" stroke="#cfe0f0" />
            <text x={dev.x + 16} y="44" fill="#102a43" fontSize="13.5" fontWeight="700">
              {dev.title}
            </text>
            <text x={dev.x + 16} y="63" fill="#4a6280" fontSize="11">
              {dev.sub}
            </text>
          </g>
        ))}

        {/* Downward Sync Arrows */}
        <path d="M460 88V106M715 88V106M970 88V106" stroke="#0fa396" strokeWidth="1.5" strokeDasharray="3 3" />

        {/* Layer 2: Business Pages & Action Buttons */}
        <rect x="10" y="106" width="1100" height="78" rx="16" fill="#eef4fa" stroke="#cfe0f0" strokeWidth="1.2" />
        <text x="30" y="130" fill="#0a6f66" fontSize="11.5" fontWeight="700" letterSpacing="1">
          L2 · 业务页面与交互入口
        </text>
        <text x="30" y="152" fill="#526e90" fontSize="12">
          同一套数据以多视图呈现并直连业务动作
        </text>

        {[
          { x: 340, w: 96, label: "表单录入" },
          { x: 446, w: 96, label: "列表检索" },
          { x: 552, w: 96, label: "看板跟进" },
          { x: 658, w: 96, label: "日历排期" },
          { x: 764, w: 96, label: "业务报表" },
        ].map((pg) => (
          <g key={pg.label}>
            <rect x={pg.x} y="122" width={pg.w} height="46" rx="10" fill="#ffffff" stroke="#d5e4f2" />
            <text x={pg.x + pg.w / 2} y="150" textAnchor="middle" fill="#102a43" fontSize="13" fontWeight="600">
              {pg.label}
            </text>
          </g>
        ))}

        {/* Highlighted Business Action Buttons Pill */}
        <rect x="872" y="120" width="218" height="50" rx="12" fill="#0a6f66" />
        <text x="981" y="142" textAnchor="middle" fill="#98f2e8" fontSize="11" fontWeight="700">
          业务按钮 · 办理与调用 AI
        </text>
        <text x="981" y="159" textAnchor="middle" fill="#ffffff" fontSize="11.5" fontWeight="600">
          提交拜访 / 生成准备 / 提取待办
        </text>

        {/* Connector Arrows */}
        <path d="M295 184V202M825 184V202" stroke="#0fa396" strokeWidth="1.5" strokeDasharray="3 3" />

        {/* Layer 3: Dual Engines */}
        {/* Left Engine: SmartBuilder */}
        <rect x="10" y="202" width="540" height="114" rx="18" fill="#ffffff" stroke="#0fa396" strokeWidth="1.5" />
        <rect x="26" y="216" width="192" height="24" rx="12" fill="#eaf4f3" />
        <text x="122" y="232" textAnchor="middle" fill="#0a6f66" fontSize="11.5" fontWeight="700">
          SmartBuilder 可视化配置引擎
        </text>
        <text x="234" y="232" fill="#4a6280" fontSize="12">
          管理员从零搭建或持续调整应用
        </text>

        {[
          { x: 26, title: "应用与入口", sub: "菜单与默认首页" },
          { x: 154, title: "模型与字段", sub: "关联 · 显示规则" },
          { x: 282, title: "布局与按钮", sub: "页签 · 业务按钮" },
          { x: 410, title: "自动化与迁移", sub: "通知 · 跨环境导入导出" },
        ].map((box) => (
          <g key={box.title}>
            <rect x={box.x} y="250" width="122" height="52" rx="10" fill="#f3f8fd" stroke="#dce9f5" />
            <text x={box.x + 61} y="272" textAnchor="middle" fill="#102a43" fontSize="12.5" fontWeight="700">
              {box.title}
            </text>
            <text x={box.x + 61} y="290" textAnchor="middle" fill="#526e90" fontSize="10.5">
              {box.sub}
            </text>
          </g>
        ))}

        {/* Right Engine: Agentic AI */}
        <rect x="570" y="202" width="540" height="114" rx="18" fill="#095454" />
        <rect x="586" y="216" width="166" height="24" rx="12" fill="#19c8b8" fillOpacity="0.22" />
        <text x="669" y="232" textAnchor="middle" fill="#19c8b8" fontSize="11.5" fontWeight="700">
          Agentic AI 智能体引擎
        </text>
        <text x="768" y="232" fill="#cdeae7" fontSize="12">
          同一次任务组合业务本体与 MCP 调用
        </text>

        {[
          { x: 586, title: "岗位智能体", sub: "销售/客服/运营配置", accent: "#19c8b8" },
          { x: 714, title: "业务本体调用", sub: "客户/拜访/会议穿透", accent: "#19c8b8" },
          { x: 842, title: "MCP 外部调用", sub: "知识库 · 排期工具", accent: "#6eb2ff" },
          { x: 970, title: "结构化建议", sub: "可核对与字段回填", accent: "#d98040" },
        ].map((box) => (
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
            <text x={box.x + 61} y="272" textAnchor="middle" fill="#ffffff" fontSize="12.5" fontWeight="700">
              {box.title}
            </text>
            <text x={box.x + 61} y="290" textAnchor="middle" fill="#cdeae7" fontSize="10.5">
              {box.sub}
            </text>
          </g>
        ))}

        {/* Connector Arrows to Base */}
        <path d="M295 316V334M825 316V334" stroke="#0fa396" strokeWidth="1.5" strokeDasharray="3 3" />

        {/* Layer 4: Base Foundation */}
        <rect x="10" y="334" width="1100" height="84" rx="16" fill="#0c2c3d" />
        <text x="30" y="362" fill="#19c8b8" fontSize="11.5" fontWeight="700" letterSpacing="1">
          L4 · 统一业务本体与三层安全权限底座
        </text>
        <text x="30" y="388" fill="#a8c9d8" fontSize="12">
          定义业务对象含义、关系与操作边界
        </text>

        {[
          { x: 340, w: 180, title: "业务模型与业务本体", sub: "客户 · 拜访 · 会议 · 跟进" },
          { x: 534, w: 180, title: "主表与明细 / 控件", sub: "一对多待办 · 签名 · PDF" },
          { x: 728, w: 175, title: "RecordType 记录类型", sub: "首访 · 跟进 · 售后回访" },
          { x: 917, w: 175, title: "三层权限管控", sub: "模型权限 · 行权限 · 列权限" },
        ].map((base) => (
          <g key={base.title}>
            <rect x={base.x} y="346" width={base.w} height="60" rx="12" fill="#ffffff" fillOpacity="0.08" stroke="#ffffff" strokeOpacity="0.16" />
            <text x={base.x + base.w / 2} y="371" textAnchor="middle" fill="#ffffff" fontSize="12.5" fontWeight="700">
              {base.title}
            </text>
            <text x={base.x + base.w / 2} y="391" textAnchor="middle" fill="#a8d8d4" fontSize="10.5">
              {base.sub}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

export function OntologyAndPermissionsDiagram() {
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
              业务本体关联、主表明细与记录类型结构
            </h4>
          </div>
        </div>

        <svg
          viewBox="0 0 540 315"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto"
          role="img"
          aria-label="业务本体关联图：客户关联拜访与会议，拜访区分三种 RecordType，会议关联多条跟进事项明细"
        >
          {/* Top Node: 客户 */}
          <rect x="180" y="10" width="180" height="54" rx="14" fill="#095454" />
          <text x="270" y="34" textAnchor="middle" fill="#ffffff" fontSize="15" fontWeight="700">
            客户（Account）
          </text>
          <text x="270" y="52" textAnchor="middle" fill="#98f2e8" fontSize="11">
            核心业务本体 · 统一关联入口
          </text>

          {/* Connecting lines from 客户 to 拜访 & 会议 */}
          <path d="M235 64V88H126V110" stroke="#0fa396" strokeWidth="1.8" />
          <path d="M305 64V88H408V110" stroke="#2f7fe0" strokeWidth="1.8" />
          <text x="172" y="83" textAnchor="middle" fill="#0a6f66" fontSize="10.5" fontWeight="600">
            1 : N 关联
          </text>
          <text x="366" y="83" textAnchor="middle" fill="#2f7fe0" fontSize="10.5" fontWeight="600">
            1 : N 关联
          </text>

          {/* Left Card: 拜访模型 + 3 RecordTypes */}
          <rect x="12" y="110" width="244" height="194" rx="16" fill="#f3f8fd" stroke="#cfe0f0" />
          <text x="28" y="136" fill="#102a43" fontSize="14.5" fontWeight="700">
            拜访（Visit）
          </text>
          <text x="130" y="136" fill="#0a6f66" fontSize="11" fontWeight="600">
            按 RecordType 动态呈现表单
          </text>

          {[
            { y: 152, tag: "首次拜访", desc: "记录客户需求与关键联系人", color: "#0a6f66" },
            { y: 198, tag: "项目跟进", desc: "记录项目进展与下一步计划", color: "#2f7fe0" },
            { y: 244, tag: "售后回访", desc: "记录使用反馈与待解决问题", color: "#d98040" },
          ].map((rt) => (
            <g key={rt.tag}>
              <rect x="26" y={rt.y} width="216" height="38" rx="10" fill="#ffffff" stroke="#e3ecf5" />
              <rect x="34" y={rt.y + 8} width="64" height="22" rx="11" fill={rt.color} fillOpacity="0.12" />
              <text x="66" y={rt.y + 23} textAnchor="middle" fill={rt.color} fontSize="11" fontWeight="700">
                {rt.tag}
              </text>
              <text x="106" y={rt.y + 23} fill="#4a6280" fontSize="10.5">
                {rt.desc}
              </text>
            </g>
          ))}

          {/* Right Card: 会议主表 -> 明细跟进事项 */}
          <rect x="278" y="110" width="250" height="194" rx="16" fill="#f3f8fd" stroke="#cfe0f0" />
          <text x="294" y="136" fill="#102a43" fontSize="14.5" fontWeight="700">
            会议（Meeting 主表）
          </text>
          <rect x="294" y="150" width="218" height="36" rx="10" fill="#ffffff" stroke="#dce8f4" />
          <text x="308" y="172" fill="#33475e" fontSize="11.5" fontWeight="600">
            会议主题 · 时间 · 纪要摘要 · 附件
          </text>

          <path d="M403 186V204" stroke="#2f7fe0" strokeWidth="1.6" />
          <text x="415" y="199" fill="#2f7fe0" fontSize="10" fontWeight="700">
            产生多条明细
          </text>

          {[
            { y: 206, title: "跟进事项明细 #1", meta: "内容 · 负责人 · 截止日期" },
            { y: 252, title: "跟进事项明细 #2", meta: "内容 · 负责人 · 截止日期" },
          ].map((item) => (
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
              模型权限、行权限与列权限精细隔离机制
            </h4>
          </div>
        </div>

        <svg
          viewBox="0 0 540 315"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto"
          role="img"
          aria-label="三层权限控制示意图：模型权限控制操作类型，行权限控制数据范围，列权限控制敏感字段如商务报价"
        >
          {/* Layer 1: Model Permission */}
          <rect x="12" y="10" width="516" height="82" rx="14" fill="#f3f8fd" stroke="#cfe0f0" />
          <rect x="26" y="24" width="110" height="24" rx="12" fill="#095454" />
          <text x="81" y="40" textAnchor="middle" fill="#ffffff" fontSize="11.5" fontWeight="700">
            1. 模型权限
          </text>
          <text x="26" y="70" fill="#4a6280" fontSize="11.5">
            控制对象级查看 / 新建 / 修改 / 删除
          </text>
          {[
            { x: 256, label: "查看", on: true },
            { x: 322, label: "新建", on: true },
            { x: 388, label: "修改", on: true },
            { x: 454, label: "删除", on: false },
          ].map((op) => (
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
              <text x={op.x + 29} y="48" textAnchor="middle" fill="#102a43" fontSize="12" fontWeight="700">
                {op.label}
              </text>
              <text
                x={op.x + 29}
                y="64"
                textAnchor="middle"
                fill={op.on ? "#0a6f66" : "#8ba1b8"}
                fontSize="10.5"
                fontWeight="600"
              >
                {op.on ? "允许" : "受控"}
              </text>
            </g>
          ))}

          {/* Layer 2: Row Permission */}
          <rect x="12" y="106" width="516" height="92" rx="14" fill="#f3f8fd" stroke="#cfe0f0" />
          <rect x="26" y="120" width="110" height="24" rx="12" fill="#0a6f66" />
          <text x="81" y="136" textAnchor="middle" fill="#ffffff" fontSize="11.5" fontWeight="700">
            2. 行权限
          </text>
          <text x="26" y="168" fill="#4a6280" fontSize="11.5">
            控制可访问的业务记录范围
          </text>

          <rect x="218" y="118" width="144" height="68" rx="12" fill="#ffffff" stroke="#d5e4f2" />
          <text x="232" y="140" fill="#102a43" fontSize="12" fontWeight="700">
            销售人员视角
          </text>
          <text x="232" y="160" fill="#0a6f66" fontSize="11">
            仅查看本人负责拜访
          </text>
          <rect x="232" y="168" width="56" height="6" rx="3" fill="#19c8b8" />

          <rect x="372" y="118" width="144" height="68" rx="12" fill="#ffffff" stroke="#0fa396" />
          <text x="386" y="140" fill="#102a43" fontSize="12" fontWeight="700">
            团队主管视角
          </text>
          <text x="386" y="160" fill="#2f7fe0" fontSize="11">
            查看全团队拜访记录
          </text>
          <rect x="386" y="168" width="112" height="6" rx="3" fill="#2f7fe0" />

          {/* Layer 3: Column Permission */}
          <rect x="12" y="212" width="516" height="92" rx="14" fill="#0c2c3d" />
          <rect x="26" y="226" width="110" height="24" rx="12" fill="#19c8b8" fillOpacity="0.22" />
          <text x="81" y="242" textAnchor="middle" fill="#19c8b8" fontSize="11.5" fontWeight="700">
            3. 列权限
          </text>
          <text x="26" y="274" fill="#b7d4e2" fontSize="11.5">
            控制敏感字段访问或编辑权限
          </text>

          <rect x="218" y="224" width="90" height="68" rx="10" fill="#ffffff" fillOpacity="0.08" stroke="#ffffff" strokeOpacity="0.16" />
          <text x="263" y="250" textAnchor="middle" fill="#ffffff" fontSize="11.5" fontWeight="600">
            拜访时间
          </text>
          <text x="263" y="272" textAnchor="middle" fill="#98f2e8" fontSize="10.5">
            全员可编辑
          </text>

          <rect x="318" y="224" width="90" height="68" rx="10" fill="#ffffff" fillOpacity="0.08" stroke="#ffffff" strokeOpacity="0.16" />
          <text x="363" y="250" textAnchor="middle" fill="#ffffff" fontSize="11.5" fontWeight="600">
            关键联系人
          </text>
          <text x="363" y="272" textAnchor="middle" fill="#98f2e8" fontSize="10.5">
            按角色读写
          </text>

          <rect x="418" y="224" width="98" height="68" rx="10" fill="#d98040" fillOpacity="0.18" stroke="#d98040" strokeOpacity="0.6" />
          <text x="467" y="250" textAnchor="middle" fill="#ffffff" fontSize="11.5" fontWeight="700">
            商务报价
          </text>
          <text x="467" y="272" textAnchor="middle" fill="#ffbe8f" fontSize="10.5" fontWeight="600">
            仅授权人员可见
          </text>
        </svg>
      </div>
    </div>
  );
}

export function MultiDeviceSyncDiagram() {
  return (
    <div className="rounded-[20px] border border-[#e3ecf5] bg-white p-5 sm:p-6 shadow-[0_10px_28px_rgba(23,60,110,0.05)]">
      <svg
        viewBox="0 0 1100 260"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto"
        role="img"
        aria-label="PC、平板和手机三端共享业务数据与权限示意"
      >
        {/* PC Frame */}
        <g>
          <rect x="20" y="14" width="360" height="164" rx="16" fill="#f3f8fd" stroke="#0a6f66" strokeWidth="1.6" />
          <rect x="34" y="26" width="332" height="22" rx="6" fill="#095454" />
          <text x="48" y="41" fill="#ffffff" fontSize="11" fontWeight="700">
            PC 桌面端 · SmartBuilder 与集中处理
          </text>
          {/* Mini 3-pane preview inside PC */}
          <rect x="34" y="56" width="84" height="108" rx="8" fill="#ffffff" stroke="#d9e7f4" />
          <text x="76" y="76" textAnchor="middle" fill="#0a6f66" fontSize="10" fontWeight="700">应用配置</text>
          <rect x="44" y="86" width="64" height="8" rx="4" fill="#d9e7f4" />
          <rect x="44" y="102" width="52" height="8" rx="4" fill="#d9e7f4" />
          <rect x="44" y="118" width="60" height="8" rx="4" fill="#19c8b8" />

          <rect x="126" y="56" width="142" height="108" rx="8" fill="#ffffff" stroke="#d9e7f4" />
          <text x="140" y="76" fill="#102a43" fontSize="10.5" fontWeight="700">列表 / 看板 / 日历</text>
          <rect x="140" y="88" width="114" height="24" rx="6" fill="#eef4fa" />
          <rect x="140" y="120" width="114" height="24" rx="6" fill="#eef4fa" />

          <rect x="276" y="56" width="90" height="108" rx="8" fill="#ffffff" stroke="#d9e7f4" />
          <text x="321" y="76" textAnchor="middle" fill="#102a43" fontSize="10" fontWeight="700">业务报表</text>
          <rect x="290" y="120" width="14" height="32" rx="4" fill="#19c8b8" />
          <rect x="312" y="102" width="14" height="50" rx="4" fill="#0a6f66" />
          <rect x="334" y="90" width="14" height="62" rx="4" fill="#2f7fe0" />
        </g>

        {/* Tablet Frame */}
        <g>
          <rect x="425" y="20" width="310" height="158" rx="18" fill="#f3f8fd" stroke="#2f7fe0" strokeWidth="1.6" />
          <rect x="439" y="32" width="282" height="22" rx="6" fill="#0c2c3d" />
          <text x="453" y="47" fill="#ffffff" fontSize="11" fontWeight="700">
            平板端 · 拜访与会议现场协同
          </text>
          <rect x="439" y="62" width="136" height="102" rx="10" fill="#ffffff" stroke="#d9e7f4" />
          <text x="453" y="84" fill="#102a43" fontSize="10.5" fontWeight="700">PDF 资料预览</text>
          <rect x="453" y="96" width="108" height="52" rx="6" fill="#eef4fa" />
          <text x="507" y="126" textAnchor="middle" fill="#526e90" fontSize="10">方案资料演示</text>

          <rect x="585" y="62" width="136" height="102" rx="10" fill="#ffffff" stroke="#d9e7f4" />
          <text x="599" y="84" fill="#102a43" fontSize="10.5" fontWeight="700">现场录入与签名</text>
          <rect x="599" y="96" width="108" height="22" rx="6" fill="#eaf4f3" />
          <text x="653" y="111" textAnchor="middle" fill="#0a6f66" fontSize="10" fontWeight="600">核对会议待办</text>
          <path d="M608 144C626 130 644 150 662 136C674 128 686 144 696 138" stroke="#0a6f66" strokeWidth="2" strokeLinecap="round" />
        </g>

        {/* Mobile Frame */}
        <g>
          <rect x="795" y="14" width="285" height="164" rx="20" fill="#f3f8fd" stroke="#0fa396" strokeWidth="1.6" />
          <rect x="809" y="26" width="257" height="22" rx="6" fill="#0a6f66" />
          <text x="823" y="41" fill="#ffffff" fontSize="11" fontWeight="700">
            手机端 · 随时登记与 AI 助手
          </text>
          <rect x="812" y="58" width="250" height="32" rx="8" fill="#ffffff" stroke="#d9e7f4" />
          <circle cx="828" cy="74" r="5" fill="#d98040" />
          <text x="842" y="78" fill="#102a43" fontSize="10.5" fontWeight="600">
            未读通知 · 点击链接直达拜访记录
          </text>

          <rect x="812" y="98" width="120" height="66" rx="10" fill="#ffffff" stroke="#d9e7f4" />
          <text x="872" y="124" textAnchor="middle" fill="#102a43" fontSize="11" fontWeight="700">
            随手登记拜访
          </text>
          <text x="872" y="144" textAnchor="middle" fill="#526e90" fontSize="10">
            即时补充跟进
          </text>

          <rect x="942" y="98" width="120" height="66" rx="10" fill="#095454" />
          <text x="1002" y="124" textAnchor="middle" fill="#19c8b8" fontSize="11" fontWeight="700">
            调用 AI 助手
          </text>
          <text x="1002" y="144" textAnchor="middle" fill="#ffffff" fontSize="10">
            生成拜访准备
          </text>
        </g>

        {/* Vertical Sync Connectors */}
        <path d="M200 178V200M580 178V200M938 178V200" stroke="#0fa396" strokeWidth="2" />
        <circle cx="200" cy="200" r="4" fill="#0fa396" />
        <circle cx="580" cy="200" r="4" fill="#2f7fe0" />
        <circle cx="938" cy="200" r="4" fill="#0fa396" />

        {/* Unified Data Spine */}
        <rect x="20" y="200" width="1060" height="46" rx="23" fill="#095454" />
        <text x="550" y="228" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="700">
          同一套业务数据 · 模型权限 / 行权限 / 列权限实时同步 · 页面与控件按终端自适应
        </text>
      </svg>
    </div>
  );
}

export function SmartBuilderStudioDiagram() {
  return (
    <div className="rounded-[22px] border border-[#e3ecf5] bg-[#f8fbfe] p-4 sm:p-6 shadow-[0_12px_32px_rgba(23,60,110,0.05)]">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#e3ecf5] pb-3">
        <div>
          <p className="text-[11.5px] font-bold tracking-[0.14em] text-[#0fa396] uppercase">
            SMARTBUILDER VISUAL STUDIO
          </p>
          <h3 className="text-[17px] font-bold text-[#102a43]">
            SmartBuilder 可视化应用编排与环境迁移流程
          </h3>
        </div>
        <span className="rounded-full bg-[#eaf4f3] px-3 py-1 text-[12px] font-semibold text-[#0a6f66]">
          从零搭建 · 敏捷扩展 · 跨环境迁移
        </span>
      </div>

      <svg
        viewBox="0 0 1100 375"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto"
        role="img"
        aria-label="SmartBuilder 三栏可视化配置界面示意图：左侧字段与控件库，中间表单布局与业务按钮，右侧规则与自动化审批，底部环境迁移"
      >
        {/* Left Panel: Field & Control Palette */}
        <rect x="10" y="10" width="250" height="284" rx="16" fill="#ffffff" stroke="#d5e4f2" />
        <text x="28" y="38" fill="#102a43" fontSize="13.5" fontWeight="700">
          1. 模型与字段控件库
        </text>
        <line x1="28" y1="50" x2="242" y2="50" stroke="#edf3fa" />
        {[
          { y: 64, label: "文本 / 数字 / 金额" },
          { y: 102, label: "日期时间 / 选项" },
          { y: 140, label: "关联记录 / 富文本" },
          { y: 178, label: "附件 / 图片 / PDF预览" },
          { y: 216, label: "手写签名控件" },
          { y: 254, label: "RecordType 记录类型" },
        ].map((ctrl) => (
          <g key={ctrl.label}>
            <rect x="26" y={ctrl.y} width="218" height="30" rx="8" fill="#f3f8fd" stroke="#dce9f5" />
            <circle cx="42" cy={ctrl.y + 15} r="4" fill="#0fa396" />
            <text x="54" y={ctrl.y + 19} fill="#33475e" fontSize="11.5" fontWeight="600">
              {ctrl.label}
            </text>
          </g>
        ))}

        {/* Center Canvas: Page Layout & Business Buttons */}
        <rect x="276" y="10" width="528" height="284" rx="16" fill="#ffffff" stroke="#0fa396" strokeWidth="1.5" />
        <rect x="292" y="24" width="496" height="34" rx="10" fill="#eef4fa" />
        <text x="308" y="45" fill="#102a43" fontSize="13" fontWeight="700">
          2. 页面布局编排 ·「拜访计划 / 会议管理」
        </text>
        <text x="698" y="45" fill="#0a6f66" fontSize="11" fontWeight="600">
          表单 · 页签 · 明细
        </text>

        {/* Form Sections */}
        <rect x="292" y="68" width="242" height="72" rx="10" fill="#f8fbfe" stroke="#dce9f5" />
        <text x="306" y="88" fill="#0a6f66" fontSize="11" fontWeight="700">主表信息分组</text>
        <text x="306" y="108" fill="#33475e" fontSize="11.5">关联客户 · 记录类型：项目跟进</text>
        <text x="306" y="126" fill="#526e90" fontSize="10.5">计划时间 · 拜访对象 · 拜访主题</text>

        <rect x="546" y="68" width="242" height="72" rx="10" fill="#f8fbfe" stroke="#dce9f5" />
        <text x="560" y="88" fill="#2f7fe0" fontSize="11" fontWeight="700">明细区域（多条跟进事项）</text>
        <text x="560" y="108" fill="#33475e" fontSize="11.5">待办内容 · 负责人 · 截止日期</text>
        <text x="560" y="126" fill="#526e90" fontSize="10.5">支持按列表展示列、搜索与筛选</text>

        {/* Highlighted Business Buttons Configuration */}
        <rect x="292" y="152" width="496" height="126" rx="12" fill="#095454" />
        <text x="310" y="178" fill="#19c8b8" fontSize="11.5" fontWeight="700">
          配置业务按钮（在当前记录直接办理业务或调用智能体）
        </text>

        <rect x="310" y="194" width="144" height="42" rx="21" fill="#ffffff" fillOpacity="0.14" stroke="#ffffff" strokeOpacity="0.35" />
        <text x="382" y="219" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="700">
          提交拜访记录
        </text>

        <rect x="468" y="194" width="144" height="42" rx="21" fill="#19c8b8" />
        <text x="540" y="219" textAnchor="middle" fill="#082430" fontSize="12" fontWeight="800">
          生成拜访准备
        </text>

        <rect x="626" y="194" width="144" height="42" rx="21" fill="#2f7fe0" />
        <text x="698" y="219" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="700">
          提取会议待办
        </text>

        <text x="310" y="262" fill="#b8eae4" fontSize="11">
          支持将岗位智能体与业务本体 / MCP 工具直接绑定至页面按钮
        </text>

        {/* Right Panel: Rules & Automation */}
        <rect x="820" y="10" width="270" height="284" rx="16" fill="#ffffff" stroke="#d5e4f2" />
        <text x="838" y="38" fill="#102a43" fontSize="13.5" fontWeight="700">
          3. 规则、自动化与审批
        </text>
        <line x1="838" y1="50" x2="1072" y2="50" stroke="#edf3fa" />

        <rect x="836" y="64" width="238" height="64" rx="10" fill="#f3f8fd" stroke="#dce9f5" />
        <text x="850" y="84" fill="#0a6f66" fontSize="11.5" fontWeight="700">字段规则与显示条件</text>
        <text x="850" y="104" fill="#33475e" fontSize="11">若「需要跟进 = 是」</text>
        <text x="850" y="120" fill="#526e90" fontSize="10.5">→ 显示负责人与截止日期（必填）</text>

        <rect x="836" y="140" width="238" height="64" rx="10" fill="#f3f8fd" stroke="#dce9f5" />
        <text x="850" y="160" fill="#2f7fe0" fontSize="11.5" fontWeight="700">自动化通知规则</text>
        <text x="850" y="180" fill="#33475e" fontSize="11">记录创建或字段变化触发</text>
        <text x="850" y="196" fill="#526e90" fontSize="10.5">→ 推送系统通知与移动端链接</text>

        <rect x="836" y="216" width="238" height="64" rx="10" fill="#f3f8fd" stroke="#dce9f5" />
        <text x="850" y="236" fill="#102a43" fontSize="11.5" fontWeight="700">关键操作审批配置</text>
        <text x="850" y="256" fill="#33475e" fontSize="11">启用审批模块后按条件流转</text>
        <text x="850" y="272" fill="#526e90" fontSize="10.5">→ 兼顾流程合规与执行效率</text>

        {/* Bottom Deployment Pipeline */}
        <rect x="10" y="308" width="1080" height="58" rx="14" fill="#eef4fa" stroke="#cfe0f0" />
        <text x="30" y="342" fill="#0a6f66" fontSize="12.5" fontWeight="700">
          4. 应用配置迁移链路：
        </text>
        {[
          { x: 200, label: "导出 SmartBuilder 自定义配置" },
          { x: 500, label: "测试环境联调与验证" },
          { x: 780, label: "生产环境平滑上线" },
        ].map((step, i) => (
          <g key={step.label}>
            <rect x={step.x} y="319" width="246" height="36" rx="18" fill="#ffffff" stroke="#d5e4f2" />
            <text x={step.x + 123} y="341" textAnchor="middle" fill="#102a43" fontSize="12" fontWeight="600">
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
  return (
    <div className="rounded-[22px] border border-white/15 bg-[#072633]/75 p-4 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-white/12 pb-3">
        <div>
          <p className="text-[11.5px] font-bold tracking-[0.14em] text-[#19c8b8] uppercase">
            DUAL-ENGINE AGENTIC EXECUTION
          </p>
          <h3 className="text-[17px] font-bold text-white">
            Agentic AI 双引擎协同链路：业务本体调用 + MCP 调用
          </h3>
        </div>
        <span className="rounded-full bg-[#19c8b8]/15 px-3 py-1 text-[12px] font-semibold text-[#19c8b8]">
          同一次任务组合内外部工具 · 输出可核对建议
        </span>
      </div>

      <svg
        viewBox="0 0 1100 350"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto"
        role="img"
        aria-label="Agentic AI 执行流程图：员工点击业务按钮触发岗位智能体，并行调用平台内业务本体与外部 MCP 工具，输出六维结构化建议"
      >
        {/* Left Node: Employee Action Button Trigger */}
        <rect x="12" y="88" width="210" height="174" rx="18" fill="#ffffff" fillOpacity="0.08" stroke="#ffffff" strokeOpacity="0.22" />
        <text x="117" y="122" textAnchor="middle" fill="#98f2e8" fontSize="11" fontWeight="700">
          STEP 01 · 员工触发
        </text>
        <text x="117" y="148" textAnchor="middle" fill="#ffffff" fontSize="15" fontWeight="700">
          业务页面记录上下文
        </text>
        <rect x="34" y="168" width="166" height="42" rx="21" fill="#19c8b8" />
        <text x="117" y="194" textAnchor="middle" fill="#082430" fontSize="13" fontWeight="800">
          「生成拜访准备」
        </text>
        <text x="117" y="238" textAnchor="middle" fill="#cdeae7" fontSize="11">
          或「提取会议待办」按钮
        </text>

        {/* Split Paths to Parallel Engines */}
        <path d="M222 162C258 162 258 88 292 88" stroke="#19c8b8" strokeWidth="2" />
        <path d="M222 192C258 192 258 262 292 262" stroke="#6eb2ff" strokeWidth="2" />

        {/* Upper Lane: Business Ontology Call */}
        <rect x="292" y="16" width="440" height="148" rx="18" fill="#095454" fillOpacity="0.85" stroke="#19c8b8" strokeOpacity="0.55" />
        <rect x="312" y="30" width="178" height="24" rx="12" fill="#19c8b8" fillOpacity="0.22" />
        <text x="401" y="46" textAnchor="middle" fill="#19c8b8" fontSize="11.5" fontWeight="700">
          路径 A · 业务本体调用（平台内）
        </text>
        <text x="504" y="46" fill="#d7f3ef" fontSize="11.5">
          依据对象关系读取或执行授权操作
        </text>

        {[
          { x: 312, title: "拜访计划 → 客户", sub: "定位关联客户对象" },
          { x: 452, title: "历史会议纪要", sub: "上次提出：小范围试点" },
          { x: 592, title: "拜访与未完成事项", sub: "近期询问：跨部门权限" },
        ].map((node, idx) => (
          <g key={node.title}>
            <rect x={node.x} y="68" width="124" height="78" rx="12" fill="#ffffff" fillOpacity="0.08" stroke="#ffffff" strokeOpacity="0.16" />
            <text x={node.x + 62} y="98" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="700">
              {node.title}
            </text>
            <text x={node.x + 62} y="122" textAnchor="middle" fill="#98f2e8" fontSize="10.5">
              {node.sub}
            </text>
            {idx < 2 && (
              <path d={`M${node.x + 124} 107H${node.x + 140}`} stroke="#19c8b8" strokeWidth="1.6" />
            )}
          </g>
        ))}

        {/* Lower Lane: MCP Call */}
        <rect x="292" y="186" width="440" height="148" rx="18" fill="#0c2c3d" fillOpacity="0.95" stroke="#2f7fe0" strokeOpacity="0.6" />
        <rect x="312" y="200" width="184" height="24" rx="12" fill="#2f7fe0" fillOpacity="0.24" />
        <text x="404" y="216" textAnchor="middle" fill="#8bc2ff" fontSize="11.5" fontWeight="700">
          路径 B · MCP 调用（外部工具）
        </text>
        <text x="510" y="216" fill="#cfe2f7" fontSize="11.5">
          取决于已配置工具与授权范围
        </text>

        {[
          { x: 312, title: "MCP 协议路由", sub: "校验工具权限与上下文" },
          { x: 452, title: "企业知识库检索", sub: "权限演示与试点方案资料" },
          { x: 592, title: "排期工具调用", sub: "查询实施团队可用排期" },
        ].map((node, idx) => (
          <g key={node.title}>
            <rect x={node.x} y="238" width="124" height="78" rx="12" fill="#ffffff" fillOpacity="0.07" stroke="#ffffff" strokeOpacity="0.16" />
            <text x={node.x + 62} y="268" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="700">
              {node.title}
            </text>
            <text x={node.x + 62} y="292" textAnchor="middle" fill="#9bc7ff" fontSize="10.5">
              {node.sub}
            </text>
            {idx < 2 && (
              <path d={`M${node.x + 124} 277H${node.x + 140}`} stroke="#6eb2ff" strokeWidth="1.6" />
            )}
          </g>
        ))}

        {/* Merge Paths to Structured Output */}
        <path d="M732 88C768 88 768 158 802 158" stroke="#19c8b8" strokeWidth="2" />
        <path d="M732 262C768 262 768 192 802 192" stroke="#6eb2ff" strokeWidth="2" />

        {/* Right Node: 6-Dimension Structured Output */}
        <rect x="802" y="28" width="286" height="294" rx="18" fill="#ffffff" fillOpacity="0.1" stroke="#19c8b8" strokeOpacity="0.65" />
        <text x="945" y="56" textAnchor="middle" fill="#19c8b8" fontSize="11.5" fontWeight="700">
          STEP 03 · 综合输出
        </text>
        <text x="945" y="78" textAnchor="middle" fill="#ffffff" fontSize="15.5" fontWeight="700">
          多维结构化推荐清单
        </text>

        {[
          "拜访目标 · 试点范围与验收",
          "建议议题 · 部门与角色权限",
          "准备资料 · 演示与试点排期",
          "待确认事项 · 负责人与验收人",
          "内部协调 · 排期与环境配置",
          "推荐依据 · 纪要/记录/资料",
        ].map((dim, idx) => (
          <g key={dim}>
            <rect x="822" y={94 + idx * 31} width="246" height="24" rx="7" fill="#06212c" fillOpacity="0.82" stroke="#ffffff" strokeOpacity="0.14" />
            <circle cx="836" cy={106 + idx * 31} r="3.5" fill={idx === 5 ? "#d98040" : "#19c8b8"} />
            <text x="848" y={110 + idx * 31} fill="#e8f6f5" fontSize="11" fontWeight="600">
              {dim}
            </text>
          </g>
        ))}

        <text x="945" y="302" textAnchor="middle" fill="#98f2e8" fontSize="11" fontWeight="600">
          展示为清单或填入业务字段 · 人工核对编辑
        </text>
      </svg>
    </div>
  );
}
