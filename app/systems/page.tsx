"use client";
import { Card } from "@/components/Card";
import { Pill } from "@/components/Pill";
import { Section } from "@/components/Section";

const PAINS = [
  {
    code: "P1", title: "SRM 与 SAP 双录入", detail: "寻源、合同、订单在 SRM 和 SAP S/4 中重复录入，月均 1,200+ 单，人力浪费 35%。",
    impact: "高", tone: "rose" as const,
    fix: "通过 iPaaS 中间表 + 主数据预登记，一次录入双向同步。",
  },
  {
    code: "P2", title: "BOM 与供应商主档不通", detail: "PLM 变更无法自动驱动 SRM 寻源任务，ECO 变更后平均 9 天才完成供应资源确认。",
    impact: "高", tone: "rose" as const,
    fix: "建立 BOM → 寻源 → 定点的事件驱动链路，ECO 触发自动建 RFx 工单。",
  },
  {
    code: "P3", title: "合同条款不统一", detail: "6 大品类 28 份合同范本，法务审查平均 7.4 天，业务抱怨'卡在法务'。",
    impact: "中", tone: "amber" as const,
    fix: "上线 CLM 合同生命周期，标准化条款 + 红线库，AI 预审。",
  },
  {
    code: "P4", title: "供应商绩效数据散落", detail: "QDCDE 数据分散在 SRM/QMS/PLM/Excel，无统一供应商画像，无法支撑分级决策。",
    impact: "中高", tone: "amber" as const,
    fix: "搭建供应商主数据中台，接入 QDCDE 与年降，输出分级卡。",
  },
  {
    code: "P5", title: "异常响应无 SLA 看板", detail: "缺料/质量异常依赖微信群升级，平均 4.7h 才到决策人，错失黄金干预期。",
    impact: "中", tone: "amber" as const,
    fix: "上线异常工单系统，4h 内必升级，看板推送 COE/BP/SSC。",
  },
];

export default function SystemsPage() {
  return (
    <div>
      <Section title="五大系统 / 流程卡点" subtitle="阻碍三支柱跑起来的核心 IT 问题">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {PAINS.map((p) => (
            <Card key={p.code}>
              <div className="mb-2 flex items-center justify-between">
                <span className="rounded bg-slate-100 px-2 py-0.5 font-mono text-xs text-slate-600">{p.code}</span>
                <Pill tone={p.tone}>影响 {p.impact}</Pill>
              </div>
              <div className="text-sm font-semibold text-ink">{p.title}</div>
              <div className="mt-1 text-sm text-slate-600">{p.detail}</div>
              <div className="mt-3 rounded border border-emerald-100 bg-emerald-50 p-3 text-sm text-emerald-800">
                <div className="mb-1 text-xs font-semibold uppercase text-emerald-600">改造方向</div>
                {p.fix}
              </div>
            </Card>
          ))}
        </div>
      </Section>

      <Section title="系统拓扑" subtitle="采购数字化全景">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {[
            { label: "业务前台", items: ["SRM", "QMS", "PLM", "PMS", "WMS"], tone: "blue" as const },
            { label: "核心 ERP", items: ["SAP S/4 HANA"], tone: "violet" as const },
            { label: "平台与集成", items: ["iPaaS", "RPA", "BI", "CLM", "主数据中台"], tone: "emerald" as const },
          ].map((col) => (
            <Card key={col.label}>
              <div className="mb-3 text-xs font-semibold uppercase text-slate-400">{col.label}</div>
              <div className="flex flex-wrap gap-2">
                {col.items.map((s) => (
                  <Pill key={s} tone={col.tone}>{s}</Pill>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </Section>
    </div>
  );
}
