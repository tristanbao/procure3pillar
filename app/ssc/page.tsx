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

export default function SscPage() {
  const myEvents = TIMELINE.filter((e) => e.ssc.action !== "");
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);

  return (
    <div>
      {/* 角色头 */}
      <div className="mb-8 rounded-2xl border border-emerald-100 bg-emerald-50 p-6">
        <div className="flex items-center gap-2 mb-3">
          <Pill tone="emerald">SSC</Pill>
          <Pill tone="slate">共享服务中心</Pill>
        </div>
        <h1 className="text-2xl font-bold text-ink">共享服务中心：三单匹配、合同归档、主数据</h1>
        <p className="mt-1 text-sm text-slate-600 leading-relaxed">
          SSC 是三支柱中最"后台"的角色。COE 定完策略，SSC 来归档；BP
          翻译完需求，SSC 来建档；每天 1,200 张订单从 SSC 流过。
          SSC 的工作，是把执行过程中的每一个动作，都转化成干净的、可追溯的、系统化的数据。
          没有 SSC 的主数据，三支柱就只能靠 Excel 和微信群协作。
        </p>
      </div>

      {/* KPI */}
      <Section title="SSC 核心 KPI">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {[
            { label: "日均处理订单", value: "1,200+", delta: "RPA 覆盖 65%（目标 85%）" },
            { label: "三单匹配率", value: "97.4%", delta: "目标 ≥ 95%" },
            { label: "月结关账", value: "T+3", delta: "目标 ≤ T+5" },
            { label: "主数据准确率", value: "99.2%", delta: "目标 95%（W6 关闭 80%）" },
          ].map((k) => (
            <Stat key={k.label} {...k} />
          ))}
        </div>
      </Section>

      {/* SLA 服务级别协议 */}
      <Section
        title="SSC 服务级别协议（SLA）"
        subtitle="来源：方案 PDF §3 + 华翔管理层访谈（2026-06）"
      >
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-4">
          {[
            {
              name: "PR→PO（常规）",
              current: "18.5h",
              target: "< 4h",
              unit: "小时",
              status: "red",
              note: "标准品已达标 8h，非标品 36h 拉高均值",
            },
            {
              name: "PR→PO（紧急）",
              current: "4h",
              target: "< 4h",
              unit: "小时",
              status: "green",
              note: "已达标，24/48h 紧急通道",
            },
            {
              name: "三单匹配",
              current: "97.4%",
              target: "≥ 95%",
              unit: "",
              status: "green",
              note: "安全件 100% 强校验",
            },
            {
              name: "付款处理",
              current: "T+3",
              target: "T+7",
              unit: "",
              status: "green",
              note: "优于目标，财务共享链路已打通",
            },
          ].map((sla) => {
            const statusStyle = {
              green: { bar: "bg-emerald-500", text: "text-emerald-700", border: "border-emerald-200", bg: "bg-emerald-50" },
              amber: { bar: "bg-amber-500", text: "text-amber-700", border: "border-amber-200", bg: "bg-amber-50" },
              red:   { bar: "bg-rose-500", text: "text-rose-700", border: "border-rose-200", bg: "bg-rose-50" },
            }[sla.status as "green" | "amber" | "red"];
            return (
              <div key={sla.name} className={`rounded-xl border ${statusStyle.border} ${statusStyle.bg} p-4`}>
                <div className={`text-xs font-semibold ${statusStyle.text} mb-1`}>{sla.name}</div>
                <div className="flex items-baseline gap-2 my-1">
                  <span className="text-2xl font-bold text-ink">{sla.current}</span>
                  <span className="text-sm text-slate-400">/ {sla.target}</span>
                </div>
                <div className={`text-xs font-medium ${sla.status === "green" ? "text-emerald-600" : "text-rose-600"}`}>
                  {sla.status === "green" ? "✓ 达标" : sla.status === "amber" ? "⚠ 预警" : "✗ 未达标"}
                </div>
                <div className="mt-2 text-xs text-slate-500 leading-relaxed">{sla.note}</div>
              </div>
            );
          })}
        </div>

        {/* 合规卡点说明 */}
        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
            <div className="text-sm font-bold text-emerald-800 mb-2">SSC 合规过滤网：非集采品类卡点</div>
            <ul className="space-y-1.5 text-xs text-emerald-700">
              <li>• 超目录采购：必须 SSC 审批 → 防止"化整为零"</li>
              <li>• 拆单规避审批：系统自动识别 → 自动挂起 + 通知 COE</li>
              <li>• 超权限审批：账号冻结 → 须 BP+SSC 联合复核</li>
              <li>• 当前合规违例：7 次/季度 → 目标 ≤ 0</li>
            </ul>
          </div>
          <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
            <div className="text-sm font-bold text-amber-800 mb-2">SSC 人员外包计划（万睿合作）</div>
            <ul className="space-y-1.5 text-xs text-amber-700">
              <li>• 当前 SSC 人员：100+ 人（对账/收票/付款）</li>
              <li>• 目标外包后：60 人，成本 -40%</li>
              <li>• 宁波+北方人员 → 统一外包给万睿</li>
              <li>• 对账/收票/付款职责独立，不能合并（合规要求）</li>
            </ul>
          </div>
        </div>
      </Section>

      {/* 故事线 */}
      <Section
        title="SSC 故事线：12 个节点的主数据与执行归档"
        subtitle="点击节点查看 SSC 在该节点的 SOP 动作及对应系统界面"
      >
        <StoryLane
          role="SSC"
          selectedId={selectedEvent?.id}
          onSelect={(e) => setSelectedEvent(e)}
        />
      </Section>

      {/* 危机时刻 SSC */}
      <Section
        title="🔥 危机时刻：SSC 如何保障 1,200+ 订单的连续性"
        subtitle="T+18 周，S1 断供，SSC 冻结非紧急订单，重新排布 8 周发货"
      >
        <Card className="border-rose-200 bg-rose-50">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <div className="mb-3 text-xs font-semibold uppercase text-emerald-600">
                SSC 系统执行动作（SOP 落地）
              </div>
              <ul className="space-y-2 text-sm text-slate-700">
                <li>• 立即冻结 PA66-GF30 所有非紧急订单</li>
                <li>• 重新排布未来 8 周发货计划，优先保障 OEM 装配线</li>
                <li>• 创建紧急采购工单（EMO-2024-001），同步库存预计到达时间</li>
                <li>• 设置每日断供风险看板，实时更新库存数据</li>
                <li>• 启动紧急付款特批流程（T+7 天付款）</li>
              </ul>
            </div>
            <div>
              <div className="mb-3 text-xs font-semibold uppercase text-rose-600">
                SOP 管控要点（流程合规）
              </div>
              <ul className="space-y-2 text-sm text-slate-700">
                <li>• 哪些客户订单必须保障，哪些可以延后？需要 BP 和 COE 联合决策</li>
                <li>• 紧急采购的发票能否与 PO、收货单快速匹配？</li>
                <li>• 主数据中 PA66-GF30 的供应商关联是否正确？切换到 S2 需要改什么？</li>
                <li>• 危机期间的特批流程能否形成制度，避免每次都 VP 特批？</li>
              </ul>
            </div>
          </div>
        </Card>
      </Section>

      {/* SSC 的全部事件 */}
      <Section title="SSC 视角：PA66-GF30 全生命周期" subtitle={`共 ${myEvents.length} 个关键动作 · 点击卡片查看系统操作界面`}>
        <div className="space-y-2">
          {myEvents.map((e) => (
            <Card
              key={e.id}
              onClick={() => setSelectedEvent(e)}
              className="cursor-pointer hover:shadow-md hover:border-emerald-200 transition-all duration-150"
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
                      <span className="flex items-center gap-1 rounded border border-emerald-200 bg-emerald-50 px-1.5 py-0.5 text-xs text-emerald-600">
                        <svg className="h-3 w-3" viewBox="0 0 16 16" fill="none">
                          <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                        </svg>
                        查看系统
                      </span>
                    </div>
                  </div>
                  <div className="mt-2 flex flex-col gap-2 sm:flex-row sm:gap-4">
                    <div className="flex-1 rounded bg-emerald-50 p-3 text-sm text-slate-700 leading-relaxed">
                      <div className="mb-1 text-xs font-semibold text-emerald-700">SOP 落地动作</div>
                      {e.ssc.action}
                    </div>
                    <div className="flex-1 rounded bg-rose-50 p-3 text-sm text-slate-700 leading-relaxed">
                      <div className="mb-1 text-xs font-semibold text-rose-700">SOP 管控要点</div>
                      {e.ssc.concern}
                    </div>
                  </div>
                  <div className="mt-2 flex items-start gap-1.5 text-xs text-emerald-600">
                    <span className="shrink-0 mt-px font-semibold text-emerald-600">成果输出：</span>
                    <span>{e.ssc.output}</span>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      {/* 配套系统 */}
      <Section title="SSC 配套系统">
        <div className="flex flex-wrap gap-2">
          {["SAP S/4", "OA（电子签）", "税控系统", "RPA 平台", "CLM（合同管理）"].map((s) => (
            <Pill key={s} tone="emerald">{s}</Pill>
          ))}
        </div>
      </Section>

      {/* 系统操作弹窗 */}
      {selectedEvent && (
        <SystemModal
          event={selectedEvent}
          role="SSC"
          onClose={() => setSelectedEvent(null)}
        />
      )}
    </div>
  );
}
