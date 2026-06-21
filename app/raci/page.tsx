"use client";
import { Card } from "@/components/Card";
import { Pill } from "@/components/Pill";
import { Section } from "@/components/Section";

export default function RaciPage() {
  const rows = [
    { activity: "品类策略制定", R: "COE", A: "COE", C: "BP", I: "SSC" },
    { activity: "供应商寻源与引入", R: "BP", A: "COE", C: "BP", I: "SSC" },
    { activity: "技术评估", R: "COE", A: "COE", C: "BP", I: "SSC" },
    { activity: "商务谈判（TCO/降价）", R: "COE", A: "COE", C: "BP", I: "SSC" },
    { activity: "定点决策", R: "BP", A: "BP", C: "COE", I: "SSC" },
    { activity: "合同签署", R: "SSC", A: "SSC", C: "COE", I: "BP" },
    { activity: "订单与对账", R: "SSC", A: "SSC", C: "BP", I: "BP" },
    { activity: "异常响应", R: "BP", A: "COE", C: "COE", I: "BP" },
    { activity: "质量索赔", R: "BP", A: "BP", C: "COE", I: "SSC" },
    { activity: "年度降价", R: "COE", A: "COE", C: "BP", I: "SSC" },
    { activity: "供应商分级", R: "COE", A: "COE", C: "BP", I: "BP" },
    { activity: "主数据维护", R: "SSC", A: "SSC", C: "BP", I: "COE" },
  ];

  const TONE: Record<string, "violet" | "amber" | "emerald"> = {
    COE: "violet", BP: "amber", SSC: "emerald",
  };

  return (
    <div>
      <Section
        title="RACI 责任边界"
        subtitle="R 执行 / A 问责 / C 咨询 / I 知会 · 12 个核心活动"
      >
        <div className="overflow-hidden rounded-2xl border border-line bg-white">
          <div className="grid grid-cols-12 border-b border-line bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-500">
            <div className="col-span-4">活动</div>
            <div className="col-span-2">R 执行</div>
            <div className="col-span-2">A 问责</div>
            <div className="col-span-2">C 咨询</div>
            <div className="col-span-2">I 知会</div>
          </div>
          {rows.map((r, i) => (
            <div
              key={r.activity}
              className={`grid grid-cols-12 items-center border-b border-line px-4 py-2.5 text-sm last:border-b-0 ${
                i % 2 ? "bg-slate-50" : "bg-white"
              }`}
            >
              <div className="col-span-4 font-medium text-ink">{r.activity}</div>
              <div className="col-span-2"><Pill tone={TONE[r.R]}>{r.R}</Pill></div>
              <div className="col-span-2"><Pill tone={TONE[r.A]}>{r.A}</Pill></div>
              <div className="col-span-2 text-xs text-slate-500">{r.C}</div>
              <div className="col-span-2 text-xs text-slate-400">{r.I}</div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="常见边界冲突与治理机制">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <Card>
            <div className="text-sm font-semibold text-ink mb-2">典型冲突场景</div>
            <ul className="space-y-1.5 text-sm text-slate-600">
              <li>• COE vs BP：品类策略 vs 客户执行，如何协同？</li>
              <li>• BP vs SSC：紧急需求 vs 流程效率，如何平衡？</li>
              <li>• COE vs SSC：主数据口径不一致</li>
            </ul>
          </Card>
          <Card>
            <div className="text-sm font-semibold text-ink mb-2">治理机制</div>
            <ul className="space-y-1.5 text-sm text-slate-600">
              <li>• 月度三支柱联席会（COE 召集）</li>
              <li>• 季度 RACI 复盘 + 红线库更新</li>
              <li>• 重大争议：采购委员会拍板</li>
              <li>• 关键岗位双月轮岗（可选）</li>
            </ul>
          </Card>
        </div>
      </Section>
    </div>
  );
}
