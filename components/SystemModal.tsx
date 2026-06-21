"use client";
import type { Event } from "@/lib/data";
import { useEffect, useState } from "react";

// ============================================================
// 角色 × 系统映射
// COE（策略/品类）：PLM · SRM · BI · CLM
// BP（执行/客户）：PMS · QMS · BI · SRM
// SSC（执行/归档）：SAP S/4 · CLM · QMS
// ============================================================
const ROLE_PRIMARY_SYSTEMS: Record<string, string[]> = {
  COE: ["PLM", "SRM", "BI", "CLM", "Cost Model"],
  BP: ["PMS", "QMS", "SRM", "BI"],
  SSC: ["SAP S/4", "CLM", "QMS", "OA", "WMS"],
};

const ROLE_TONE: Record<string, { header: string; accent: string; ring: string; bg: string }> = {
  COE: { header: "bg-violet-700", accent: "text-violet-700", ring: "ring-violet-200", bg: "bg-violet-50" },
  BP: { header: "bg-amber-600", accent: "text-amber-700", ring: "ring-amber-200", bg: "bg-amber-50" },
  SSC: { header: "bg-emerald-700", accent: "text-emerald-700", ring: "ring-emerald-200", bg: "bg-emerald-50" },
};

const ROLE_LABEL: Record<string, string> = {
  COE: "品类策略中心",
  BP: "业务伙伴",
  SSC: "共享服务中心",
};

// ============================================================
// 6 套系统界面：SAP S/4 · SRM · CLM · PLM · QMS · BI
// 每个系统有专属配色、布局风格、典型功能区
// ============================================================

function SAPIcon() {
  return (
    <svg viewBox="0 0 32 32" className="h-5 w-5" fill="none">
      <rect width="32" height="32" rx="6" fill="#0070F2" />
      <path d="M8 24V8l8 8 8-8v16" stroke="white" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
}
function SRMIcon() {
  return (
    <svg viewBox="0 0 32 32" className="h-5 w-5" fill="none">
      <rect width="32" height="32" rx="6" fill="#E67E22" />
      <path d="M8 20l4-8 4 5 3-4 5 7H8z" stroke="white" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
}
function CLMIcon() {
  return (
    <svg viewBox="0 0 32 32" className="h-5 w-5" fill="none">
      <rect width="32" height="32" rx="6" fill="#8B5CF6" />
      <path d="M10 8h12M10 14h12M10 20h8" stroke="white" strokeWidth="2" strokeLinecap="round" />
      <circle cx="22" cy="20" r="3" fill="white" />
    </svg>
  );
}
function PLMIcon() {
  return (
    <svg viewBox="0 0 32 32" className="h-5 w-5" fill="none">
      <rect width="32" height="32" rx="6" fill="#16A34A" />
      <path d="M10 22V12l6-4 6 4v10" stroke="white" strokeWidth="2" strokeLinejoin="round" />
      <path d="M16 8v14M10 22h12" stroke="white" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
function QMSIcon() {
  return (
    <svg viewBox="0 0 32 32" className="h-5 w-5" fill="none">
      <rect width="32" height="32" rx="6" fill="#DC2626" />
      <path d="M16 9l3.5 7.2 7.8 1.1-5.65 5.5 1.35 7.8L16 27.5l-7 3.1 1.35-7.8L4.7 17.3l7.8-1.1L16 9z" fill="white" />
    </svg>
  );
}
function BIIcon() {
  return (
    <svg viewBox="0 0 32 32" className="h-5 w-5" fill="none">
      <rect width="32" height="32" rx="6" fill="#0EA5E9" />
      <rect x="8" y="20" width="4" height="5" rx="1" fill="white" />
      <rect x="14" y="14" width="4" height="11" rx="1" fill="white" />
      <rect x="20" y="8" width="4" height="17" rx="1" fill="white" />
    </svg>
  );
}
function PMSIcon() {
  return (
    <svg viewBox="0 0 32 32" className="h-5 w-5" fill="none">
      <rect width="32" height="32" rx="6" fill="#0891B2" />
      <path d="M9 23l5-5 4 4 5-7" stroke="white" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
      <circle cx="9" cy="23" r="1.5" fill="white" />
      <circle cx="23" cy="15" r="1.5" fill="white" />
    </svg>
  );
}
function WMSIcon() {
  return (
    <svg viewBox="0 0 32 32" className="h-5 w-5" fill="none">
      <rect width="32" height="32" rx="6" fill="#7C3AED" />
      <path d="M6 12l10-5 10 5v9l-10 5-10-5v-9z" stroke="white" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M6 12l10 5 10-5M16 17v10" stroke="white" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  );
}

const SYSTEM_STYLES: Record<string, { bg: string; header: string; accent: string; icon: () => JSX.Element }> = {
  "SAP S/4": {
    bg: "bg-blue-50",
    header: "bg-blue-600",
    accent: "text-blue-700",
    icon: SAPIcon,
  },
  "SRM": {
    bg: "bg-orange-50",
    header: "bg-orange-500",
    accent: "text-orange-700",
    icon: SRMIcon,
  },
  "CLM": {
    bg: "bg-violet-50",
    header: "bg-violet-600",
    accent: "text-violet-700",
    icon: CLMIcon,
  },
  "PLM": {
    bg: "bg-green-50",
    header: "bg-green-600",
    accent: "text-green-700",
    icon: PLMIcon,
  },
  "QMS": {
    bg: "bg-red-50",
    header: "bg-red-600",
    accent: "text-red-700",
    icon: QMSIcon,
  },
  "BI": {
    bg: "bg-sky-50",
    header: "bg-sky-500",
    accent: "text-sky-700",
    icon: BIIcon,
  },
  "PMS": {
    bg: "bg-cyan-50",
    header: "bg-cyan-600",
    accent: "text-cyan-700",
    icon: PMSIcon,
  },
  "WMS": {
    bg: "bg-violet-50",
    header: "bg-violet-600",
    accent: "text-violet-700",
    icon: WMSIcon,
  },
  "OA": {
    bg: "bg-slate-50",
    header: "bg-slate-700",
    accent: "text-slate-700",
    icon: CLMIcon,
  },
  "Cost Model": {
    bg: "bg-amber-50",
    header: "bg-amber-600",
    accent: "text-amber-700",
    icon: BIIcon,
  },
};

// ============================================================
// 系统界面子组件
// ============================================================

function SAPS4Mock({ eventId }: { eventId: string }) {
  const { bg, header, accent } = SYSTEM_STYLES["SAP S/4"];
  return (
    <div className={`flex h-full flex-col rounded-xl overflow-hidden border border-slate-200 ${bg}`}>
      {/* 系统顶栏 */}
      <div className={`${header} px-4 py-2.5 flex items-center justify-between`}>
        <div className="flex items-center gap-2">
          <SAPIcon />
          <span className="text-sm font-semibold text-white">SAP S/4HANA — 采购管理</span>
        </div>
        <div className="flex items-center gap-3 text-xs text-blue-100">
          <span>华翔电子</span>
          <span>2024-03-15</span>
          <span className="rounded bg-blue-400 px-1.5 py-0.5 text-white">在线</span>
        </div>
      </div>
      {/* 功能区 */}
      <div className="flex flex-1 overflow-hidden">
        {/* 左侧菜单 */}
        <div className="w-36 border-r border-slate-200 bg-white p-2 space-y-0.5">
          <div className={`rounded px-2 py-1 text-xs font-semibold ${accent} bg-opacity-10`}>采购</div>
          <div className="rounded bg-blue-50 px-2 py-1 text-xs font-medium text-blue-700">物料管理</div>
          <div className="rounded px-2 py-1 text-xs text-slate-500 hover:text-slate-700 cursor-pointer">供应商主数据</div>
          <div className="rounded px-2 py-1 text-xs text-slate-500 hover:text-slate-700 cursor-pointer">采购申请</div>
          <div className="rounded px-2 py-1 text-xs text-slate-500 hover:text-slate-700 cursor-pointer">采购订单</div>
          <div className="rounded px-2 py-1 text-xs text-slate-500 hover:text-slate-700 cursor-pointer">收货 / 发票</div>
          <div className="rounded px-2 py-1 text-xs text-slate-500 hover:text-slate-700 cursor-pointer">库存管理</div>
          <div className={`rounded px-2 py-1 text-xs font-semibold text-slate-400 mt-2`}>财务</div>
          <div className="rounded px-2 py-1 text-xs text-slate-500 hover:text-slate-700 cursor-pointer">供应商评估</div>
        </div>
        {/* 主内容区 */}
        <div className="flex-1 overflow-auto p-3">
          {/* 面包屑 */}
          <div className="mb-2.5 flex items-center gap-1.5 text-xs text-slate-500">
            <span>采购</span>
            <span>›</span>
            <span>物料管理</span>
            <span>›</span>
            <span className="text-blue-600 font-medium">MTRL-8832 — PA66-GF30</span>
          </div>
          {/* 数据概览卡 */}
          <div className="grid grid-cols-4 gap-2 mb-3">
            {[
              { label: "物料号", value: "MTRL-8832", color: "text-slate-700" },
              { label: "描述", value: "PA66-GF30（尼龙玻纤增强）", color: "text-slate-700" },
              { label: "采购组", value: "PG-04 工程塑料", color: "text-slate-700" },
              { label: "工厂", value: "华翔一厂（1000）", color: "text-slate-700" },
            ].map((f) => (
              <div key={f.label} className="rounded border border-slate-200 bg-white px-3 py-2">
                <div className="text-xs text-slate-400">{f.label}</div>
                <div className={`text-xs font-medium mt-0.5 ${f.color} truncate`}>{f.value}</div>
              </div>
            ))}
          </div>
          {/* Info Record 表格 */}
          <div className="rounded border border-slate-200 bg-white overflow-hidden">
            <div className={`${header} px-3 py-1.5 text-xs font-semibold text-white`}>采购信息记录（供应商视图）</div>
            <table className="w-full text-xs">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-2 py-1.5 text-left text-slate-500 font-medium">供应商</th>
                  <th className="px-2 py-1.5 text-center text-slate-500 font-medium">配额%</th>
                  <th className="px-2 py-1.5 text-right text-slate-500 font-medium">净价（元/kg）</th>
                  <th className="px-2 py-1.5 text-center text-slate-500 font-medium">单位</th>
                  <th className="px-2 py-1.5 text-left text-slate-500 font-medium">有效期</th>
                  <th className="px-2 py-1.5 text-center text-slate-500 font-medium">状态</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100 hover:bg-blue-50">
                  <td className="px-2 py-1.5 font-medium text-slate-700">SUP-2024-S1（索尔维）</td>
                  <td className="px-2 py-1.5 text-center"><span className="rounded-full bg-blue-100 text-blue-700 px-1.5">70%</span></td>
                  <td className="px-2 py-1.5 text-right text-slate-700">42.50</td>
                  <td className="px-2 py-1.5 text-center text-slate-500">KG</td>
                  <td className="px-2 py-1.5 text-slate-500">2024-01-01 ~ 2026-12-31</td>
                  <td className="px-2 py-1.5 text-center"><span className="rounded bg-green-100 text-green-700 px-1.5">正常</span></td>
                </tr>
                <tr className="border-t border-slate-100 hover:bg-blue-50">
                  <td className="px-2 py-1.5 font-medium text-slate-700">SUP-2024-S2（聚威）</td>
                  <td className="px-2 py-1.5 text-center"><span className="rounded-full bg-orange-100 text-orange-700 px-1.5">30%</span></td>
                  <td className="px-2 py-1.5 text-right text-slate-700">38.20</td>
                  <td className="px-2 py-1.5 text-center text-slate-500">KG</td>
                  <td className="px-2 py-1.5 text-slate-500">2024-06-01 ~ 2027-06-01</td>
                  <td className="px-2 py-1.5 text-center"><span className="rounded bg-orange-100 text-orange-700 px-1.5">认证中</span></td>
                </tr>
              </tbody>
            </table>
          </div>
          {/* 预警条 */}
          <div className="mt-2 rounded border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs text-amber-700 flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-500 shrink-0" />
            <span>库存预警：PA66-GF30 当前库存 <strong>3.2 周</strong>（安全库存 4 周），低于阈值</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function SRMMock({ eventId }: { eventId: string }) {
  const { bg, header, accent } = SYSTEM_STYLES["SRM"];
  return (
    <div className={`flex h-full flex-col rounded-xl overflow-hidden border border-slate-200 ${bg}`}>
      <div className={`${header} px-4 py-2.5 flex items-center justify-between`}>
        <div className="flex items-center gap-2">
          <SRMIcon />
          <span className="text-sm font-semibold text-white">供应商关系管理 — SRM 系统</span>
        </div>
        <div className="flex items-center gap-3 text-xs text-orange-100">
          <span>供应商档案</span>
          <span className="rounded bg-orange-400 px-1.5 py-0.5 text-white">v2.1</span>
        </div>
      </div>
      <div className="flex flex-1 overflow-hidden">
        <div className="w-40 border-r border-slate-200 bg-white p-2 space-y-0.5">
          <div className={`rounded px-2 py-1 text-xs font-semibold ${accent} bg-opacity-10`}>供应商管理</div>
          <div className="rounded bg-orange-50 px-2 py-1 text-xs font-medium text-orange-700">准入管理</div>
          <div className="rounded px-2 py-1 text-xs text-slate-500 cursor-pointer">供应商绩效</div>
          <div className="rounded px-2 py-1 text-xs text-slate-500 cursor-pointer">寻源任务</div>
          <div className="rounded px-2 py-1 text-xs text-slate-500 cursor-pointer">RFx 管理</div>
          <div className={`rounded px-2 py-1 text-xs font-semibold text-slate-400 mt-2`}>合同管理</div>
          <div className="rounded px-2 py-1 text-xs text-slate-500 cursor-pointer">配额管理</div>
        </div>
        <div className="flex-1 overflow-auto p-3">
          <div className="mb-2.5 text-xs text-slate-500">准入管理 › 供应商详情</div>
          {/* 供应商卡 */}
          <div className="rounded-xl border border-slate-200 bg-white overflow-hidden mb-3">
            <div className={`${header} px-4 py-2.5 flex items-center justify-between`}>
              <div className="flex items-center gap-2">
                <div className="h-7 w-7 rounded-full bg-orange-300 flex items-center justify-center text-xs font-bold text-white">S1</div>
                <div>
                  <div className="text-sm font-semibold text-white">索尔维集团（S1）</div>
                  <div className="text-xs text-orange-100">SUP-2024-S1 · 战略供应商</div>
                </div>
              </div>
              <div className="flex gap-2">
                <span className="rounded bg-green-400 px-2 py-0.5 text-xs font-medium text-white">A 类</span>
                <span className="rounded bg-orange-300 px-2 py-0.5 text-xs text-orange-800">主供</span>
              </div>
            </div>
            <div className="grid grid-cols-4 gap-0 divide-x divide-slate-100 p-3">
              {[
                { label: "准入状态", value: "已完成", tag: "text-green-600" },
                { label: "认证有效期", value: "2024-03-15", tag: "text-slate-600" },
                { label: "年度审核", value: "2024-12 待审", tag: "text-amber-600" },
                { label: "配额占比", value: "70%", tag: "text-orange-600" },
              ].map((f) => (
                <div key={f.label} className="px-3">
                  <div className="text-xs text-slate-400">{f.label}</div>
                  <div className={`text-xs font-semibold mt-0.5 ${f.tag}`}>{f.value}</div>
                </div>
              ))}
            </div>
          </div>
          {/* 准入流程 */}
          <div className="rounded border border-slate-200 bg-white overflow-hidden mb-3">
            <div className="bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-600">准入流程节点</div>
            <div className="flex items-center gap-0 p-3">
              {[
                { label: "资质提交", done: true },
                { label: "质量审核", done: true },
                { label: "技术认证", done: true },
                { label: "商务评审", done: true },
                { label: "合同签署", done: false, active: true },
                { label: "完成准入", done: false },
              ].map((step, i) => (
                <div key={step.label} className="flex items-center">
                  <div className="flex flex-col items-center">
                    <div className={`h-6 w-6 rounded-full flex items-center justify-center text-xs font-bold ${
                      step.done ? "bg-green-500 text-white" :
                      step.active ? "bg-orange-500 text-white ring-2 ring-orange-200" :
                      "bg-slate-200 text-slate-400"
                    }`}>
                      {step.done ? "✓" : i + 1}
                    </div>
                    <div className={`text-xs mt-1 ${step.done ? "text-green-600" : step.active ? "text-orange-600 font-medium" : "text-slate-400"}`}>
                      {step.label}
                    </div>
                  </div>
                  {i < 5 && <div className={`w-10 h-px mx-1 mt-[-12px] ${step.done ? "bg-green-300" : "bg-slate-200"}`} />}
                </div>
              ))}
            </div>
          </div>
          {/* 最近操作 */}
          <div className="rounded border border-slate-200 bg-white overflow-hidden">
            <div className="bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-600">最近准入操作记录</div>
            <div className="divide-y divide-slate-100">
              {[
                { time: "2024-03-15 14:23", user: "SSC-张明", action: "上传定点协议（含主辅料捆绑条款）", sys: "CLM" },
                { time: "2024-03-12 09:15", user: "SSC-张明", action: "创建准入工单 ADMT-2024-S1，流转：采购→质量→法务", sys: "SRM" },
                { time: "2024-03-10 16:40", user: "BP-李强", action: "提交定点决策记录，供应商认证档案创建", sys: "SRM" },
              ].map((r) => (
                <div key={r.time} className="flex items-center gap-3 px-3 py-2 text-xs">
                  <span className="text-slate-400 shrink-0 w-28">{r.time}</span>
                  <span className="text-slate-600 shrink-0 w-20">{r.user}</span>
                  <span className="text-slate-700 flex-1">{r.action}</span>
                  <span className="rounded bg-slate-100 text-slate-500 px-1.5 py-0.5 shrink-0">{r.sys}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function CLMMock({ eventId }: { eventId: string }) {
  const { bg, header, accent } = SYSTEM_STYLES["CLM"];
  return (
    <div className={`flex h-full flex-col rounded-xl overflow-hidden border border-slate-200 ${bg}`}>
      <div className={`${header} px-4 py-2.5 flex items-center justify-between`}>
        <div className="flex items-center gap-2">
          <CLMIcon />
          <span className="text-sm font-semibold text-white">合同生命周期管理 — CLM 系统</span>
        </div>
        <div className="text-xs text-violet-100">合同编号：CLA-2024-S1</div>
      </div>
      <div className="flex flex-1 overflow-hidden">
        <div className="w-36 border-r border-slate-200 bg-white p-2 space-y-0.5">
          <div className={`rounded px-2 py-1 text-xs font-semibold ${accent} bg-opacity-10`}>合同管理</div>
          <div className="rounded bg-violet-50 px-2 py-1 text-xs font-medium text-violet-700">合同列表</div>
          <div className="rounded px-2 py-1 text-xs text-slate-500 cursor-pointer">合同模板库</div>
          <div className="rounded px-2 py-1 text-xs text-slate-500 cursor-pointer">履约监控</div>
          <div className="rounded px-2 py-1 text-xs text-slate-500 cursor-pointer">到期预警</div>
          <div className={`rounded px-2 py-1 text-xs font-semibold text-slate-400 mt-2`}>审批流</div>
          <div className="rounded px-2 py-1 text-xs text-slate-500 cursor-pointer">用印申请</div>
        </div>
        <div className="flex-1 overflow-auto p-3">
          <div className="mb-2.5 text-xs text-slate-500">合同管理 › 合同详情</div>
          {/* 合同概览 */}
          <div className="rounded-xl border border-violet-200 bg-white overflow-hidden mb-3">
            <div className={`${header} px-4 py-2.5 flex items-center justify-between`}>
              <div className="text-sm font-semibold text-white">框架采购协议 — PA66-GF30（含主辅料）</div>
              <span className="rounded bg-white px-2 py-0.5 text-xs font-semibold text-violet-700">生效中</span>
            </div>
            <div className="grid grid-cols-3 gap-0 divide-x divide-violet-100 p-3">
              {[
                { label: "合同编号", value: "CLA-2024-S1" },
                { label: "有效期", value: "2024-03-15 ~ 2027-03-14" },
                { label: "年降条款", value: "3%/年（自动触发）" },
              ].map((f) => (
                <div key={f.label} className="px-3">
                  <div className="text-xs text-slate-400">{f.label}</div>
                  <div className="text-xs font-semibold text-slate-700 mt-0.5">{f.value}</div>
                </div>
              ))}
            </div>
          </div>
          {/* 关键条款 */}
          <div className="grid grid-cols-2 gap-3 mb-3">
            <div className="rounded border border-violet-200 bg-white p-3">
              <div className="text-xs font-semibold text-violet-700 mb-2">合同附件 A：主辅料捆绑条款</div>
              <div className="space-y-1 text-xs text-slate-600">
                <div className="flex items-start gap-1.5">
                  <span className="text-violet-500 font-bold shrink-0">§</span>
                  <span>PA66-GF30 主料与色母粒/助剂必须从同一供应商一体化采购，禁止拆分</span>
                </div>
                <div className="flex items-start gap-1.5">
                  <span className="text-violet-500 font-bold shrink-0">§</span>
                  <span>拆分供货视为严重违约，采购方有权终止合同</span>
                </div>
              </div>
            </div>
            <div className="rounded border border-violet-200 bg-white p-3">
              <div className="text-xs font-semibold text-violet-700 mb-2">合同附件 B：模具产权条款</div>
              <div className="space-y-1 text-xs text-slate-600">
                <div className="flex items-start gap-1.5">
                  <span className="text-violet-500 font-bold shrink-0">§</span>
                  <span>模具产权归华翔电子所有，供应商仅限代保管</span>
                </div>
                <div className="flex items-start gap-1.5">
                  <span className="text-violet-500 font-bold shrink-0">§</span>
                  <span>模具保养责任归供应商，保养记录每季度提交</span>
                </div>
              </div>
            </div>
          </div>
          {/* 审批流 */}
          <div className="rounded border border-slate-200 bg-white overflow-hidden">
            <div className="bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-600">合同签署审批流</div>
            <div className="p-3">
              <div className="space-y-2">
                {[
                  { role: "采购经理", name: "BP-李强", status: "已签署", time: "03-12", color: "text-green-600" },
                  { role: "COE 总监", name: "COE-王芳", status: "已签署", time: "03-13", color: "text-green-600" },
                  { role: "法务", name: "法务部", status: "已签署", time: "03-14", color: "text-green-600" },
                  { role: "采购 VP", name: "VP-陈总", status: "审批中", time: "", color: "text-amber-600" },
                ].map((step) => (
                  <div key={step.role} className="flex items-center gap-3 text-xs">
                    <div className="w-20 text-slate-500">{step.role}</div>
                    <div className="w-24 text-slate-700 font-medium">{step.name}</div>
                    <div className={`w-16 font-semibold ${step.color}`}>{step.status}</div>
                    <div className="text-slate-400">{step.time && `2024-${step.time}`}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function PLMMock({ eventId }: { eventId: string }) {
  const { bg, header, accent } = SYSTEM_STYLES["PLM"];
  return (
    <div className={`flex h-full flex-col rounded-xl overflow-hidden border border-slate-200 ${bg}`}>
      <div className={`${header} px-4 py-2.5 flex items-center justify-between`}>
        <div className="flex items-center gap-2">
          <PLMIcon />
          <span className="text-sm font-semibold text-white">产品生命周期管理 — PLM 系统</span>
        </div>
        <div className="text-xs text-green-100">BOM 视图 · PA66-GF30</div>
      </div>
      <div className="flex flex-1 overflow-hidden">
        <div className="w-36 border-r border-slate-200 bg-white p-2 space-y-0.5">
          <div className={`rounded px-2 py-1 text-xs font-semibold ${accent} bg-opacity-10`}>BOM 管理</div>
          <div className="rounded bg-green-50 px-2 py-1 text-xs font-medium text-green-700">BOM 视图</div>
          <div className="rounded px-2 py-1 text-xs text-slate-500 cursor-pointer">ECR 管理</div>
          <div className="rounded px-2 py-1 text-xs text-slate-500 cursor-pointer">零件族管理</div>
          <div className={`rounded px-2 py-1 text-xs font-semibold text-slate-400 mt-2`}>项目</div>
          <div className="rounded px-2 py-1 text-xs text-slate-500 cursor-pointer">NPI 项目</div>
        </div>
        <div className="flex-1 overflow-auto p-3">
          <div className="mb-2.5 text-xs text-slate-500">BOM 管理 › 整车项目 BOM › 进气歧管总成</div>
          {/* BOM 树 */}
          <div className="rounded-xl border border-slate-200 bg-white overflow-hidden mb-3">
            <div className={`${header} px-3 py-1.5 text-xs font-semibold text-white`}>BOM 层级结构（爆炸视图）</div>
            <div className="divide-y divide-slate-100">
              <div className="flex items-center gap-2 px-3 py-2 bg-green-50">
                <span className="text-green-700 text-xs">├─</span>
                <span className="text-xs font-bold text-green-700">进气歧管总成 ASM-2024-001</span>
                <span className="rounded bg-green-100 text-green-700 px-1.5 py-0.5 text-xs ml-auto">自制件</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-2 pl-8 bg-white">
                <span className="text-slate-400 text-xs">├─</span>
                <span className="text-xs text-slate-700">PA66-GF30 进气歧管 <span className="text-slate-400 ml-2">×1</span></span>
                <span className="ml-auto rounded bg-violet-100 text-violet-700 px-1.5 py-0.5 text-xs">MTRL-8832</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-2 pl-8 bg-white">
                <span className="text-slate-400 text-xs">├─</span>
                <span className="text-xs text-slate-700">色母粒（黑色）<span className="text-slate-400 ml-2">×0.02kg</span></span>
                <span className="ml-auto rounded bg-slate-100 text-slate-500 px-1.5 py-0.5 text-xs">MTRL-8832-A</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-2 pl-8 bg-white">
                <span className="text-slate-400 text-xs">├─</span>
                <span className="text-xs text-slate-700">玻纤增强母粒<span className="text-slate-400 ml-2">×0.05kg</span></span>
                <span className="ml-auto rounded bg-slate-100 text-slate-500 px-1.5 py-0.5 text-xs">MTRL-8832-B</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-2 pl-8 bg-white">
                <span className="text-slate-400 text-xs">└─</span>
                <span className="text-xs text-slate-700">螺栓 M6×20（不锈钢）<span className="text-slate-400 ml-2">×4</span></span>
                <span className="ml-auto rounded bg-slate-100 text-slate-500 px-1.5 py-0.5 text-xs">MTRL-2001</span>
              </div>
            </div>
          </div>
          {/* 物料变更记录 */}
          <div className="rounded border border-slate-200 bg-white overflow-hidden">
            <div className="bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-600">物料替代 / 变更记录（ECR）</div>
            <table className="w-full text-xs">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-2 py-1.5 text-left text-slate-500">ECR 编号</th>
                  <th className="px-2 py-1.5 text-left text-slate-500">变更类型</th>
                  <th className="px-2 py-1.5 text-left text-slate-500">原供应商</th>
                  <th className="px-2 py-1.5 text-left text-slate-500">新供应商</th>
                  <th className="px-2 py-1.5 text-center text-slate-500">状态</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100">
                  <td className="px-2 py-1.5 text-slate-600">ECR-2024-015</td>
                  <td className="px-2 py-1.5 text-amber-600">双轨备份引入</td>
                  <td className="px-2 py-1.5 text-slate-700">S1（索尔维）</td>
                  <td className="px-2 py-1.5 text-slate-700">S2（聚威）认证中</td>
                  <td className="px-2 py-1.5 text-center"><span className="rounded bg-amber-100 text-amber-600 px-1.5 py-0.5">认证中</span></td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="px-2 py-1.5 text-slate-600">ECR-2023-088</td>
                  <td className="px-2 py-1.5 text-green-600">规格优化</td>
                  <td className="px-2 py-1.5 text-slate-700">—</td>
                  <td className="px-2 py-1.5 text-slate-700">PA66-GF30-v2</td>
                  <td className="px-2 py-1.5 text-center"><span className="rounded bg-green-100 text-green-600 px-1.5 py-0.5">已生效</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

function QMSMock({ eventId }: { eventId: string }) {
  const { bg, header, accent } = SYSTEM_STYLES["QMS"];
  return (
    <div className={`flex h-full flex-col rounded-xl overflow-hidden border border-slate-200 ${bg}`}>
      <div className={`${header} px-4 py-2.5 flex items-center justify-between`}>
        <div className="flex items-center gap-2">
          <QMSIcon />
          <span className="text-sm font-semibold text-white">质量管理 — QMS 系统</span>
        </div>
        <div className="flex items-center gap-3 text-xs text-red-100">
          <span>来料检验</span>
          <span className="rounded bg-red-400 px-1.5 py-0.5 text-white">8D 工单</span>
        </div>
      </div>
      <div className="flex flex-1 overflow-hidden">
        <div className="w-36 border-r border-slate-200 bg-white p-2 space-y-0.5">
          <div className={`rounded px-2 py-1 text-xs font-semibold ${accent} bg-opacity-10`}>质量管理</div>
          <div className="rounded bg-red-50 px-2 py-1 text-xs font-medium text-red-700">来料检验</div>
          <div className="rounded px-2 py-1 text-xs text-slate-500 cursor-pointer">过程检验</div>
          <div className="rounded px-2 py-1 text-xs text-slate-500 cursor-pointer">8D 追踪</div>
          <div className="rounded px-2 py-1 text-xs text-slate-500 cursor-pointer">供应商评审</div>
          <div className={`rounded px-2 py-1 text-xs font-semibold text-slate-400 mt-2`}>PPAP</div>
          <div className="rounded px-2 py-1 text-xs text-slate-500 cursor-pointer">PPAP 文件包</div>
        </div>
        <div className="flex-1 overflow-auto p-3">
          <div className="mb-2.5 text-xs text-slate-500">质量管理 › 来料检验 › 8D 工单详情</div>
          {/* 8D 工单卡 */}
          <div className="rounded-xl border border-red-200 bg-white overflow-hidden mb-3">
            <div className={`${header} px-4 py-2.5 flex items-center justify-between`}>
              <div>
                <div className="text-sm font-semibold text-white">8D 工单：PA66-GF30 来料 PPM 超标</div>
                <div className="text-xs text-red-200 mt-0.5">工单号：QM-2024-0312 · S1 第三批来料</div>
              </div>
              <div className="flex flex-col items-end gap-1">
                <span className="rounded bg-red-300 px-2 py-0.5 text-xs font-bold text-red-900">进行中</span>
                <span className="text-xs text-red-200">剩余 3 天</span>
              </div>
            </div>
            <div className="grid grid-cols-4 divide-x divide-red-100 p-3">
              {[
                { label: "问题等级", value: "高风险", tag: "text-red-600" },
                { label: "来料 PPM", value: "320（目标≤150）", tag: "text-red-600" },
                { label: "根本原因", value: "S1 混料批次管理疏失", tag: "text-slate-600" },
                { label: "对赌扣款", value: "¥48,000", tag: "text-amber-600" },
              ].map((f) => (
                <div key={f.label} className="px-3">
                  <div className="text-xs text-slate-400">{f.label}</div>
                  <div className={`text-xs font-semibold mt-0.5 ${f.tag}`}>{f.value}</div>
                </div>
              ))}
            </div>
          </div>
          {/* 8D 进度 */}
          <div className="grid grid-cols-4 gap-2 mb-3">
            {[
              { step: "D1", label: "团队组建", done: true, color: "bg-green-500" },
              { step: "D2", label: "问题描述", done: true, color: "bg-green-500" },
              { step: "D3", label: "临时措施", done: true, color: "bg-green-500" },
              { step: "D4", label: "根本原因", done: false, active: true, color: "bg-red-500" },
              { step: "D5", label: "永久对策", done: false, color: "bg-slate-300" },
              { step: "D6", label: "实施验证", done: false, color: "bg-slate-300" },
              { step: "D7", label: "预防措施", done: false, color: "bg-slate-300" },
              { step: "D8", label: "团队表彰", done: false, color: "bg-slate-300" },
            ].map((d) => (
              <div key={d.step} className={`rounded border px-2 py-1.5 text-center ${d.done ? "border-green-200 bg-green-50" : d.active ? "border-red-200 bg-red-50" : "border-slate-200 bg-white"}`}>
                <div className={`text-xs font-bold ${d.done ? "text-green-600" : d.active ? "text-red-600" : "text-slate-400"}`}>{d.step}</div>
                <div className={`text-xs mt-0.5 ${d.done ? "text-green-600" : d.active ? "text-red-600" : "text-slate-400"}`}>{d.label}</div>
                <div className={`h-1 w-full rounded-full mt-1 ${d.color}`} />
              </div>
            ))}
          </div>
          {/* 检验记录 */}
          <div className="rounded border border-slate-200 bg-white overflow-hidden">
            <div className="bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-600">最近来料检验记录（SAP ↔ QMS 同步）</div>
            <table className="w-full text-xs">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-2 py-1.5 text-left text-slate-500">来料批次</th>
                  <th className="px-2 py-1.5 text-center text-slate-500">检验结果</th>
                  <th className="px-2 py-1.5 text-center text-slate-500">PPM</th>
                  <th className="px-2 py-1.5 text-left text-slate-500">检验员</th>
                  <th className="px-2 py-1.5 text-center text-slate-500">QMS→SAP</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { batch: "LOT-2024-0312", result: "不合格", ppm: "320", inspector: "质检-王芳", sync: true },
                  { batch: "LOT-2024-0228", result: "合格", ppm: "138", inspector: "质检-王芳", sync: true },
                  { batch: "LOT-2024-0210", result: "合格", ppm: "145", inspector: "质检-李明", sync: true },
                ].map((r) => (
                  <tr key={r.batch} className="border-t border-slate-100">
                    <td className="px-2 py-1.5 text-slate-600">{r.batch}</td>
                    <td className="px-2 py-1.5 text-center"><span className={`rounded px-1.5 py-0.5 text-xs ${r.result === "合格" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>{r.result}</span></td>
                    <td className={`px-2 py-1.5 text-center font-semibold ${r.ppm === "320" ? "text-red-600" : "text-slate-700"}`}>{r.ppm}</td>
                    <td className="px-2 py-1.5 text-slate-500">{r.inspector}</td>
                    <td className="px-2 py-1.5 text-center text-green-600">{r.sync ? "✓ 已同步" : "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

function BIMock({ eventId }: { eventId: string }) {
  const { bg, header, accent } = SYSTEM_STYLES["BI"];
  return (
    <div className={`flex h-full flex-col rounded-xl overflow-hidden border border-slate-200 ${bg}`}>
      <div className={`${header} px-4 py-2.5 flex items-center justify-between`}>
        <div className="flex items-center gap-2">
          <BIIcon />
          <span className="text-sm font-semibold text-white">采购分析 — BI 仪表盘</span>
        </div>
        <div className="text-xs text-sky-100">最后更新：2024-03-15</div>
      </div>
      <div className="flex flex-1 overflow-hidden">
        <div className="w-32 border-r border-slate-200 bg-white p-2 space-y-0.5">
          <div className={`rounded px-2 py-1 text-xs font-semibold ${accent} bg-opacity-10`}>分析主题</div>
          <div className="rounded bg-sky-50 px-2 py-1 text-xs font-medium text-sky-700">供应风险</div>
          <div className="rounded px-2 py-1 text-xs text-slate-500 cursor-pointer">降本追踪</div>
          <div className="rounded px-2 py-1 text-xs text-slate-500 cursor-pointer">供应商绩效</div>
          <div className={`rounded px-2 py-1 text-xs font-semibold text-slate-400 mt-2`}>专项</div>
          <div className="rounded px-2 py-1 text-xs text-slate-500 cursor-pointer">TCO 分析</div>
          <div className="rounded px-2 py-1 text-xs text-slate-500 cursor-pointer">年降传导</div>
        </div>
        <div className="flex-1 overflow-auto p-3">
          <div className="mb-2.5 text-xs text-slate-500">BI 仪表盘 › 供应风险 › Top 50 物料风险矩阵</div>
          {/* KPI 卡片 */}
          <div className="grid grid-cols-4 gap-2 mb-3">
            {[
              { label: "单点供应物料", value: "12 类", color: "text-red-600" },
              { label: "安全库存达标率", value: "76%", color: "text-amber-600" },
              { label: "本年净降本", value: "¥1.2 亿", color: "text-green-600" },
              { label: "单点风险化解", value: "8/12 项", color: "text-sky-600" },
            ].map((k) => (
              <div key={k.label} className="rounded-xl border border-sky-200 bg-white p-2.5 text-center">
                <div className={`text-lg font-bold ${k.color}`}>{k.value}</div>
                <div className="text-xs text-slate-400 mt-0.5">{k.label}</div>
              </div>
            ))}
          </div>
          {/* 风险矩阵 */}
          <div className="rounded-xl border border-slate-200 bg-white overflow-hidden mb-3">
            <div className={`${header} px-3 py-1.5 text-xs font-semibold text-white`}>Top 50 物料风险矩阵</div>
            <div className="p-3">
              <div className="flex items-center gap-3 mb-3">
                <div className="flex items-center gap-1 text-xs text-slate-500">
                  <span className="h-2 w-2 rounded-full bg-red-500" /> 高风险
                </div>
                <div className="flex items-center gap-1 text-xs text-slate-500">
                  <span className="h-2 w-2 rounded-full bg-amber-400" /> 中风险
                </div>
                <div className="flex items-center gap-1 text-xs text-slate-500">
                  <span className="h-2 w-2 rounded-full bg-green-400" /> 低风险
                </div>
              </div>
              <div className="space-y-1.5">
                {[
                  { mat: "PA66-GF30（S1 单点）", risk: "高", impact: "高", col: "bg-red-100 border-red-200", status: "已建立双轨备份" },
                  { mat: "TC3xx MCU（英飞凌）", risk: "高", impact: "高", col: "bg-red-100 border-red-200", status: "国产替代推进中" },
                  { mat: "整车线束（科博达）", risk: "中", impact: "高", col: "bg-amber-50 border-amber-200", status: "二供认证 Q3 完成" },
                  { mat: "铝合金压铸件", risk: "低", impact: "中", col: "bg-green-50 border-green-200", status: "3 家合格供应商" },
                ].map((r) => (
                  <div key={r.mat} className={`flex items-center gap-3 rounded-lg border px-3 py-2 ${r.col}`}>
                    <span className={`h-2 w-2 rounded-full shrink-0 ${r.risk === "高" ? "bg-red-500" : r.risk === "中" ? "bg-amber-400" : "bg-green-400"}`} />
                    <span className="text-xs font-medium text-slate-700 w-52">{r.mat}</span>
                    <span className={`text-xs px-1.5 py-0.5 rounded ${
                      r.risk === "高" ? "bg-red-200 text-red-700" : r.risk === "中" ? "bg-amber-200 text-amber-700" : "bg-green-200 text-green-700"
                    }`}>{r.risk}风险</span>
                    <span className="text-xs text-slate-500 flex-1">{r.status}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          {/* TCO 趋势 */}
          <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
            <div className={`${header} px-3 py-1.5 text-xs font-semibold text-white`}>PA66-GF30 TCO 趋势（24 个月）</div>
            <div className="p-3 flex items-end gap-1 h-24">
              {[60, 62, 61, 63, 65, 64, 60, 58, 57, 55, 54, 52, 51, 50, 49, 47, 45, 44, 43, 42, 42, 42, 42, 42].map((v, i) => (
                <div key={i} className="flex-1 rounded-t" style={{
                  height: `${v / 60 * 100}%`,
                  backgroundColor: i >= 18 ? "#16A34A" : "#8B5CF6",
                  opacity: 0.7,
                }} />
              ))}
              <div className="ml-3 flex flex-col justify-between text-xs text-slate-400">
                <span>T-18</span>
                <span>T-6</span>
                <span>T+18</span>
              </div>
            </div>
            <div className="px-3 pb-2 flex items-center gap-4 text-xs text-slate-500">
              <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-sm bg-violet-400" /> 采购价</span>
              <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-sm bg-green-400" /> TCO（含质量/物流）</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// 系统渲染分发器
// ============================================================
function PMSMock({ eventId }: { eventId: string }) {
  const { bg, header, accent } = SYSTEM_STYLES["PMS"];
  return (
    <div className={`flex h-full flex-col rounded-xl overflow-hidden border border-slate-200 ${bg}`}>
      <div className={`${header} px-4 py-2.5 flex items-center justify-between`}>
        <div className="flex items-center gap-2">
          <PMSIcon />
          <span className="text-sm font-semibold text-white">项目管理 — PMS 系统</span>
        </div>
        <div className="text-xs text-cyan-100">项目编号：PRJ-2024-A1 · 进气歧管</div>
      </div>
      <div className="flex flex-1 overflow-hidden">
        <div className="w-32 border-r border-slate-200 bg-white p-2 space-y-0.5">
          <div className={`rounded px-2 py-1 text-xs font-semibold ${accent} bg-opacity-10`}>项目视图</div>
          <div className="rounded bg-cyan-50 px-2 py-1 text-xs font-medium text-cyan-700">WBS 任务</div>
          <div className="rounded px-2 py-1 text-xs text-slate-500 cursor-pointer">甘特图</div>
          <div className="rounded px-2 py-1 text-xs text-slate-500 cursor-pointer">交付物</div>
          <div className={`rounded px-2 py-1 text-xs font-semibold text-slate-400 mt-2`}>节点</div>
          <div className="rounded px-2 py-1 text-xs text-slate-500 cursor-pointer">里程碑</div>
        </div>
        <div className="flex-1 overflow-auto p-3">
          <div className="mb-2.5 text-xs text-slate-500">项目视图 › WBS 任务 › 物料定点节点</div>
          {/* 项目概览 */}
          <div className="rounded-xl border border-cyan-200 bg-white overflow-hidden mb-3">
            <div className={`${header} px-4 py-2.5 flex items-center justify-between`}>
              <div>
                <div className="text-sm font-semibold text-white">PRJ-2024-A1 · 进气歧管 PA66-GF30</div>
                <div className="text-xs text-cyan-100 mt-0.5">客户：OEM-A · SOP 节点 T+14 个月</div>
              </div>
              <div className="flex items-center gap-2">
                <span className="rounded bg-green-300 px-2 py-0.5 text-xs font-semibold text-green-800">正常</span>
              </div>
            </div>
            <div className="grid grid-cols-4 divide-x divide-cyan-100 p-3">
              {[
                { label: "项目阶段", value: "SOURCING", tag: "text-cyan-700" },
                { label: "SOP 节点", value: "T+14 周", tag: "text-slate-600" },
                { label: "物料定点", value: "S1（主）+S2（备）", tag: "text-cyan-700" },
                { label: "客户对接", value: "OEM-A 李工", tag: "text-slate-600" },
              ].map((f) => (
                <div key={f.label} className="px-3">
                  <div className="text-xs text-slate-400">{f.label}</div>
                  <div className={`text-xs font-semibold mt-0.5 ${f.tag}`}>{f.value}</div>
                </div>
              ))}
            </div>
          </div>
          {/* WBS 甘特图 */}
          <div className="rounded border border-slate-200 bg-white overflow-hidden mb-3">
            <div className="bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-600">WBS 任务甘特图（部分）</div>
            <div className="p-3 space-y-1.5">
              {[
                { task: "1.1 ESI 提前介入", start: 0, end: 4, status: "done" },
                { task: "1.2 BOM 翻译确认", start: 2, end: 6, status: "done" },
                { task: "2.1 供应商认证 S1", start: 6, end: 12, status: "done" },
                { task: "2.2 供应商认证 S2", start: 8, end: 18, status: "active" },
                { task: "3.1 价格谈判", start: 12, end: 18, status: "active" },
                { task: "3.2 合同签署", start: 16, end: 20, status: "pending" },
                { task: "4.1 PPAP 提交", start: 20, end: 24, status: "pending" },
              ].map((g) => (
                <div key={g.task} className="flex items-center gap-2 text-xs">
                  <div className="w-32 text-slate-600 shrink-0">{g.task}</div>
                  <div className="flex-1 relative h-5 bg-slate-50 rounded">
                    <div
                      className={`absolute h-5 rounded ${
                        g.status === "done" ? "bg-green-400" :
                        g.status === "active" ? "bg-cyan-500" : "bg-slate-300"
                      }`}
                      style={{ left: `${g.start * 4}%`, width: `${(g.end - g.start) * 4}%` }}
                    />
                    <div className="absolute inset-0 flex items-center px-1.5 text-xs text-white font-medium">
                      T-{24 - g.start}~T-{24 - g.end}
                    </div>
                  </div>
                  <div className="w-12 text-right">
                    {g.status === "done" && <span className="text-green-600">✓</span>}
                    {g.status === "active" && <span className="rounded bg-cyan-100 text-cyan-700 px-1.5">进行</span>}
                    {g.status === "pending" && <span className="text-slate-400">—</span>}
                  </div>
                </div>
              ))}
            </div>
          </div>
          {/* 客户对接记录 */}
          <div className="rounded border border-slate-200 bg-white overflow-hidden">
            <div className="bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-600">客户对接记录（OEM-A）</div>
            <div className="divide-y divide-slate-100">
              {[
                { time: "2024-03-15 16:00", action: "向 OEM-A 发送定点决策记录（EDI 推送）", owner: "BP-李强", sys: "EDI" },
                { time: "2024-03-12 10:30", action: "OEM-A 工艺工程师确认 PA66-GF30 规格 OK", owner: "BP-李强", sys: "PMS" },
                { time: "2024-03-08 14:00", action: "OEM-A 采购 SQE 启动 PPAP 文件包审核", owner: "BP-李强", sys: "QMS" },
              ].map((r) => (
                <div key={r.time} className="flex items-center gap-3 px-3 py-2 text-xs">
                  <span className="text-slate-400 shrink-0 w-28">{r.time}</span>
                  <span className="text-slate-700 flex-1">{r.action}</span>
                  <span className="text-slate-500 shrink-0 w-16">{r.owner}</span>
                  <span className="rounded bg-slate-100 text-slate-500 px-1.5 py-0.5 shrink-0">{r.sys}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function WMSMock({ eventId }: { eventId: string }) {
  const { bg, header, accent } = SYSTEM_STYLES["WMS"];
  return (
    <div className={`flex h-full flex-col rounded-xl overflow-hidden border border-slate-200 ${bg}`}>
      <div className={`${header} px-4 py-2.5 flex items-center justify-between`}>
        <div className="flex items-center gap-2">
          <WMSIcon />
          <span className="text-sm font-semibold text-white">仓储管理 — WMS 系统</span>
        </div>
        <div className="text-xs text-violet-100">仓库：华翔一厂 · DC-01</div>
      </div>
      <div className="flex flex-1 overflow-hidden">
        <div className="w-32 border-r border-slate-200 bg-white p-2 space-y-0.5">
          <div className={`rounded px-2 py-1 text-xs font-semibold ${accent} bg-opacity-10`}>库存</div>
          <div className="rounded bg-violet-50 px-2 py-1 text-xs font-medium text-violet-700">库位查询</div>
          <div className="rounded px-2 py-1 text-xs text-slate-500 cursor-pointer">收发货</div>
          <div className="rounded px-2 py-1 text-xs text-slate-500 cursor-pointer">盘点</div>
          <div className={`rounded px-2 py-1 text-xs font-semibold text-slate-400 mt-2`}>预警</div>
          <div className="rounded px-2 py-1 text-xs text-slate-500 cursor-pointer">安全库存</div>
        </div>
        <div className="flex-1 overflow-auto p-3">
          <div className="mb-2.5 text-xs text-slate-500">库存 › 库位查询 › MTRL-8832 PA66-GF30</div>
          {/* 库存概况 */}
          <div className="grid grid-cols-4 gap-2 mb-3">
            {[
              { label: "在手库存", value: "2,180 kg", color: "text-violet-700" },
              { label: "安全库存", value: "3,200 kg", color: "text-slate-500" },
              { label: "可用库存", value: "1,640 kg", color: "text-rose-600" },
              { label: "覆盖周数", value: "3.2 周", color: "text-rose-600" },
            ].map((k) => (
              <div key={k.label} className="rounded-xl border border-violet-200 bg-white p-2.5 text-center">
                <div className={`text-lg font-bold ${k.color}`}>{k.value}</div>
                <div className="text-xs text-slate-400 mt-0.5">{k.label}</div>
              </div>
            ))}
          </div>
          {/* 库位分布 */}
          <div className="rounded border border-slate-200 bg-white overflow-hidden mb-3">
            <div className="bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-600">库位分布</div>
            <table className="w-full text-xs">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-2 py-1.5 text-left text-slate-500">库位</th>
                  <th className="px-2 py-1.5 text-left text-slate-500">物料</th>
                  <th className="px-2 py-1.5 text-right text-slate-500">数量(kg)</th>
                  <th className="px-2 py-1.5 text-left text-slate-500">入库日</th>
                  <th className="px-2 py-1.5 text-center text-slate-500">状态</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100 bg-rose-50">
                  <td className="px-2 py-1.5 text-slate-600">A-03-12</td>
                  <td className="px-2 py-1.5 text-slate-700 font-medium">PA66-GF30 主料</td>
                  <td className="px-2 py-1.5 text-right font-bold text-rose-600">820</td>
                  <td className="px-2 py-1.5 text-slate-500">2024-03-10</td>
                  <td className="px-2 py-1.5 text-center"><span className="rounded bg-rose-100 text-rose-700 px-1.5">低于安全</span></td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="px-2 py-1.5 text-slate-600">A-03-13</td>
                  <td className="px-2 py-1.5 text-slate-700 font-medium">PA66-GF30 主料</td>
                  <td className="px-2 py-1.5 text-right text-slate-700">1,360</td>
                  <td className="px-2 py-1.5 text-slate-500">2024-02-28</td>
                  <td className="px-2 py-1.5 text-center"><span className="rounded bg-green-100 text-green-700 px-1.5">正常</span></td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="px-2 py-1.5 text-slate-600">B-05-02</td>
                  <td className="px-2 py-1.5 text-slate-700 font-medium">色母粒（黑）</td>
                  <td className="px-2 py-1.5 text-right text-slate-700">210</td>
                  <td className="px-2 py-1.5 text-slate-500">2024-03-05</td>
                  <td className="px-2 py-1.5 text-center"><span className="rounded bg-green-100 text-green-700 px-1.5">正常</span></td>
                </tr>
              </tbody>
            </table>
          </div>
          {/* 预警 */}
          <div className="rounded border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs text-rose-700 flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-rose-500 shrink-0" />
            <span>PA66-GF30 主料可用库存 <strong>1,640 kg</strong>，已低于安全库存 3,200 kg，触发紧急补货预警</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function OAMock({ eventId }: { eventId: string }) {
  const { bg, header, accent } = SYSTEM_STYLES["OA"];
  return (
    <div className={`flex h-full flex-col rounded-xl overflow-hidden border border-slate-200 ${bg}`}>
      <div className={`${header} px-4 py-2.5 flex items-center justify-between`}>
        <div className="flex items-center gap-2">
          <CLMIcon />
          <span className="text-sm font-semibold text-white">办公自动化 — OA / 审批流</span>
        </div>
        <div className="text-xs text-slate-300">流程编号：WF-2024-0312-04</div>
      </div>
      <div className="flex flex-1 overflow-hidden">
        <div className="w-32 border-r border-slate-200 bg-white p-2 space-y-0.5">
          <div className={`rounded px-2 py-1 text-xs font-semibold ${accent} bg-opacity-10`}>审批流</div>
          <div className="rounded bg-slate-100 px-2 py-1 text-xs font-medium text-slate-700">我的待办</div>
          <div className="rounded px-2 py-1 text-xs text-slate-500 cursor-pointer">已发起</div>
          <div className="rounded px-2 py-1 text-xs text-slate-500 cursor-pointer">已完成</div>
        </div>
        <div className="flex-1 overflow-auto p-3">
          <div className="mb-2.5 text-xs text-slate-500">我的待办 › 紧急付款特批申请</div>
          <div className="rounded-xl border border-slate-200 bg-white overflow-hidden mb-3">
            <div className={`${header} px-4 py-2.5 flex items-center justify-between`}>
              <div>
                <div className="text-sm font-semibold text-white">紧急付款特批 · S2 紧急采购</div>
                <div className="text-xs text-slate-300 mt-0.5">触发：T+18 断供危机 · 紧急供货</div>
              </div>
              <span className="rounded bg-rose-300 px-2 py-0.5 text-xs font-bold text-rose-900">紧急</span>
            </div>
            <div className="grid grid-cols-3 divide-x divide-slate-100 p-3">
              {[
                { label: "付款金额", value: "¥ 248,000" },
                { label: "付款条款", value: "T+7 天（破例）" },
                { label: "原条款", value: "T+60 天" },
              ].map((f) => (
                <div key={f.label} className="px-3">
                  <div className="text-xs text-slate-400">{f.label}</div>
                  <div className="text-xs font-semibold text-slate-700 mt-0.5">{f.value}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded border border-slate-200 bg-white overflow-hidden">
            <div className="bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-600">审批节点</div>
            <div className="p-3 space-y-2">
              {[
                { role: "SSC 发起人", name: "SSC-张明", status: "已提交", time: "03-18 09:00", color: "text-green-600" },
                { role: "SSC 主管", name: "SSC-李华", status: "已审批", time: "03-18 10:30", color: "text-green-600" },
                { role: "财务经理", name: "财务-陈总", status: "审批中", time: "", color: "text-amber-600" },
                { role: "采购 VP", name: "VP-陈总", status: "待审批", time: "", color: "text-slate-400" },
              ].map((step) => (
                <div key={step.role} className="flex items-center gap-3 text-xs">
                  <div className="w-20 text-slate-500">{step.role}</div>
                  <div className="w-24 text-slate-700 font-medium">{step.name}</div>
                  <div className={`w-16 font-semibold ${step.color}`}>{step.status}</div>
                  <div className="text-slate-400">{step.time && `2024-${step.time}`}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function CostModelMock({ eventId }: { eventId: string }) {
  const { bg, header, accent } = SYSTEM_STYLES["Cost Model"];
  return (
    <div className={`flex h-full flex-col rounded-xl overflow-hidden border border-slate-200 ${bg}`}>
      <div className={`${header} px-4 py-2.5 flex items-center justify-between`}>
        <div className="flex items-center gap-2">
          <BIIcon />
          <span className="text-sm font-semibold text-white">TCO 成本模型 — Cost Model</span>
        </div>
        <div className="text-xs text-amber-100">物料：PA66-GF30</div>
      </div>
      <div className="flex flex-1 overflow-hidden">
        <div className="w-32 border-r border-slate-200 bg-white p-2 space-y-0.5">
          <div className={`rounded px-2 py-1 text-xs font-semibold ${accent} bg-opacity-10`}>模型</div>
          <div className="rounded bg-amber-50 px-2 py-1 text-xs font-medium text-amber-700">TCO 拆解</div>
          <div className="rounded px-2 py-1 text-xs text-slate-500 cursor-pointer">报价对比</div>
          <div className="rounded px-2 py-1 text-xs text-slate-500 cursor-pointer">Should-Cost</div>
        </div>
        <div className="flex-1 overflow-auto p-3">
          <div className="mb-2.5 text-xs text-slate-500">TCO 拆解 › 报价 vs Should-Cost › PA66-GF30</div>
          {/* TCO 拆解 */}
          <div className="rounded-xl border border-amber-200 bg-white overflow-hidden mb-3">
            <div className={`${header} px-4 py-2.5 flex items-center justify-between`}>
              <span className="text-sm font-semibold text-white">TCO 拆解对比</span>
              <span className="rounded bg-amber-300 px-2 py-0.5 text-xs font-semibold text-amber-900">基准 42.5 元/kg</span>
            </div>
            <div className="p-3 space-y-2">
              {[
                { item: "原料成本", should: 26, actual: 28, diff: "+2" },
                { item: "加工费", should: 6, actual: 7.5, diff: "+1.5" },
                { item: "技术服务费", should: 1.5, actual: 5, diff: "+3.5" },
                { item: "物流仓储", should: 2, actual: 2, diff: "0" },
                { item: "质量成本 PPM", should: 2, actual: 2, diff: "0" },
                { item: "管理/利润", should: 5, actual: 5, diff: "0" },
              ].map((r) => (
                <div key={r.item} className="grid grid-cols-12 items-center gap-2 text-xs">
                  <div className="col-span-3 text-slate-600">{r.item}</div>
                  <div className="col-span-7 flex items-center gap-1">
                    <div className="flex-1 h-2 rounded-full bg-slate-100">
                      <div className="h-2 rounded-full bg-amber-400" style={{ width: `${(r.should / 30) * 100}%` }} />
                    </div>
                    <div className="flex-1 h-2 rounded-full bg-slate-100">
                      <div className="h-2 rounded-full bg-rose-400" style={{ width: `${(r.actual / 30) * 100}%` }} />
                    </div>
                  </div>
                  <div className="col-span-1 text-slate-400">应 {r.should}</div>
                  <div className="col-span-1 text-right font-mono">
                    {r.diff === "0" ? (
                      <span className="text-slate-500">实 {r.actual}</span>
                    ) : (
                      <span className="text-rose-600 font-semibold">实 {r.actual} ({r.diff})</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
            <div className="px-3 pb-3 flex items-center gap-4 text-xs text-slate-500">
              <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-sm bg-amber-400" /> Should-Cost 基准</span>
              <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-sm bg-rose-400" /> S1 实际报价</span>
            </div>
          </div>
          {/* 谈判目标 */}
          <div className="rounded border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs text-rose-700 flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-rose-500 shrink-0" />
            <span><strong>谈判建议</strong>：技术服务费虚高 3.5 元/kg，可议价空间最大。目标：将总报价压至 42.5 元/kg（基准），年化节约 480 万</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function SystemRenderer({ system, eventId }: { system: string; eventId: string }) {
  if (system === "SAP S/4" || system === "SAP S/4HANA") return <SAPS4Mock eventId={eventId} />;
  if (system === "SRM") return <SRMMock eventId={eventId} />;
  if (system === "CLM") return <CLMMock eventId={eventId} />;
  if (system === "PLM") return <PLMMock eventId={eventId} />;
  if (system === "QMS") return <QMSMock eventId={eventId} />;
  if (system === "BI" || system === "BI 系统") return <BIMock eventId={eventId} />;
  if (system === "PMS") return <PMSMock eventId={eventId} />;
  if (system === "WMS") return <WMSMock eventId={eventId} />;
  if (system === "OA") return <OAMock eventId={eventId} />;
  if (system === "Cost Model") return <CostModelMock eventId={eventId} />;
  return (
    <div className="flex items-center justify-center h-full text-slate-400 text-sm">
      暂未配置 {system} 界面
    </div>
  );
}

// ============================================================
// 主 Modal 组件
// ============================================================
export function SystemModal({
  event,
  role = "COE",
  onClose,
}: {
  event: Event;
  role?: "COE" | "BP" | "SSC";
  onClose: () => void;
}) {
  // 根据角色筛选并排序：主操作系统优先
  const priority = ROLE_PRIMARY_SYSTEMS[role] || [];
  // 按角色主系统顺序排列：primary 列表中的优先 + 按 primary 顺序 + 非 primary 跟随
  const sortedSystems = [
    ...priority.filter((s) => event.systems.includes(s)),
    ...event.systems.filter((s) => !priority.includes(s)),
  ];
  const [activeSystem, setActiveSystem] = useState(sortedSystems[0] || event.systems[0] || "SAP S/4");
  const [closing, setClosing] = useState(false);

  function handleClose() {
    setClosing(true);
    setTimeout(onClose, 150);
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") handleClose(); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  // 切换事件时重置默认系统
  useEffect(() => {
    setActiveSystem(sortedSystems[0] || event.systems[0] || "SAP S/4");
  }, [event.id, role]);

  const roleData = event[role.toLowerCase() as "coe" | "bp" | "ssc"];
  const roleTone = ROLE_TONE[role];

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-opacity duration-150 ${
        closing ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
      onClick={(e) => { if (e.target === e.currentTarget) handleClose(); }}
    >
      {/* 遮罩 */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />

      {/* 弹窗主体 */}
      <div className="relative z-10 flex flex-col w-full max-w-6xl h-[85vh] rounded-2xl overflow-hidden shadow-2xl border border-slate-200">

        {/* 弹窗头部 */}
        <div className="shrink-0 bg-slate-800 px-5 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className={`rounded px-2 py-0.5 text-xs font-bold text-white ${roleTone.header}`}>
              {role}
            </span>
            <span className="text-sm font-semibold text-white">{event.title}</span>
            <span className="text-xs text-slate-400 border border-slate-600 rounded px-1.5 py-0.5">{event.week}</span>
          </div>
          <div className="flex items-center gap-3">
            {/* 系统切换标签 */}
            <div className="flex items-center gap-1 mr-4">
              {sortedSystems.map((sys) => {
                const isPrimary = priority.includes(sys);
                return (
                  <button
                    key={sys}
                    onClick={() => setActiveSystem(sys)}
                    className={`px-2.5 py-1 rounded text-xs font-medium transition-all flex items-center gap-1 ${
                      activeSystem === sys
                        ? "bg-white text-slate-800"
                        : isPrimary
                          ? "bg-slate-600 text-white hover:bg-slate-500"
                          : "bg-slate-700 text-slate-300 hover:bg-slate-600"
                    }`}
                  >
                    {isPrimary && <span className="h-1 w-1 rounded-full bg-emerald-400" />}
                    {sys}
                  </button>
                );
              })}
            </div>
            <button
              onClick={handleClose}
              className="h-7 w-7 rounded flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-700 transition-colors text-lg leading-none"
              aria-label="关闭"
            >
              ×
            </button>
          </div>
        </div>

        {/* SOP 落地说明条（按角色显示） */}
        <div className={`shrink-0 ${roleTone.bg} border-b border-slate-100 px-5 py-2 flex items-start gap-3`}>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-0.5">
              <span className={`text-xs font-semibold ${roleTone.accent}`}>{role} · SOP 落地动作</span>
              <span className="text-slate-300">|</span>
              <span className="text-xs text-slate-500">{roleData.action}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-rose-600">SOP 管控要点</span>
              <span className="text-slate-300">|</span>
              <span className="text-xs text-slate-500">{roleData.concern}</span>
            </div>
          </div>
          <div className="shrink-0 flex items-center gap-2 text-xs text-emerald-600">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            成果：{roleData.output.split("；")[0]}
          </div>
        </div>

        {/* 系统界面区域 */}
        <div className="flex-1 overflow-hidden p-3 bg-slate-100">
          <div className="h-full rounded-xl overflow-hidden shadow-inner">
            <SystemRenderer system={activeSystem} eventId={event.id} />
          </div>
        </div>

        {/* 底部操作提示 */}
        <div className="shrink-0 bg-slate-800 px-5 py-2 flex items-center justify-between">
          <div className="flex items-center gap-4 text-xs text-slate-400">
            <span>当前角色：<strong className="text-white">{role} · {ROLE_LABEL[role]}</strong></span>
            <span className="text-slate-600">·</span>
            <span>当前系统：<strong className="text-white">{activeSystem}</strong></span>
            <span className="text-slate-600">·</span>
            <span>ESC 关闭</span>
          </div>
          <div className="text-xs text-emerald-400 flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            {priority.includes(activeSystem) ? "主操作系统" : "关联系统"} · {event.systems.length} 个系统联动
          </div>
        </div>
      </div>
    </div>
  );
}
