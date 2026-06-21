"use client";
import { Card } from "@/components/Card";
import { Pill } from "@/components/Pill";
import { Stat } from "@/components/Stat";
import { Section } from "@/components/Section";
import { SystemModal } from "@/components/SystemModal";
import { StoryLane } from "@/components/StoryLane";
import { TIMELINE, type Event } from "@/lib/data";
import { useState } from "react";

const PHASE_LABEL: Record<string, string> = {
  NPI: "新平台立项",
  SOURCING: "战略寻源",
  CONTRACT: "合同谈判",
  PRODUCTION: "量产运行",
  CRISIS: "危机响应",
  RECOVERY: "恢复复盘",
};

export default function BpPage() {
  const myEvents = TIMELINE.filter((e) => e.bp.action !== "");
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);

  return (
    <div>
      {/* 角色头 */}
      <div className="mb-8 rounded-2xl border border-amber-100 bg-amber-50 p-6">
        <div className="flex items-center gap-2 mb-3">
          <Pill tone="amber">BP</Pill>
          <Pill tone="slate">业务伙伴</Pill>
        </div>
        <h1 className="text-2xl font-bold text-ink">业务伙伴：客户语言 ↔ 内部语言的翻译官</h1>
        <p className="mt-1 text-sm text-slate-600 leading-relaxed">
          BP 是三支柱中最"外交"的角色。一边是 OEM 的 BOM、需求变更、质量索赔，另一边是内部 COE
          的品类策略、SSC 的流程约束。BP 承接 COE 策略、执行落地，是客户与内部之间的唯一接口。
          并且在出现冲突的时候，有能力推动决策。
          下面这些事件，展示了一个 BP 在 PA66-GF30 全生命周期中真正在做的事。
        </p>
      </div>

      {/* KPI */}
      <Section title="BP 核心 KPI">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {[
            { label: "在跟主机厂项目", value: "14", delta: "覆盖 8 家 OEM（赛力斯/特斯拉/吉利等）" },
            { label: "需求提前期（周）", value: "16", delta: "目标 ≥ 12 周" },
            { label: "项目准时定点率", value: "92%", delta: "+5pp YoY" },
            { label: "客户索赔 PPM", value: "186", delta: "目标 ≤ 300" },
          ].map((k) => (
            <Stat key={k.label} {...k} />
          ))}
        </div>
      </Section>

      {/* 双线汇报组织图 */}
      <Section
        title="BP 双线汇报机制：强矩阵组织架构"
        subtitle="来源：方案 PDF §8.2 · 日常行政向事业部负责人汇报；采购专业/绩效考核向 COE 汇报"
      >
        <Card>
          <div className="flex flex-col items-center gap-0">
            {/* COE */}
            <div className="flex flex-col items-center gap-1">
              <div className="rounded-xl border-2 border-violet-400 bg-violet-50 px-5 py-3 text-center shadow-sm">
                <div className="text-xs font-bold text-violet-600">集团 COE</div>
                <div className="text-sm font-bold text-violet-800">采购卓越中心</div>
                <div className="text-xs text-violet-500 mt-0.5">专业逻辑 | 绩效考核 | 职业晋升</div>
              </div>
              <div className="h-5 w-px bg-violet-400" />
              <div className="h-3 w-px bg-violet-300" />
            </div>

            {/* BP 虚线汇报 */}
            <div className="relative flex w-full max-w-xl flex-col items-center gap-0">
              {/* 虚线上连 COE */}
              <div className="absolute top-0 left-1/2 h-3 w-px border-l-2 border-dashed border-violet-400"
                style={{ transform: "translateX(-50%) translateY(-12px)" }} />

              <div className="flex w-full items-center justify-between gap-4">
                {/* BP 大内饰 */}
                <div className="flex flex-1 flex-col items-center gap-1">
                  <div className="rounded-xl border-2 border-amber-400 bg-amber-50 px-4 py-2.5 text-center shadow-sm">
                    <div className="text-xs font-bold text-amber-600">BP-李强</div>
                    <div className="text-sm font-bold text-amber-800">大内饰 BGBU</div>
                    <div className="text-xs text-amber-500 mt-0.5">Tier-1 · 12 个采购人员</div>
                  </div>
                  <div className="flex flex-col items-center gap-0">
                    <div className="h-4 w-px border-l-2 border-dashed border-amber-400" />
                    <div className="flex items-center gap-1">
                      <div className="h-px flex-1 border-t-2 border-dashed border-amber-400" />
                      <div className="h-2 w-2 rotate-45 border border-amber-400 bg-white" />
                      <div className="h-px flex-1 border-t-2 border-dashed border-amber-400" />
                    </div>
                    <div className="h-4 w-px border-l-2 border-dashed border-amber-400" />
                    <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-2 text-center text-xs">
                      <div className="font-semibold text-amber-700">实线：事业部负责人</div>
                      <div className="text-amber-500 mt-0.5">日常行政 · 项目协调</div>
                    </div>
                  </div>
                </div>

                {/* 中间虚线 */}
                <div className="flex w-8 flex-col items-center">
                  <div className="h-4 w-px border-l-2 border-dashed border-amber-400" />
                  <div className="h-2 w-px bg-white" />
                  <div className="h-4 w-px border-l-2 border-dashed border-amber-400" />
                </div>

                {/* BP 劳伦斯 */}
                <div className="flex flex-1 flex-col items-center gap-1">
                  <div className="rounded-xl border-2 border-amber-400 bg-amber-50 px-4 py-2.5 text-center shadow-sm">
                    <div className="text-xs font-bold text-amber-600">BP-陈伟</div>
                    <div className="text-sm font-bold text-amber-800">劳伦斯 BGBU</div>
                    <div className="text-xs text-amber-500 mt-0.5">Tier-2 · 8 个采购人员</div>
                  </div>
                  <div className="flex flex-col items-center gap-0">
                    <div className="h-4 w-px border-l-2 border-dashed border-amber-400" />
                    <div className="flex items-center gap-1">
                      <div className="h-px flex-1 border-t-2 border-dashed border-amber-400" />
                      <div className="h-2 w-2 rotate-45 border border-amber-400 bg-white" />
                      <div className="h-px flex-1 border-t-2 border-dashed border-amber-400" />
                    </div>
                    <div className="h-4 w-px border-l-2 border-dashed border-amber-400" />
                    <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-2 text-center text-xs">
                      <div className="font-semibold text-amber-700">实线：事业部负责人</div>
                      <div className="text-amber-500 mt-0.5">日常行政 · 项目协调</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* BP 双角色 */}
          <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2">
            {[
              {
                name: "项目采购 BP",
                desc: "早期介入 ESI + 定点决策",
                kpi: "目标成本达成率 | 定点准时率 | PPM 客诉",
                color: "border-blue-200 bg-blue-50 text-blue-700",
                icon: "🧠",
              },
              {
                name: "工厂采购 BP",
                desc: "物料齐套 + 对账合规",
                kpi: "物料齐套率 | 合规次数 | PR→PO 时长",
                color: "border-emerald-200 bg-emerald-50 text-emerald-700",
                icon: "⚙️",
              },
            ].map((r) => (
              <div key={r.name} className={`rounded-xl border px-4 py-3 ${r.color}`}>
                <div className="mb-2 flex items-center gap-2">
                  <span className="text-lg">{r.icon}</span>
                  <span className="font-bold">{r.name}</span>
                </div>
                <div className="text-sm">{r.desc}</div>
                <div className="mt-1.5 rounded bg-white/60 px-2 py-1 text-xs font-medium">
                  核心 KPI：{r.kpi}
                </div>
              </div>
            ))}
          </div>

          {/* 说明 */}
          <div className="mt-4 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
            <strong>关键机制：</strong>BP 在规则框架内执行——品类策略由 COE 制定，BP
            在授权范围内动作；若需超框架决策（如增加供应商），须上报 COE+事业部联合审批。
            <span className="mt-1 block text-xs text-amber-600">
              来源：华翔管理层访谈（2026-06）——"集团把规则定好，人库内直选，供应商不止选，完了 24/48
              小时紧急通道帮他弄好"
            </span>
          </div>
        </Card>
      </Section>

      {/* 故事线 */}
      <Section
        title="BP 故事线：12 个节点的客户与项目接口"
        subtitle="点击节点查看 BP 在该节点的 SOP 动作及对应系统界面"
      >
        <StoryLane
          role="BP"
          selectedId={selectedEvent?.id}
          onSelect={(e) => setSelectedEvent(e)}
        />
      </Section>

      {/* 危机时刻 BP */}
      <Section
        title="🔥 危机时刻：BP 如何在客户和内部之间同时沟通"
        subtitle="T+18 周，S1 断供，BP 同时面对 OEM 客户和内部三支柱"
      >
        <Card className="border-rose-200 bg-rose-50">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <div className="mb-3 text-xs font-semibold uppercase text-amber-600">
                BP 对外接口动作（SOP 落地）
              </div>
              <ul className="space-y-2 text-sm text-slate-700">
                <li>• 第一时间联系 OEM 采购总监，报告断供风险</li>
                <li>• 申请临时减产 20%，调用 OEM 安全库存</li>
                <li>• 向 OEM 发送正式断供预警函</li>
                <li>• 申请 SOP 暂缓 3 周，同步恢复计划</li>
                <li>• 危机结束后提交《断供危机结案报告》</li>
              </ul>
            </div>
            <div>
              <div className="mb-3 text-xs font-semibold uppercase text-rose-600">
                SOP 管控要点（风险识别）
              </div>
              <ul className="space-y-2 text-sm text-slate-700">
                <li>• OEM 是否会因断供扣供应商评分，影响华翔在其他项目的竞标？</li>
                <li>• 客户指定的 S1 是合同方，但 S2 介入是否需要客户重新批准？</li>
                <li>• 合同中关于不可抗力的客户通知义务是否履行了？</li>
                <li>• 如果客户产线因材料问题停线，责任谁承担？</li>
              </ul>
            </div>
          </div>
        </Card>
      </Section>

      {/* BP 的全部事件 */}
      <Section title="BP 视角：PA66-GF30 全生命周期" subtitle={`共 ${myEvents.length} 个关键动作 · 点击卡片查看系统操作界面`}>
        <div className="space-y-2">
          {myEvents.map((e) => (
            <Card
              key={e.id}
              onClick={() => setSelectedEvent(e)}
              className="cursor-pointer hover:shadow-md hover:border-amber-200 transition-all duration-150"
            >
              <div className="flex items-start gap-3">
                <div className="shrink-0 rounded border border-slate-200 bg-slate-50 px-2 py-1 text-xs font-mono text-slate-500">
                  {e.week}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <Pill tone="slate">{PHASE_LABEL[e.phase]}</Pill>
                    <span className="text-sm font-semibold text-ink">{e.title}</span>
                    <div className="ml-auto flex items-center gap-1 shrink-0">
                      {e.systems.map((sys) => (
                        <span key={sys} className="rounded border border-slate-200 bg-white px-1.5 py-0.5 text-xs text-slate-400">
                          {sys}
                        </span>
                      ))}
                      <span className="flex items-center gap-1 rounded border border-amber-200 bg-amber-50 px-1.5 py-0.5 text-xs text-amber-600">
                        <svg className="h-3 w-3" viewBox="0 0 16 16" fill="none">
                          <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                        </svg>
                        查看系统
                      </span>
                    </div>
                  </div>
                  <div className="mt-2 flex flex-col gap-2 sm:flex-row sm:gap-4">
                    <div className="flex-1 rounded bg-amber-50 p-3 text-sm text-slate-700 leading-relaxed">
                      <div className="mb-1 text-xs font-semibold text-amber-700">SOP 落地动作</div>
                      {e.bp.action}
                    </div>
                    <div className="flex-1 rounded bg-rose-50 p-3 text-sm text-slate-700 leading-relaxed">
                      <div className="mb-1 text-xs font-semibold text-rose-700">SOP 管控要点</div>
                      {e.bp.concern}
                    </div>
                  </div>
                  <div className="mt-2 flex items-start gap-1.5 text-xs text-emerald-600">
                    <span className="shrink-0 mt-px font-semibold text-emerald-600">成果输出：</span>
                    <span>{e.bp.output}</span>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      {/* 配套系统 */}
      <Section title="BP 配套系统">
        <div className="flex flex-wrap gap-2">
          {["PMS（项目管理）", "QMS", "客户 EDI", "BOM 同步工具", "邮件/正式公函"].map((s) => (
            <Pill key={s} tone="amber">{s}</Pill>
          ))}
        </div>
      </Section>

      {/* 系统操作弹窗 */}
      {selectedEvent && (
        <SystemModal
          event={selectedEvent}
          role="BP"
          onClose={() => setSelectedEvent(null)}
        />
      )}
    </div>
  );
}
