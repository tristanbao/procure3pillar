"use client";
import { Card } from "@/components/Card";
import { Pill } from "@/components/Pill";
import { Section } from "@/components/Section";

export default function DataPage() {
  return (
    <div>
      <Section
        title="数据底座"
        subtitle="三层数据治理，让三支柱跑在统一的事实源上"
      >
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          {[
            {
              layer: "L1 主数据",
              governance: "SSC 归口，月度稽核",
              objects: ["供应商主档", "物料主档", "BOM 主数据", "价格主档"],
              source: ["SAP S/4", "PLM", "SRM"],
              tone: "violet" as const,
            },
            {
              layer: "L2 业务数据",
              governance: "各 BU 数据 Owner，周对账",
              objects: ["RFx 寻源", "合同/PO", "来料检验", "对账/付款", "供应商绩效"],
              source: ["SRM", "QMS", "WMS", "AP"],
              tone: "blue" as const,
            },
            {
              layer: "L3 分析数据",
              governance: "COE 归口，月度评审",
              objects: ["品类画像", "TCO 模型", "风险预警", "年降追踪"],
              source: ["BI 仓库", "TCO 工具"],
              tone: "emerald" as const,
            },
          ].map((l) => (
            <Card key={l.layer}>
              <div className="mb-2 flex items-center gap-2">
                <Pill tone={l.tone}>{l.layer}</Pill>
                <span className="text-xs text-slate-400">{l.governance}</span>
              </div>
              <div className="mb-2 text-xs font-semibold uppercase text-slate-400">核心对象</div>
              <div className="mb-3 flex flex-wrap gap-1.5">
                {l.objects.map((o) => (
                  <span key={o} className="rounded border border-line bg-white px-2 py-0.5 text-xs text-slate-600">{o}</span>
                ))}
              </div>
              <div className="text-xs font-semibold uppercase text-slate-400">来源系统</div>
              <div className="mt-1 flex flex-wrap gap-1.5">
                {l.source.map((s) => (
                  <Pill key={s} tone="slate">{s}</Pill>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </Section>

      <Section title="PA66-GF30 主数据档案" subtitle="主数据是三支柱协作的基础，没有干净的主数据就没有干净的业务">
        <Card>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {[
              { label: "物料编码", value: "MTRL-8832", owner: "SSC" },
              { label: "供应商主档", value: "SUP-2024-S1 / S2", owner: "SSC" },
              { label: "价格主档", value: "含税 38.5 元/kg", owner: "SSC" },
              { label: "合同档案", value: "CLA-2024-S1", owner: "SSC" },
            ].map((d) => (
              <div key={d.label} className="rounded-lg border border-line bg-slate-50 p-3">
                <div className="text-xs text-slate-400">{d.label}</div>
                <div className="mt-1 text-sm font-semibold text-ink">{d.value}</div>
                <div className="mt-1 text-xs text-emerald-600">{d.owner} 维护</div>
              </div>
            ))}
          </div>
        </Card>
      </Section>

      <Section title="数据治理节奏" subtitle="数据不治理，三支柱就是空架子">
        <div className="overflow-hidden rounded-2xl border border-line bg-white">
          {[
            { t: "日", c: "主数据变更日志同步" },
            { t: "周", c: "业务数据对账（SRM / QMS / WMS）" },
            { t: "月", c: "品类画像 + 供应商分级 + 月结 T+3" },
            { t: "季", c: "主数据稽核 + 价格主档刷新 + TCO 模型更新" },
            { t: "年", c: "数据治理复盘 + 路线图更新" },
          ].map((r, i) => (
            <div
              key={r.t}
              className={`grid grid-cols-12 items-center border-b border-line px-4 py-3 text-sm last:border-b-0 ${
                i % 2 ? "bg-slate-50" : "bg-white"
              }`}
            >
              <div className="col-span-2 font-mono text-xs text-slate-400">{r.t}</div>
              <div className="col-span-10 text-slate-700">{r.c}</div>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}
