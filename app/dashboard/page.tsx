"use client";
import { Card } from "@/components/Card";
import { Pill } from "@/components/Pill";
import { Section } from "@/components/Section";
import {
  PROJECT_META,
  WORK_BREAKDOWN,
  EXEC_KPIS,
  ALERTS,
  CATEGORIES_PILOT,
  BGBU_COMPARISON,
  MATURITY,
  CATEGORY_SUPPLIER_STRUCTURE,
  type Bgbu,
  type Kpi,
} from "@/lib/dashboard-data";
import { useState } from "react";

// ============================================================
// 头部：项目状态总览 Banner
// ============================================================
function HeaderBanner() {
  const { currentWeek, totalWeeks, deadline, overallProgress, scope } = PROJECT_META;
  const daysLeft = Math.max(
    0,
    Math.ceil(
      (new Date(decodeURIComponent("2026-07-31")).getTime() - new Date("2026-06-15").getTime()) /
        (1000 * 60 * 60 * 24),
    ),
  );
  return (
    <div className="mb-8 overflow-hidden rounded-2xl border border-line bg-gradient-to-br from-slate-800 via-slate-700 to-slate-800 text-white">
      <div className="grid grid-cols-1 gap-6 p-7 md:grid-cols-12">
        {/* 左侧：项目元信息 */}
        <div className="md:col-span-7">
          <div className="flex items-center gap-2 mb-3">
            <span className="rounded bg-emerald-500/20 px-2 py-0.5 text-xs font-bold text-emerald-300 border border-emerald-400/30">
              进行中
            </span>
            <span className="rounded bg-blue-500/20 px-2 py-0.5 text-xs font-bold text-blue-300 border border-blue-400/30">
              试点阶段
            </span>
            <span className="text-xs text-slate-300">一期落地</span>
          </div>
          <h1 className="text-2xl font-bold leading-tight">{PROJECT_META.name}</h1>
          <p className="mt-2 text-sm text-slate-300 leading-relaxed">{scope}</p>
          <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-5">
            <div className="rounded-lg border border-white/10 bg-white/5 p-3">
              <div className="text-xs text-slate-400">当前周次</div>
              <div className="mt-1 flex items-baseline gap-1">
                <span className="text-2xl font-bold">W{currentWeek}</span>
                <span className="text-sm text-slate-400">/ {totalWeeks}</span>
              </div>
            </div>
            <div className="rounded-lg border border-white/10 bg-white/5 p-3">
              <div className="text-xs text-slate-400">距交付节点</div>
              <div className="mt-1 flex items-baseline gap-1">
                <span className="text-2xl font-bold">{daysLeft}</span>
                <span className="text-sm text-slate-400">天</span>
              </div>
            </div>
            <div className="rounded-lg border border-white/10 bg-white/5 p-3">
              <div className="text-xs text-slate-400">整体进度</div>
              <div className="mt-1 flex items-baseline gap-1">
                <span className="text-2xl font-bold">{Math.round(overallProgress * 100)}</span>
                <span className="text-sm text-slate-400">%</span>
              </div>
            </div>
            <div className="rounded-lg border border-emerald-400/30 bg-emerald-500/10 p-3">
              <div className="text-xs text-emerald-400">年采购额（试点）</div>
              <div className="mt-1 flex items-baseline gap-1">
                <span className="text-2xl font-bold text-emerald-300">12.3</span>
                <span className="text-sm text-emerald-400">亿</span>
              </div>
              <div className="text-xs text-emerald-500/70 mt-0.5">全集团 45 亿</div>
            </div>
            <div className="rounded-lg border border-emerald-400/30 bg-emerald-500/10 p-3">
              <div className="text-xs text-emerald-400">本年 TCO 降本</div>
              <div className="mt-1 flex items-baseline gap-1">
                <span className="text-2xl font-bold text-emerald-300">2.4</span>
                <span className="text-sm text-emerald-400">亿</span>
              </div>
              <div className="text-xs text-emerald-500/70 mt-0.5">目标 7 亿</div>
            </div>
          </div>
        </div>
        {/* 右侧：进度环 + 里程碑 */}
        <div className="md:col-span-5">
          <div className="rounded-lg border border-white/10 bg-white/5 p-4 h-full">
            <div className="text-xs text-slate-400 mb-2">交付里程碑</div>
            <div className="space-y-2 text-xs">
              {[
                { week: 2, name: "现状盘点完成", done: true },
                { week: 4, name: "品类字典 v1.0", done: true },
                { week: 6, name: "3 大品类集采落地", done: false, current: true },
                { week: 7, name: "三支柱 SOP 落地", done: false },
                { week: 8, name: "驾驶舱 + 汇报评审", done: false },
              ].map((m) => (
                <div key={m.week} className="flex items-center gap-2">
                  <div
                    className={`h-4 w-4 rounded-full flex items-center justify-center text-xs ${
                      m.done
                        ? "bg-emerald-500 text-white"
                        : m.current
                          ? "bg-amber-500 text-white"
                          : "bg-slate-600 text-slate-400"
                    }`}
                  >
                    {m.done ? "✓" : m.week}
                  </div>
                  <span
                    className={
                      m.done
                        ? "text-slate-300 line-through"
                        : m.current
                          ? "text-amber-300 font-medium"
                          : "text-slate-400"
                    }
                  >
                    W{m.week} · {m.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      {/* 进度条 */}
      <div className="px-7 pb-5">
        <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-amber-400"
            style={{ width: `${overallProgress * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
}

// ============================================================
// 高管驾驶舱 KPI 卡
// ============================================================
function KpiCard({ k, onDrill }: { k: (typeof EXEC_KPIS)[number]; onDrill: () => void }) {
  const ratio = k.direction === "up" ? k.value / k.target : k.target / Math.max(k.value, 0.1);
  const ratioClamped = Math.min(1, ratio);
  const statusColor = {
    green: { dot: "bg-emerald-500", text: "text-emerald-700", bg: "bg-emerald-50", border: "border-emerald-200" },
    amber: { dot: "bg-amber-500", text: "text-amber-700", bg: "bg-amber-50", border: "border-amber-200" },
    red: { dot: "bg-rose-500", text: "text-rose-700", bg: "bg-rose-50", border: "border-rose-200" },
  }[k.status];

  const deltaUp = k.delta > 0;
  const isPositive = k.direction === "up" ? deltaUp : !deltaUp;

  return (
    <Card
      className={`${statusColor.border} ${statusColor.bg} border cursor-pointer hover:shadow-md transition-shadow`}
      onClick={k.drilldown ? onDrill : undefined}
    >
      <div className="flex items-start justify-between mb-2">
        <div className="flex items-center gap-1.5">
          <span className={`h-2 w-2 rounded-full ${statusColor.dot}`} />
          <span className="text-xs text-slate-500">{k.code}</span>
        </div>
        <span className={`text-xs font-semibold ${statusColor.text}`}>
          {k.status === "green" ? "达标" : k.status === "amber" ? "关注" : "预警"}
        </span>
      </div>
      <div className="text-xs text-slate-500">{k.name}</div>
      <div className="mt-1 flex items-baseline gap-1.5">
        <span className="text-2xl font-bold text-ink">{k.value}</span>
        <span className="text-sm text-slate-500">{k.unit}</span>
        <span className={`ml-auto text-xs ${isPositive ? "text-emerald-600" : "text-rose-600"}`}>
          {deltaUp ? "↑" : "↓"} {Math.abs(k.delta)} {k.unit} {k.deltaLabel}
        </span>
      </div>
      <div className="mt-2 h-1.5 w-full rounded-full bg-white overflow-hidden">
        <div
          className={`h-full rounded-full ${
            k.status === "green" ? "bg-emerald-500" : k.status === "amber" ? "bg-amber-500" : "bg-rose-500"
          }`}
          style={{ width: `${ratioClamped * 100}%` }}
        />
      </div>
      <div className="mt-1 flex justify-between text-xs text-slate-400">
        <span>目标 {k.target} {k.unit}</span>
        <span>达成 {(ratioClamped * 100).toFixed(0)}%</span>
      </div>
      <div className="mt-2 pt-2 border-t border-slate-200/60 text-xs text-slate-500 leading-relaxed">
        💡 {k.comment}
        {k.drilldown && (
          <span className="ml-2 text-blue-500 font-medium hover:underline">→ 下钻详情</span>
        )}
      </div>
    </Card>
  );
}

// ============================================================
// KPI 下钻弹窗
// ============================================================
function DrilldownModal({ kpi, onClose }: { kpi: Kpi; onClose: () => void }) {
  const d = kpi.drilldown;
  if (!d) return null;

  const { bgbu, trend, breakdown } = d;
  const maxBgbu = Math.max(...bgbu.map((b) => b.value));
  const minBgbu = Math.min(...bgbu.map((b) => b.value));
  const trendMax = Math.max(...trend.map((t) => t.value));
  const trendMin = Math.min(...trend.map((t) => t.value));
  const trendSpan = trendMax - trendMin;

  const statusColor = {
    green: { bar: "bg-emerald-500", text: "text-emerald-700", border: "border-emerald-200" },
    amber: { bar: "bg-amber-500", text: "text-amber-700", border: "border-amber-200" },
    red: { bar: "bg-rose-500", text: "text-rose-700", border: "border-rose-200" },
  }[kpi.status];

  const closeOnBackdrop = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm"
      onClick={closeOnBackdrop}
    >
      <div className="relative w-[680px] max-h-[88vh] overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl">
        {/* 头部 */}
        <div className={`sticky top-0 z-10 rounded-t-2xl border-b px-6 py-4 flex items-start justify-between ${statusColor.border} bg-white`}>
          <div>
            <div className="flex items-center gap-2">
              <span className={`h-2 w-2 rounded-full ${statusColor.bar}`} />
              <span className="text-xs text-slate-500 font-mono">{kpi.code}</span>
              <span className={`rounded px-1.5 py-0.5 text-xs font-semibold ${statusColor.text} bg-opacity-10`}
                style={{
                  backgroundColor: kpi.status === "green" ? "#dcfce7" : kpi.status === "amber" ? "#fef3c7" : "#ffe4e6",
                  color: kpi.status === "green" ? "#15803d" : kpi.status === "amber" ? "#b45309" : "#be123c",
                }}>
                {kpi.status === "green" ? "达标" : kpi.status === "amber" ? "关注" : "预警"}
              </span>
            </div>
            <div className="mt-1 text-lg font-bold text-ink">{kpi.name}</div>
            <div className="mt-0.5 text-xs text-slate-500">
              当前 <strong className="text-ink">{kpi.value} {kpi.unit}</strong>
              {" "} · 目标 <strong className="text-ink">{kpi.target} {kpi.unit}</strong>
              {" "} · 口径：{kpi.formula}
            </div>
          </div>
          <button
            onClick={onClose}
            className="ml-4 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-500 hover:bg-slate-50 shrink-0"
          >
            关闭
          </button>
        </div>

        <div className="px-6 py-5 space-y-5">
          {/* BGBU 横向对比 */}
          <div>
            <div className="mb-2 text-xs font-semibold text-slate-500 uppercase tracking-wide">BGBU 对比</div>
            <div className="space-y-2">
              {bgbu.map((b) => {
                const pct = kpi.direction === "down"
                  ? (1 - b.value / maxBgbu) * 100
                  : (b.value / maxBgbu) * 100;
                const isMax = b.value === maxBgbu;
                return (
                  <div key={b.name} className="flex items-center gap-3">
                    <span className="w-14 text-xs text-slate-600 font-medium">{b.name}</span>
                    <div className="flex-1 h-6 rounded-md bg-slate-100 overflow-hidden relative">
                      <div
                        className={`h-full rounded-md flex items-center justify-end pr-2 ${
                          isMax ? `${statusColor.bar} text-white` : "bg-slate-300 text-slate-600"
                        }`}
                        style={{ width: `${pct}%` }}
                      >
                        <span className="text-xs font-semibold whitespace-nowrap">
                          {b.value} {kpi.unit}
                        </span>
                      </div>
                    </div>
                    {b.value === minBgbu && kpi.direction === "down" && (
                      <span className="text-xs rounded bg-rose-50 text-rose-600 px-1.5 py-0.5">短板</span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* 6月趋势 */}
          <div>
            <div className="mb-2 text-xs font-semibold text-slate-500 uppercase tracking-wide">近 6 月趋势</div>
            <div className="flex items-end gap-1 h-20">
              {trend.map((t, i) => {
                const pct = trendSpan > 0 ? (t.value - trendMin) / trendSpan : 0.5;
                const isCurrent = i === trend.length - 1;
                return (
                  <div key={t.month} className="flex-1 flex flex-col items-center gap-1">
                    <div className="w-full flex flex-col items-center justify-end h-14">
                      <div
                        className={`w-full rounded-t-sm ${
                          isCurrent ? `${statusColor.bar}` : "bg-slate-200"
                        }`}
                        style={{ height: `${Math.max(pct * 100, 6)}%` }}
                      />
                    </div>
                    <span className={`text-xs ${isCurrent ? "font-bold text-ink" : "text-slate-400"}`}>
                      {t.month}
                    </span>
                    <span className={`text-xs font-semibold ${isCurrent ? statusColor.text : "text-slate-500"}`}>
                      {t.value}
                    </span>
                  </div>
                );
              })}
            </div>
            {/* 趋势指引 */}
            <div className="mt-2 flex items-center gap-2 text-xs text-slate-500">
              <span className={`rounded ${statusColor.bar} text-white px-1.5 py-0.5 text-xs`}>
                {trend[trend.length - 1].value > trend[0].value ? "↗ 上升" : "↘ 下降"}
              </span>
              <span>
                起点 {trend[0].value} {kpi.unit} → 当前 {trend[trend.length - 1].value} {kpi.unit}
                （{(((trend[trend.length - 1].value - trend[0].value) / trend[0].value) * 100).toFixed(1)}%）
              </span>
            </div>
          </div>

          {/* 分解项 */}
          <div>
            <div className="mb-2 text-xs font-semibold text-slate-500 uppercase tracking-wide">指标分解</div>
            <div className="space-y-2">
              {breakdown.map((item, i) => {
                const isAmount = kpi.unit === "万元" || kpi.unit === "小时" || kpi.unit === "次";
                const maxVal = Math.max(...breakdown.map((b) => b.value));
                const pct = (item.value / maxVal) * 100;
                const barColor =
                  i === 0 ? "bg-violet-500" : i === 1 ? "bg-blue-500" : i === 2 ? "bg-amber-500" : "bg-slate-400";
                return (
                  <div key={item.label} className="flex items-center gap-3">
                    <span className="w-36 text-xs text-slate-600 shrink-0 leading-tight">{item.label}</span>
                    <div className="flex-1 h-5 rounded bg-slate-100 overflow-hidden relative">
                      <div
                        className={`h-full rounded ${barColor} flex items-center justify-end pr-2`}
                        style={{ width: `${pct}%` }}
                      >
                        <span className="text-xs font-semibold text-white whitespace-nowrap">
                          {item.value} {item.unit}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 底部说明 */}
          <div className="rounded-lg bg-slate-50 border border-slate-200 p-3 text-xs text-slate-500 leading-relaxed">
            <strong className="text-ink">管理洞察：</strong>{kpi.comment}
            <span className="block mt-1">数据来源：{kpi.source}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// 预警列表
// ============================================================
function AlertList() {
  const levelStyle = {
    red: { dot: "bg-rose-500", text: "text-rose-700", bg: "bg-rose-50", border: "border-rose-200", tag: "bg-rose-100 text-rose-700" },
    amber: { dot: "bg-amber-500", text: "text-amber-700", bg: "bg-amber-50", border: "border-amber-200", tag: "bg-amber-100 text-amber-700" },
    green: { dot: "bg-emerald-500", text: "text-emerald-700", bg: "bg-emerald-50", border: "border-emerald-200", tag: "bg-emerald-100 text-emerald-700" },
  };
  const counts = {
    red: ALERTS.filter((a) => a.level === "red").length,
    amber: ALERTS.filter((a) => a.level === "amber").length,
    green: ALERTS.filter((a) => a.level === "green").length,
  };

  return (
    <Card>
      <div className="flex items-center justify-between mb-3">
        <div>
          <div className="text-sm font-semibold text-ink">实时预警与态势</div>
          <div className="text-xs text-slate-500">含价格-质量关联诊断（4.4.3 模型）</div>
        </div>
        <div className="flex items-center gap-2 text-xs">
          <span className="rounded bg-rose-100 text-rose-700 px-2 py-0.5">红 {counts.red}</span>
          <span className="rounded bg-amber-100 text-amber-700 px-2 py-0.5">黄 {counts.amber}</span>
          <span className="rounded bg-emerald-100 text-emerald-700 px-2 py-0.5">绿 {counts.green}</span>
        </div>
      </div>
      <div className="space-y-2">
        {ALERTS.map((a, i) => {
          const s = levelStyle[a.level];
          return (
            <div key={i} className={`rounded-lg border ${s.border} ${s.bg} p-3`}>
              <div className="flex items-start gap-2">
                <span className={`mt-1.5 h-2 w-2 rounded-full ${s.dot} shrink-0`} />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-1.5 mb-1">
                    <span className={`rounded px-1.5 py-0.5 text-xs font-semibold ${s.tag}`}>
                      {a.level === "red" ? "红灯" : a.level === "amber" ? "黄灯" : "已消解"}
                    </span>
                    <span className="rounded border border-slate-200 bg-white px-1.5 py-0.5 text-xs text-slate-500">
                      {a.category}
                    </span>
                    {a.bgbu && (
                      <span className="rounded border border-slate-200 bg-white px-1.5 py-0.5 text-xs text-slate-500">
                        {a.bgbu}
                      </span>
                    )}
                    <span className="text-xs text-slate-400 ml-auto">→ {a.owner}</span>
                  </div>
                  <div className="text-sm font-medium text-ink leading-snug">{a.title}</div>
                  <div className="mt-1 text-xs text-slate-600 leading-relaxed">{a.detail}</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}

// ============================================================
// BGBU 对比：横向条形 + 详情（替代拥挤的雷达图）
// ============================================================
function BgbuComparison() {
  const labels = BGBU_COMPARISON.labels;
  const max = 100;
  return (
    <Card>
      <div className="flex items-center justify-between mb-3">
        <div>
          <div className="text-sm font-semibold text-ink">BGBU 三支柱成熟度对比</div>
          <div className="text-xs text-slate-500">6 维度评分（0-100）· 数据来自 4.4.4 高管视图</div>
        </div>
        <div className="flex items-center gap-3 text-xs">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-3 rounded-sm bg-blue-500" />
            大内饰
          </div>
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-3 rounded-sm bg-violet-500" />
            劳伦斯
          </div>
        </div>
      </div>

      {/* 横向条形对比 */}
      <div className="space-y-2.5">
        {labels.map((label, i) => {
          const a = BGBU_COMPARISON.largeInterior.values[i];
          const b = BGBU_COMPARISON.lawrence.values[i];
          const diff = a - b;
          return (
            <div key={label}>
              <div className="flex items-center justify-between mb-1 text-xs">
                <span className="font-medium text-ink">{label}</span>
                <span className={`text-xs font-semibold ${diff > 0 ? "text-blue-600" : diff < 0 ? "text-violet-600" : "text-slate-400"}`}>
                  {diff > 0 ? "大内饰 +" : diff < 0 ? "劳伦斯 +" : "持平"}
                  {Math.abs(diff)}
                </span>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="w-10 text-xs text-blue-600 shrink-0">大内饰</span>
                  <div className="flex-1 h-2 rounded-full bg-slate-100 overflow-hidden">
                    <div className="h-full rounded-full bg-blue-500" style={{ width: `${(a / max) * 100}%` }} />
                  </div>
                  <span className="w-8 text-right text-xs font-semibold text-blue-700">{a}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-10 text-xs text-violet-600 shrink-0">劳伦斯</span>
                  <div className="flex-1 h-2 rounded-full bg-slate-100 overflow-hidden">
                    <div className="h-full rounded-full bg-violet-500" style={{ width: `${(b / max) * 100}%` }} />
                  </div>
                  <span className="w-8 text-right text-xs font-semibold text-violet-700">{b}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* BGBU 详情卡 */}
      <div className="mt-4 grid grid-cols-2 gap-2">
        {(["大内饰 BGBU", "劳伦斯 BGBU"] as const).map((bgbu) => {
          const d = BGBU_COMPARISON.detail[bgbu];
          const vals =
            bgbu === "大内饰 BGBU"
              ? BGBU_COMPARISON.largeInterior.values
              : BGBU_COMPARISON.lawrence.values;
          const tone = bgbu === "大内饰 BGBU" ? "blue" : "violet";
          const avg = Math.round(vals.reduce((a, b) => a + b, 0) / vals.length);
          return (
            <div
              key={bgbu}
              className={`rounded-lg border ${
                tone === "blue" ? "border-blue-200 bg-blue-50" : "border-violet-200 bg-violet-50"
              } p-2.5`}
            >
              <div className="flex items-center justify-between mb-2">
                <Pill tone={tone}>{bgbu}</Pill>
                <span className="text-xs text-slate-500">综合 <strong className="text-ink">{avg}</strong>/100</span>
              </div>
              <div className="grid grid-cols-2 gap-1.5 text-xs">
                <div>
                  <div className="text-slate-400">采购规模</div>
                  <div className="font-semibold text-ink">{d.annualSpend}</div>
                </div>
                <div>
                  <div className="text-slate-400">在跟项目</div>
                  <div className="font-semibold text-ink">{d.projects}</div>
                </div>
              </div>
              <div className="mt-2 space-y-0.5 text-xs">
                <div className="flex items-start gap-1">
                  <span className="text-emerald-600 shrink-0">↑</span>
                  <span className="text-slate-700 leading-snug">{d.strengths}</span>
                </div>
                <div className="flex items-start gap-1">
                  <span className="text-amber-600 shrink-0">↓</span>
                  <span className="text-slate-700 leading-snug">{d.weakness}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}

// ============================================================
// 4 个品类战略卡
// ============================================================
function CategoryCard({ cat }: { cat: (typeof CATEGORIES_PILOT)[number] }) {
  const reasonTone = {
    amount: { tag: "bg-amber-100 text-amber-700", text: "高金额占比", icon: "💰" },
    tech: { tag: "bg-violet-100 text-violet-700", text: "高技术壁垒", icon: "🧠" },
    quality: { tag: "bg-rose-100 text-rose-700", text: "高质量风险", icon: "🛡️" },
    supply: { tag: "bg-blue-100 text-blue-700", text: "高供应链风险", icon: "🌐" },
  }[cat.selectionReasonTone];

  const pillarStatus = (s: "green" | "amber" | "red") =>
    ({
      green: { dot: "bg-emerald-500", bar: "bg-emerald-500", text: "text-emerald-700" },
      amber: { dot: "bg-amber-500", bar: "bg-amber-500", text: "text-amber-700" },
      red: { dot: "bg-rose-500", bar: "bg-rose-500", text: "text-rose-700" },
    }[s]);

  const pillars: { name: "COE" | "BP" | "SSC"; data: (typeof cat)["coe"] | (typeof cat)["bp"] | (typeof cat)["ssc"]; tone: "violet" | "amber" | "emerald" }[] = [
    { name: "COE", data: cat.coe, tone: "violet" },
    { name: "BP", data: cat.bp, tone: "amber" },
    { name: "SSC", data: cat.ssc, tone: "emerald" },
  ];
  return (
    <Card>
      <div className="flex items-start justify-between mb-2">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs text-slate-400">{cat.code}</span>
            <span className={`rounded px-1.5 py-0.5 text-xs font-semibold ${reasonTone.tag}`}>
              {reasonTone.icon} {reasonTone.text}
            </span>
          </div>
          <h3 className="text-base font-bold text-ink">{cat.name}</h3>
          <div className="text-xs text-slate-500 mt-0.5">
            年采购额 <strong className="text-ink">{cat.annualSpend}</strong> ·{" "}
            {cat.supplierCount} 家供应商 · CR3 <strong className="text-ink">{cat.cr3}</strong>
          </div>
        </div>
        <div className="text-right shrink-0">
          <div className="text-xs text-slate-400">预期降本</div>
          <div className="text-sm font-bold text-emerald-600">{cat.savingTarget}</div>
        </div>
      </div>

      {/* 三支柱动作 */}
      <div className="mt-3 space-y-2.5">
        {pillars.map((p) => {
          const st = pillarStatus(p.data.status);
          return (
            <div key={p.name} className="rounded-lg border border-slate-200 bg-slate-50/50 p-2.5">
              <div className="flex items-center gap-2 mb-1.5">
                <Pill tone={p.tone}>{p.name}</Pill>
                {p.name === "BP" && (
                  <span className="text-xs text-slate-500">· {cat.bp.bgbu}</span>
                )}
                <span className={`ml-auto text-xs font-semibold ${st.text}`}>
                  {p.data.status === "green" ? "达标" : p.data.status === "amber" ? "推进中" : "滞后"}
                </span>
              </div>
              <div className="text-xs text-slate-700 leading-relaxed mb-1.5">{p.data.action}</div>
              <div className="flex items-center gap-2">
                <div className="h-1.5 flex-1 rounded-full bg-slate-200 overflow-hidden">
                  <div className={`h-full rounded-full ${st.bar}`} style={{ width: `${p.data.progress * 100}%` }} />
                </div>
                <span className="text-xs text-slate-500 shrink-0">
                  {(p.data.progress * 100).toFixed(0)}%
                </span>
              </div>
              <div className="mt-1 text-xs text-slate-400">🎯 {p.data.target}</div>
            </div>
          );
        })}
      </div>

      {/* 风险 + 预期收益 */}
      <div className="mt-3 rounded border border-rose-200 bg-rose-50 px-2.5 py-1.5 text-xs text-rose-700">
        ⚠ {cat.risk}
      </div>
    </Card>
  );
}

// ============================================================
// 三支柱成熟度自评（评分条 + L1-L5 等级）
// ============================================================
function MaturityRadar() {
  const pillars = [
    { name: "COE", data: MATURITY.COE, color: "violet" as const },
    { name: "BP", data: MATURITY.BP, color: "amber" as const },
    { name: "SSC", data: MATURITY.SSC, color: "emerald" as const },
  ];
  return (
    <Card>
      <div className="mb-3">
        <div className="text-sm font-semibold text-ink">三支柱成熟度自评</div>
        <div className="text-xs text-slate-500">L1 起步 → L5 自驱 · 每支柱 5 维度（来自 4.4.1 二级指标）</div>
      </div>
      <div className="space-y-3">
        {pillars.map((p) => {
          const avg = p.data.current;
          const target = p.data.target;
          return (
            <div key={p.name} className="rounded-lg border border-slate-200 bg-slate-50/50 p-3">
              <div className="flex items-center gap-2 mb-2">
                <Pill tone={p.color}>{p.name}</Pill>
                <div className="ml-auto flex items-center gap-2 text-xs">
                  <span className="text-slate-500">当前</span>
                  <span className="rounded bg-slate-700 text-white px-1.5 py-0.5 font-mono font-semibold">
                    L{avg.toFixed(1)}
                  </span>
                  <span className="text-slate-400">/</span>
                  <span className="text-slate-500">目标</span>
                  <span className="rounded border border-slate-300 px-1.5 py-0.5 font-mono font-semibold text-slate-600">
                    L{target}
                  </span>
                </div>
              </div>
              <div className="mb-2 grid grid-cols-5 gap-0.5">
                {[1, 2, 3, 4, 5].map((lv) => {
                  const filled = lv <= Math.floor(avg);
                  const current = lv === Math.ceil(avg);
                  return (
                    <div
                      key={lv}
                      className={`h-3 rounded-sm flex items-center justify-center text-xs ${
                        filled
                          ? "bg-emerald-500 text-white"
                          : current
                            ? "bg-amber-300 text-amber-900"
                            : "bg-slate-200 text-slate-400"
                      }`}
                    >
                      L{lv}
                    </div>
                  );
                })}
              </div>
              <div className="space-y-1">
                {p.data.dimensions.map((d) => {
                  const ratio = d.value / 5;
                  return (
                    <div key={d.name} className="flex items-center gap-2 text-xs">
                      <span className="w-24 text-slate-600 shrink-0">{d.name}</span>
                      <div className="flex-1 h-1.5 rounded-full bg-slate-200 overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            p.color === "violet"
                              ? "bg-violet-500"
                              : p.color === "amber"
                                ? "bg-amber-500"
                                : "bg-emerald-500"
                          }`}
                          style={{ width: `${ratio * 100}%` }}
                        />
                      </div>
                      <span className="w-6 text-right font-mono text-slate-700">L{d.value}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}

// ============================================================
// 8 周变革路线图（甘特图）
// ============================================================
function RoadmapGantt() {
  const [showWeek, setShowWeek] = useState<number | null>(null);
  const ownerTone: Record<string, "violet" | "amber" | "emerald" | "blue" | "slate"> = {
    "COE": "violet",
    "COE+BP": "blue",
    "三支柱": "slate",
    "HR+BP": "amber",
    "SSC": "emerald",
    "数字化": "blue",
    "PMO": "slate",
  };
  return (
    <Card>
      <div className="flex items-center justify-between mb-3">
        <div>
          <div className="text-sm font-semibold text-ink">8 周变革路线图（WBS）</div>
          <div className="text-xs text-slate-500">对应方案 7.2 总体实施路线 · 当前 W{PROJECT_META.currentWeek}</div>
        </div>
        <div className="text-xs text-slate-500">
          <span className="rounded bg-amber-100 text-amber-700 px-1.5 py-0.5">本阶段</span>{" "}
          悬停查看详情
        </div>
      </div>
      <div className="overflow-x-auto">
        <div className="min-w-[760px]">
          {/* 时间轴表头 */}
          <div className="flex items-end mb-1 pl-32">
            {Array.from({ length: PROJECT_META.totalWeeks }, (_, i) => i + 1).map((w) => {
              const isCurrent = w === PROJECT_META.currentWeek;
              const isPast = w < PROJECT_META.currentWeek;
              return (
                <div
                  key={w}
                  className="flex-1 text-center text-xs"
                  onMouseEnter={() => setShowWeek(w)}
                  onMouseLeave={() => setShowWeek(null)}
                >
                  <div
                    className={`mx-1 rounded px-1 py-0.5 ${
                      isCurrent
                        ? "bg-amber-200 text-amber-800 font-semibold"
                        : isPast
                          ? "text-slate-400"
                          : "text-slate-500"
                    }`}
                  >
                    W{w}
                  </div>
                </div>
              );
            })}
          </div>
          {/* 行 */}
          <div className="space-y-1.5">
            {WORK_BREAKDOWN.map((w) => {
              const [start, end] = w.weeks;
              const left = ((start - 1) / PROJECT_META.totalWeeks) * 100;
              const width = ((end - start + 1) / PROJECT_META.totalWeeks) * 100;
              const tone = ownerTone[w.owner] || "slate";
              const isOnTrack = w.progress >= 0.5;
              return (
                <div key={w.code} className="flex items-center gap-2">
                  <div className="w-32 shrink-0">
                    <div className="text-xs text-slate-400">{w.code}</div>
                    <div className="text-xs font-medium text-ink leading-tight">{w.name}</div>
                    <div className="mt-0.5">
                      <Pill tone={tone}>{w.owner}</Pill>
                    </div>
                  </div>
                  <div className="flex-1 relative h-9 rounded bg-slate-50">
                    {/* 当前周竖线 */}
                    {Array.from({ length: PROJECT_META.totalWeeks }, (_, i) => i + 1).map((wk) => {
                      if (wk === PROJECT_META.currentWeek) {
                        return (
                          <div
                            key={wk}
                            className="absolute top-0 bottom-0 w-0.5 bg-amber-400 z-10"
                            style={{ left: `${((wk - 1) / PROJECT_META.totalWeeks) * 100 + 100 / PROJECT_META.totalWeeks / 2}%` }}
                          />
                        );
                      }
                      return null;
                    })}
                    {/* 计划条 */}
                    <div
                      className={`absolute top-1 bottom-1 rounded ${
                        isOnTrack ? "bg-slate-200" : "bg-rose-100"
                      } border-l-2 ${
                        isOnTrack ? "border-slate-400" : "border-rose-400"
                      }`}
                      style={{ left: `${left}%`, width: `${width}%` }}
                    >
                      <div className="px-2 py-0.5 text-xs text-slate-600">
                        W{start}-W{end}
                      </div>
                    </div>
                    {/* 实际进度 */}
                    <div
                      className={`absolute bottom-0 left-0 h-1.5 rounded-b ${
                        isOnTrack ? "bg-emerald-500" : "bg-amber-500"
                      }`}
                      style={{ left: `${left}%`, width: `${width * w.progress}%` }}
                    />
                  </div>
                  <div className="w-12 shrink-0 text-right text-xs">
                    <div className="font-semibold text-ink">{Math.round(w.progress * 100)}%</div>
                  </div>
                </div>
              );
            })}
          </div>
          {/* 图例 */}
          <div className="mt-4 flex flex-wrap gap-3 text-xs text-slate-500">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-3 bg-slate-200 border-l-2 border-slate-400 rounded" />
              计划周期
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-1.5 w-3 bg-emerald-500 rounded" />
              实际进度（正常）
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-1.5 w-3 bg-amber-500 rounded" />
              实际进度（落后）
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-3 w-0.5 bg-amber-400" />
              当前 W{PROJECT_META.currentWeek}
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}

// ============================================================
// 品类供方结构（横向条形图）
// ============================================================
function SupplierStructure() {
  return (
    <Card>
      <div className="mb-3">
        <div className="text-sm font-semibold text-ink">4 品类供方结构（CR3 集中度）</div>
        <div className="text-xs text-slate-500">COE 整合采购降本的核心抓手 · 详见 4.1.3 品类策略</div>
      </div>
      <div className="space-y-2.5">
        {CATEGORY_SUPPLIER_STRUCTURE.map((c) => (
          <div key={c.code}>
            <div className="flex items-center justify-between mb-1 text-xs">
              <span className="font-medium text-ink">{c.name}</span>
              <span className="text-slate-400">{c.suppliers} 家供应商</span>
            </div>
            <div className="flex h-3 rounded-full overflow-hidden bg-slate-100">
              <div
                className="bg-rose-400 flex items-center justify-end pr-1.5 text-xs text-white font-semibold"
                style={{ width: `${c.top}%` }}
                title={`头部 ${c.top}%`}
              >
                {c.top}%
              </div>
              <div
                className="bg-amber-300 flex items-center justify-center text-xs text-white font-semibold"
                style={{ width: `${c.mid}%` }}
                title={`腰部 ${c.mid}%`}
              >
                {c.mid}%
              </div>
              <div
                className="bg-emerald-400 flex items-center justify-start pl-1.5 text-xs text-white font-semibold"
                style={{ width: `${c.tail}%` }}
                title={`尾部 ${c.tail}%`}
              >
                {c.tail}%
              </div>
            </div>
            <div className="mt-0.5 flex justify-between text-xs text-slate-400">
              <span>头部供应商 (Top 3)</span>
              <span>腰部 (Tier 2)</span>
              <span>尾部 (Tier 3+)</span>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-3 text-xs text-slate-500">
        💡 安全件 <strong className="text-rose-600">CR3=91%</strong>，单一来源风险最高，已纳入 COE 备份供应商 PPAP 计划。
      </div>
    </Card>
  );
}

// ============================================================
// 主页面
// ============================================================
export default function DashboardPage() {
  const [drillKpi, setDrillKpi] = useState<Kpi | null>(null);

  return (
    <div>
      {/* 头部 Banner */}
      <HeaderBanner />

      {/* Section 1: 高管驾驶舱 KPI */}
      <Section
        title="高管驾驶舱 · 8 大核心 KPI"
        subtitle="对应方案 4.4.1 + 4.4.3 指标体系 · 实时态势感知（点击卡片下钻）"
      >
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-4">
          {EXEC_KPIS.map((k) => (
            <KpiCard key={k.code} k={k} onDrill={() => setDrillKpi(k)} />
          ))}
        </div>
      </Section>

      {/* Section 1b: 支出控制塔 */}
      <Section
        title="支出控制塔 · 塔队智能决策模式"
        subtitle="来源：方案 PDF §5 + 麦肯锡支出控制塔实践 · 拒绝/修改/推迟 智能预审"
      >
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {/* 左侧：塔队概览 */}
          <Card>
            <div className="mb-3 text-sm font-semibold text-ink">本周支出请求队列</div>
            <div className="space-y-2">
              {[
                { type: "拒绝", count: 12, color: "bg-rose-500", label: "超标/超预算" },
                { type: "修改", count: 28, color: "bg-amber-500", label: "规格超配/可优化" },
                { type: "推迟", count: 9, color: "bg-blue-500", label: "非紧急/待排期" },
                { type: "通过", count: 94, color: "bg-emerald-500", label: "合规且合理" },
              ].map((r) => (
                <div key={r.type} className="flex items-center gap-3">
                  <span className={`h-2 w-2 rounded-full shrink-0 ${r.color}`} />
                  <span className="text-sm text-slate-600 flex-1">{r.type}</span>
                  <span className="text-sm font-bold text-ink">{r.count}</span>
                </div>
              ))}
            </div>
            <div className="mt-3 rounded bg-slate-50 px-3 py-2 text-xs text-slate-500">
              塔队每周审查全集团 150+ 项支出请求，算法预评级后集中决策
            </div>
          </Card>

          {/* 中间：本周预警 TOP 3 */}
          <Card>
            <div className="mb-3 text-sm font-semibold text-ink">本周触发阻断的 TOP 预警</div>
            <div className="space-y-2">
              {[
                {
                  item: "塑料粒子采购申请",
                  reason: "单价 18.5 元/kg，低于系统合理成本线 19.8 元",
                  action: "修改",
                  color: "amber",
                },
                {
                  item: "化工化学追加预算",
                  reason: "本月已累计超预算 12%，超标 3.2 万元",
                  action: "推迟",
                  color: "blue",
                },
                {
                  item: "表皮面料紧急采购",
                  reason: "非集采品类，超目录，需 SSC 审批",
                  action: "拒绝",
                  color: "rose",
                },
              ].map((r, i) => (
                <div key={i} className={`rounded border px-3 py-2 text-xs ${
                  r.color === "amber" ? "border-amber-200 bg-amber-50" :
                  r.color === "rose" ? "border-rose-200 bg-rose-50" :
                  "border-blue-200 bg-blue-50"
                }`}>
                  <div className="flex items-center justify-between mb-0.5">
                    <span className="font-semibold text-slate-800">{r.item}</span>
                    <span className={`rounded px-1.5 py-0.5 text-xs font-bold ${
                      r.action === "修改" ? "bg-amber-100 text-amber-700" :
                      r.action === "推迟" ? "bg-blue-100 text-blue-700" :
                      "bg-rose-100 text-rose-700"
                    }`}>{r.action}</span>
                  </div>
                  <div className={`${r.color === "amber" ? "text-amber-600" : r.color === "rose" ? "text-rose-600" : "text-blue-600"}`}>
                    {r.reason}
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* 右侧：控制塔价值 */}
          <Card className="border-emerald-200 bg-emerald-50">
            <div className="mb-3 text-sm font-semibold text-emerald-800">支出控制塔价值（麦肯锡实践）</div>
            <div className="space-y-3">
              {[
                { metric: "总支出节省", value: "10%", source: "麦肯锡对标制造业" },
                { metric: "决策会议时长", value: "6h→2h", source: "麦肯锡实践" },
                { metric: "审查效率提升", value: "85%", source: "AI 预评级" },
                { metric: "数据透明度", value: "100%", source: "实时仪表盘" },
              ].map((m) => (
                <div key={m.metric} className="flex items-center justify-between">
                  <div>
                    <div className="text-xs text-emerald-700">{m.metric}</div>
                    <div className="text-xs text-emerald-400/70">{m.source}</div>
                  </div>
                  <span className="text-lg font-bold text-emerald-800">{m.value}</span>
                </div>
              ))}
            </div>
            <div className="mt-3 rounded bg-white/60 px-3 py-2 text-xs text-emerald-700 leading-relaxed">
              <strong>BP 实时监控：</strong>COE 每周抓取所有支出申请，算法预评级，<strong>塔队</strong>集中决策（拒绝/修改/推迟），数据实时透明
            </div>
          </Card>
        </div>
      </Section>

      {/* Section 2: 预警 + BGBU 对比 */}
      <Section
        title="试点 BGBU 态势 · 预警与对比"
        subtitle="大内饰 + 劳伦斯两个 BGBU 一期试点"
      >
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <AlertList />
          <BgbuComparison />
        </div>
      </Section>

      {/* Section 3: 4 个品类战略成效 */}
      <Section
        title="4 个品类 · 三支柱战略成效"
        subtitle="按高金额 / 高技术 / 高质量 / 高供应链风险 4 维度各选 1 个 · 详见 4.1.3"
      >
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {CATEGORIES_PILOT.map((c) => (
            <CategoryCard key={c.code} cat={c} />
          ))}
        </div>
      </Section>

      {/* Section 4: 三支柱成熟度 + 供方结构 */}
      <Section
        title="三支柱能力建设 · 成熟度自评与供方结构"
        subtitle="L1-L5 五级成熟度模型 + 品类集中度诊断"
      >
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <MaturityRadar />
          <SupplierStructure />
        </div>
      </Section>

      {/* Section 5: 8 周变革路线图 */}
      <Section
        title="8 周变革路线图（WBS 甘特图）"
        subtitle="对应方案 7.2 · 2026-07-31 前完成两个 BGBU 的 COE/BP/SSC 落地及驾驶舱方案"
      >
        <RoadmapGantt />
      </Section>

      {/* Section 5b: 集团扩展路线 */}
      <Section
        title="集团扩展路线：二期 → 三期 → 四期"
        subtitle="来源：华翔管理层访谈（2026-06）· 集团化复制路径"
      >
        <div className="space-y-3">
          {[
            {
              phase: "一期（进行中）",
              scope: "大内饰 + 劳伦斯",
              spend: "~12.3 亿",
              status: "进行中",
              statusTone: "emerald",
              steps: ["品类筛选模型建立", "三大集采品类落地", "SSC SLA 体系固化", "BP 双线汇报机制"],
              duration: "W1-W8（8 周）",
              owner: "咨询团队驻场",
            },
            {
              phase: "二期（2026 Q3）",
              scope: "7 个事业部全部纳入",
              spend: "全集团 45 亿",
              status: "规划中",
              statusTone: "amber",
              steps: ["人员划归集团直管", "组织固化与绩效绑定", "品类授权体系全面落地", "二阶段降本目标：+3 亿"],
              duration: "2-3 个月",
              owner: "事业部负责人+咨询团队",
            },
            {
              phase: "三期（2026 Q4）",
              scope: "全集团体系完整化",
              spend: "全集团 45 亿",
              status: "待启动",
              statusTone: "blue",
              steps: ["采购数字化控制塔全面上线", "内部商城（非生采购）上线", "SSC 人员外包（万睿）完成", "全集团采购数据统一治理"],
              duration: "3-6 个月",
              owner: "COE+数字化团队",
            },
            {
              phase: "四期（2027+）",
              scope: "全集团 + 独资集团 + 新业务",
              spend: "全集团 + 独资集团 40 亿",
              status: "规划中",
              statusTone: "slate",
              steps: ["模块化复制到独资集团（40 亿）", "新业务直接套用三支柱框架", "供应商管理体系全面升级", "采购数字化能力自驱动"],
              duration: "按需推进",
              owner: "COE 主导",
            },
          ].map((p, i) => (
            <div key={p.phase} className="rounded-xl border border-slate-200 bg-white overflow-hidden">
              <div className="flex items-center gap-3 px-4 py-3 bg-slate-50 border-b border-slate-100">
                <div className="rounded-full bg-violet-100 text-violet-700 text-xs font-bold px-3 py-1">{p.phase}</div>
                <span className="text-sm text-slate-600">{p.scope}</span>
                <span className="ml-auto text-sm font-semibold text-ink">{p.spend}</span>
                <span className={`rounded px-2 py-0.5 text-xs font-bold border ${
                  p.statusTone === "emerald" ? "bg-emerald-100 text-emerald-700 border-emerald-200" :
                  p.statusTone === "amber" ? "bg-amber-100 text-amber-700 border-amber-200" :
                  p.statusTone === "blue" ? "bg-blue-100 text-blue-700 border-blue-200" :
                  "bg-slate-100 text-slate-600 border-slate-200"
                }`}>{p.status}</span>
              </div>
              <div className="px-4 py-3 grid grid-cols-1 md:grid-cols-3 gap-3">
                <div>
                  <div className="text-xs font-semibold text-slate-500 mb-1">关键里程碑</div>
                  <ul className="space-y-0.5">
                    {p.steps.map((s, j) => (
                      <li key={j} className="flex items-start gap-1.5 text-xs text-slate-600">
                        <span className="text-violet-400 shrink-0 mt-px">›</span>
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <div className="text-xs font-semibold text-slate-500 mb-1">周期</div>
                  <div className="text-sm font-medium text-ink">{p.duration}</div>
                </div>
                <div>
                  <div className="text-xs font-semibold text-slate-500 mb-1">责任方</div>
                  <div className="text-sm font-medium text-ink">{p.owner}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Section 6: 方案对接说明 */}
      <Section title="方案对接关系">
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <div className="text-xs font-semibold text-slate-500 mb-2">驾驶舱在方案架构中的位置</div>
              <ul className="space-y-1.5 text-sm text-slate-700">
                <li>
                  <strong className="text-violet-700">L1 监控层：</strong>本仪表盘，对应方案 4.4
                </li>
                <li>
                  <strong className="text-amber-700">L2 执行层：</strong>三支柱落地 →{" "}
                  <a href="/coe" className="text-brand-600 underline">COE</a> /{" "}
                  <a href="/bp" className="text-brand-600 underline">BP</a> /{" "}
                  <a href="/ssc" className="text-brand-600 underline">SSC</a> 三页故事线
                </li>
                <li>
                  <strong className="text-emerald-700">L3 支撑层：</strong>业财融合数据底座（MDM/ERP/降本系统）
                </li>
              </ul>
            </div>
            <div>
              <div className="text-xs font-semibold text-slate-500 mb-2">方案核心创新点</div>
              <ul className="space-y-1.5 text-sm text-slate-700">
                <li>
                  <span className="text-emerald-600">✓</span> 摒弃唯价格论 → 转向 TCO 价值共创
                </li>
                <li>
                  <span className="text-emerald-600">✓</span> 三支柱共用同一套品类字典 / 流程编码 / 指标因子
                </li>
                <li>
                  <span className="text-emerald-600">✓</span> 价格-质量关联预警模型（红灯捕获"以次充好"）
                </li>
                <li>
                  <span className="text-emerald-600">✓</span> 尖刀连深度攻坚（大内饰 + 劳伦斯一期）
                </li>
              </ul>
            </div>
          </div>
        </div>
      </Section>
      {drillKpi && (
        <DrilldownModal kpi={drillKpi} onClose={() => setDrillKpi(null)} />
      )}
    </div>
  );
}
