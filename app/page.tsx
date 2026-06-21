"use client";
import { useState } from "react";
import { Card } from "@/components/Card";
import { Pill } from "@/components/Pill";
import { Section } from "@/components/Section";
import { TimelineItem } from "@/components/TimelineItem";
import { MATERIALS, TIMELINE, PHASES, SUMMARY, FEATURES, EventPhase } from "@/lib/data";
import Link from "next/link";

export default function HomePage() {
  const [selectedMaterial, setSelectedMaterial] = useState(0);
  const [selectedPhase, setSelectedPhase] = useState<EventPhase | "ALL">("ALL");

  const material = MATERIALS[selectedMaterial];
  const events =
    selectedPhase === "ALL"
      ? TIMELINE
      : TIMELINE.filter((e) => e.phase === selectedPhase);

  return (
    <div>
      {/* Hero */}
      <div className="mb-8 rounded-3xl border border-line bg-gradient-to-br from-brand-600 to-brand-700 p-8 text-white shadow-sm">
        <div className="text-xs uppercase tracking-widest opacity-80">
          三支柱 · 协作 Demo · 物料视角
        </div>
        <h1 className="mt-2 text-2xl font-bold md:text-3xl">
          跟随一粒塑料粒子，看懂采购三支柱如何协作
        </h1>
        <p className="mt-3 max-w-3xl text-sm text-brand-50/90 leading-relaxed">
          不是方案书的网页版，而是用真实事件还原 COE / BP / SSC
          在每一个关键时刻各自的 SOP 落地动作、管控要点与可交付成果。
          选择一种物料，跟随它的生命周期。
        </p>
      </div>

      {/* 物料选择 */}
      <Section title="选择一种物料" subtitle="不同物料的挑战模式不同">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          {MATERIALS.map((m, i) => (
            <Card
              key={m.code}
              className={`cursor-pointer transition-all ${
                i === selectedMaterial
                  ? "border-brand-400 bg-brand-50 ring-1 ring-brand-300"
                  : "hover:border-brand-200"
              }`}
              onClick={() => setSelectedMaterial(i)}
            >
              <div className="flex items-center justify-between">
                <Pill
                  tone={
                    m.code === "PA66-GF30"
                      ? "amber"
                      : m.code === "PCBA-MCU"
                        ? "rose"
                        : "blue"
                  }
                >
                  {m.category.split(" / ")[1]}
                </Pill>
                {i === selectedMaterial && (
                  <span className="text-xs text-brand-600 font-medium">当前</span>
                )}
              </div>
              <div className="mt-2 text-sm font-bold text-ink">{m.name}</div>
              <div className="mt-1 text-xs text-slate-500 line-clamp-2">{m.spec}</div>
              <div className="mt-2 flex items-center justify-between text-xs text-slate-400">
                <span>年采购额 {m.annualSpend}</span>
                <span>库存 {m.stockWeeks} 周</span>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      {/* 物料详情 */}
      <Section title={material.name} subtitle="物料主档">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          <Card>
            <div className="text-xs text-slate-400">规格</div>
            <div className="mt-1 text-xs font-medium text-ink leading-relaxed">{material.spec}</div>
          </Card>
          <Card>
            <div className="text-xs text-slate-400">用在</div>
            <div className="mt-1 text-xs font-medium text-ink">{material.usage}</div>
          </Card>
          <Card>
            <div className="text-xs text-slate-400">主供应商</div>
            <div className="mt-1 text-xs font-medium text-ink">{material.keySupplier}</div>
          </Card>
          <Card>
            <div className="text-xs text-slate-400">备份供应商</div>
            <div className="mt-1 text-xs font-medium text-ink">{material.backupSupplier}</div>
          </Card>
        </div>
      </Section>

      {/* 阶段过滤 */}
      <Section
        title="时间线：事件 × 三支柱"
        subtitle="点击展开，查看每个角色在这一刻的视角"
      >
        <div className="mb-5 flex flex-wrap gap-2">
          <button
            onClick={() => setSelectedPhase("ALL")}
            className={`rounded-full border px-3 py-1 text-xs font-medium transition-all ${
              selectedPhase === "ALL"
                ? "border-brand-400 bg-brand-100 text-brand-700"
                : "border-line text-slate-500 hover:border-brand-200 hover:text-brand-600"
            }`}
          >
            全部事件 ({TIMELINE.length})
          </button>
          {PHASES.map((p) => {
            const count = TIMELINE.filter((e) => e.phase === p.key).length;
            return (
              <button
                key={p.key}
                onClick={() => setSelectedPhase(p.key)}
                className={`rounded-full border px-3 py-1 text-xs font-medium transition-all ${
                  selectedPhase === p.key
                    ? "border-brand-400 bg-brand-100 text-brand-700"
                    : "border-line text-slate-500 hover:border-brand-200 hover:text-brand-600"
                }`}
              >
                {p.label} ({count})
              </button>
            );
          })}
        </div>

        {/* 时间线 */}
        <div className="space-y-1">
          {events.map((e) => (
            <TimelineItem key={e.id} event={e} />
          ))}
        </div>
      </Section>

      {/* 升级规则 */}
      <Section title="升级机制：4h → 8h → 24h → VP" subtitle="三支柱之间的升单规则，不是喊人，是有规矩的">
        <div className="overflow-hidden rounded-2xl border border-line bg-white">
          <div className="grid grid-cols-4 border-b border-line bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-500">
            <div>触发条件</div>
            <div>从</div>
            <div>到</div>
            <div>时限</div>
          </div>
          {[
            { t: "库存 < 4 周", f: "BP", to: "COE", h: "4h", tone: "rose" as const },
            { t: "断供风险", f: "BP", to: "COE", h: "4h", tone: "rose" as const },
            { t: "价格僵局（3轮谈不下来）", f: "BP", to: "COE", h: "72h", tone: "amber" as const },
            { t: "合同卡在法务", f: "BP", to: "采购VP", h: "48h", tone: "amber" as const },
            { t: "影响客户 SOP 节点", f: "BP", to: "采购VP", h: "48h", tone: "rose" as const },
            { t: "VP 授权（溢价采购等）", f: "COE", to: "采购VP", h: "8h", tone: "rose" as const },
          ].map((r, i) => (
            <div
              key={i}
              className={`grid grid-cols-4 items-center border-b border-line px-4 py-3 text-xs last:border-b-0 ${
                i % 2 ? "bg-slate-50" : "bg-white"
              }`}
            >
              <div className="flex items-center gap-1.5">
                <Pill tone={r.tone}>⚡</Pill>
                <span className="font-medium text-ink">{r.t}</span>
              </div>
              <Pill tone="blue">{r.f}</Pill>
              <Pill tone="violet">{r.to}</Pill>
              <span className="font-mono text-slate-600">{r.h}</span>
            </div>
          ))}
        </div>
      </Section>

      {/* 8 大业务特点概览 */}
      <Section
        title="Demo 对应的 8 大汽车零部件 Tier1 业务特点"
        subtitle="点击查看每条特点如何在 PA66-GF30 生命周期中被验证"
      >
        <div className="grid grid-cols-1 gap-2 md:grid-cols-2 xl:grid-cols-4">
          {FEATURES.map((f) => {
            const relatedEvents = TIMELINE.filter((e) => e.features.includes(f.code));
            return (
              <Card key={f.code} className="p-3">
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="rounded bg-violet-100 px-2 py-0.5 text-xs font-bold text-violet-700">
                    {f.code}
                  </span>
                  <span className="text-xs font-semibold text-ink">{f.title}</span>
                </div>
                <div className="text-xs text-slate-500 line-clamp-2 mb-2">{f.subtitle}</div>
                <div className="rounded bg-slate-50 p-2 text-xs text-slate-600 line-clamp-2">
                  {f.detail}
                </div>
                <div className="mt-2 flex flex-wrap gap-1">
                  {relatedEvents.slice(0, 2).map((e) => (
                    <span
                      key={e.id}
                      className="rounded bg-violet-50 px-1.5 py-0.5 text-xs text-violet-600"
                    >
                      {e.id.replace("PA66-", "").slice(0, 6)}
                    </span>
                  ))}
                  {relatedEvents.length > 2 && (
                    <span className="text-xs text-slate-400">+{relatedEvents.length - 2}</span>
                  )}
                </div>
              </Card>
            );
          })}
        </div>
      </Section>

      {/* 关键数据 */}
      <Section title="采购体量与风险（全局视角）" subtitle="三支柱落地后的目标">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {[
            { label: "年采购额", value: SUMMARY.totalSpend, sub: "" },
            { label: "供应商数量", value: `${SUMMARY.supplierCount} 家`, sub: "" },
            { label: "TCO 节约目标", value: SUMMARY.annualSavings, sub: "年化" },
            { label: "断供风险", value: SUMMARY.topMaterialRisk, sub: "当前单点" },
          ].map((s) => (
            <Card key={s.label}>
              <div className="text-xs text-slate-400">{s.label}</div>
              <div className="mt-1 text-lg font-bold text-ink">{s.value}</div>
              <div className="text-xs text-slate-400">{s.sub}</div>
            </Card>
          ))}
        </div>
      </Section>
    </div>
  );
}
