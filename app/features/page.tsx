"use client";
import { Card } from "@/components/Card";
import { Pill } from "@/components/Pill";
import { Section } from "@/components/Section";
import { FEATURES, TIMELINE } from "@/lib/data";

const PHASE_LABEL: Record<string, string> = {
  NPI: "新平台立项", SOURCING: "战略寻源", CONTRACT: "合同谈判",
  PRODUCTION: "量产运行", CRISIS: "危机响应", RECOVERY: "恢复复盘",
};

const TONE: Record<string, "violet" | "amber" | "emerald"> = {
  COE: "violet", BP: "amber", SSC: "emerald",
};

export default function FeaturesPage() {
  return (
    <div>
      {/* 头 */}
      <div className="mb-8 rounded-3xl border border-violet-100 bg-gradient-to-br from-violet-50 to-brand-50 p-8">
        <div className="text-xs uppercase tracking-widest text-slate-500 mb-2">
          基于《汽车零部件 Tier1 企业采购业务特点与方案针对性调整》
        </div>
        <h1 className="text-2xl font-bold text-ink">8 大业务特点 × 4 角色 × PA66-GF30 事件映射</h1>
        <p className="mt-2 text-sm text-slate-600 leading-relaxed max-w-3xl">
          下方展示每一条业务特点如何在 PA66-GF30 的 13 个关键事件中被体现：
          左侧是该特点的核心含义，右侧是该特点在 demo 中触发的具体事件，以及 4 个角色各自的相关动作。
          共覆盖 F1-F8，全部 8 大特点。
        </p>
      </div>

      {/* 8 大特点逐一展开 */}
      <div className="space-y-6">
        {FEATURES.map((f) => {
          const related = TIMELINE.filter((e) => e.features.includes(f.code));
          return (
            <div key={f.code}>
              {/* 特点头 */}
              <div className="flex flex-wrap items-center gap-3 mb-3">
                <span className="rounded-full bg-violet-600 px-4 py-1.5 text-sm font-bold text-white">
                  {f.code}
                </span>
                <div>
                  <div className="text-base font-bold text-ink">{f.title}</div>
                  <div className="text-xs text-slate-500">{f.subtitle}</div>
                </div>
                <span className="ml-auto text-xs text-slate-400">
                  涉及 {related.length} 个事件
                </span>
              </div>

              {/* 特点说明 */}
              <Card className="mb-3 border-violet-100 bg-violet-50/50">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div>
                    <div className="mb-1 text-xs font-semibold uppercase text-violet-600">特点原文</div>
                    <div className="text-sm text-slate-700 leading-relaxed">{f.detail}</div>
                  </div>
                  <div>
                    <div className="mb-1 text-xs font-semibold uppercase text-violet-600">Demo 中的体现</div>
                    <div className="text-sm text-slate-700 leading-relaxed">{f.demo_mapping}</div>
                  </div>
                </div>
              </Card>

              {/* 涉及的事件 */}
              <div className="space-y-2 ml-2">
                {related.map((e) => (
                  <Card key={e.id} className="p-4">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span className="font-mono text-xs text-slate-400">{e.week}</span>
                      <Pill tone="slate">{PHASE_LABEL[e.phase]}</Pill>
                      <span className="text-sm font-semibold text-ink">{e.title}</span>
                      {e.type === "crisis" && <Pill tone="rose">危机</Pill>}
                      {e.type === "risk" && <Pill tone="amber">风险</Pill>}
                      {e.type === "win" && <Pill tone="emerald">里程碑</Pill>}
                    </div>
                    <div className="text-xs text-slate-600 mb-3">{e.summary}</div>
                    {/* 3 角色相关动作 */}
                    <div className="grid grid-cols-1 gap-2 md:grid-cols-3">
                      {(["coe", "bp", "ssc"] as const).map((role) => {
                        const r = e[role];
                        const roleKey = role.toUpperCase();
                        return (
                          <div key={role} className="rounded-lg border border-line bg-slate-50 p-2">
                            <div className="mb-1">
                              <Pill tone={TONE[roleKey]}>{roleKey}</Pill>
                            </div>
                            <div className="text-xs text-slate-700 line-clamp-3">{r.action}</div>
                          </div>
                        );
                      })}
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
