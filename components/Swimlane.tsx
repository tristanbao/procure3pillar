"use client";
import { Pill } from "./Pill";

const TONE: Record<string, "amber" | "violet" | "emerald"> = {
  COE: "violet",
  BP: "amber",
  SSC: "emerald",
};

const PHASES = [
  {
    key: "SOURCING",
    title: "战略寻源",
    horizon: "T-14 ~ T-9 月",
    goal: "品类策略 + 候选池",
    lanes: [
      { actor: "COE", actions: ["品类策略发布", "候选供应商初筛", "RFx 立项"] },
      { actor: "BP", actions: ["对齐主机厂 BOM", "业务需求翻译", "风险提前识别"] },
      { actor: "SSC", actions: ["主数据预登记", "供应商主档"] },
    ],
    outputs: ["品类策略书", "候选供应商名单 ≥ 3 家"],
  },
  {
    key: "NEGOTIATION",
    title: "商务谈判",
    horizon: "T-9 ~ T-6 月",
    goal: "价格 / 技术 / 产能三维博弈",
    lanes: [
      { actor: "COE", actions: ["TCO 模型分析", "供应商成本拆解", "谈判策略制定"] },
      { actor: "BP", actions: ["项目里程碑协同", "客户接口", "Escalation 通道"] },
      { actor: "SSC", actions: ["合同条款初审", "法务流程触发"] },
    ],
    outputs: ["技术评分表", "价格拆解模型", "谈判纪要"],
  },
  {
    key: "AWARD",
    title: "定点决策",
    horizon: "T-6 ~ T-4 月",
    goal: "定点 + 双轨备份",
    lanes: [
      { actor: "BP", actions: ["定点会主持", "项目层签批", "客户沟通"] },
      { actor: "COE", actions: ["单点风险复核", "备份方案制定"] },
      { actor: "SSC", actions: ["供应商准入合规", "资质审查"] },
    ],
    outputs: ["定点决议", "双轨备份方案", "框架合同"],
  },
  {
    key: "DELIVERY",
    title: "量产保供",
    horizon: "T-3 ~ SOP + 持续",
    goal: "0 断点 + QCD 持续改善",
    lanes: [
      { actor: "BP", actions: ["主机厂订单预测复核", "客户质量索赔", "年降传导"] },
      { actor: "COE", actions: ["年降谈判", "新工艺导入", "供应商分级调整"] },
      { actor: "SSC", actions: ["订单下达", "对账开票", "付款", "绩效记录"] },
    ],
    outputs: ["月度交付报告", "年降达成率", "供应商分级卡"],
  },
];

export function Swimlane() {
  return (
    <div className="space-y-6">
      {PHASES.map((p) => (
        <div
          key={p.key}
          className="overflow-hidden rounded-2xl border border-line bg-white"
        >
          <div className="flex flex-wrap items-center gap-3 border-b border-line bg-slate-50 px-5 py-3">
            <div className="text-base font-bold text-ink">{p.title}</div>
            <Pill tone="slate">{p.horizon}</Pill>
            <div className="ml-auto text-sm text-slate-500">
              目标：{p.goal}
            </div>
          </div>
          <div className="grid grid-cols-1 gap-0 md:grid-cols-3">
            {p.lanes.map((l) => (
              <div
                key={l.actor}
                className="border-line p-4 md:border-r md:last:border-r-0"
              >
                <div className="mb-3">
                  <Pill tone={TONE[l.actor]}>{l.actor}</Pill>
                </div>
                <ul className="space-y-1.5">
                  {l.actions.map((a) => (
                    <li key={a} className="flex items-start gap-2 text-xs text-slate-600">
                      <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" />
                      {a}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-line bg-slate-50 px-5 py-2.5">
            <span className="text-xs text-slate-400">产出：</span>
            {p.outputs.map((o, i) => (
              <span key={o} className="ml-2 text-xs font-medium text-slate-600">
                {i > 0 && "·"} {o}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
