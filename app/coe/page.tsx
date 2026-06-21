"use client";
import { Card } from "@/components/Card";
import { Pill } from "@/components/Pill";
import { Stat } from "@/components/Stat";
import { Section } from "@/components/Section";
import { SystemModal } from "@/components/SystemModal";
import { StoryLane } from "@/components/StoryLane";
import { TIMELINE, CATEGORIES, type Event } from "@/lib/data";
import { useState } from "react";

const PHASE_LABEL: Record<string, string> = {
  NPI: "新平台立项",
  SOURCING: "战略寻源",
  CONTRACT: "合同谈判",
  PRODUCTION: "量产运行",
  CRISIS: "危机响应",
  RECOVERY: "恢复复盘",
};

export default function CoePage() {
  const myEvents = TIMELINE.filter((e) => e.coe.action !== "");
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);

  return (
    <div>
      {/* 角色头 */}
      <div className="mb-8 rounded-2xl border border-violet-100 bg-violet-50 p-6">
        <div className="flex items-center gap-2 mb-3">
          <Pill tone="violet">COE</Pill>
          <Pill tone="slate">品类策略中心</Pill>
        </div>
        <h1 className="text-2xl font-bold text-ink">品类策略中心：看得远，才能让 BP 少救火</h1>
        <p className="mt-1 text-sm text-slate-600 leading-relaxed">
          COE 是三支柱的大脑。别人在救火的时候，COE 在研究为什么会着火。品类策略、TCO
          模型、双轨备份、技术替代方案——这些是 COE 的核心产出。COE
          的工作决定了整个采购体系能不能越来越聪明，而不是年年都在重复同样的问题。
        </p>
      </div>

      {/* KPI */}
      <Section title="COE 核心 KPI">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {[
            { label: "已发布品类策略", value: "3 / 3+", delta: "三大集采品类已定" },
            { label: "TCO 节约（年化）", value: "2.4 亿", delta: "+5.16pp vs 历史" },
            { label: "品类筛选模型", value: "已建立", delta: "影响力×供应复杂度" },
            { label: "数据治理覆盖率", value: "72%", delta: "目标 95%（W6）" },
          ].map((k) => (
            <Stat key={k.label} {...k} />
          ))}
        </div>
      </Section>

      {/* 卡拉杰克矩阵 */}
      <Section
        title="品类筛选模型：卡拉杰克矩阵"
        subtitle="来源：华翔管理层访谈（2026-06）· 采购影响力 × 供应复杂度评分，高分→集团直管集采，低分→分权授权"
      >
        <Card>
          <div className="relative mx-auto max-w-2xl" style={{ paddingBottom: "72%" }}>
            <svg
              viewBox="0 0 400 288"
              className="absolute inset-0 w-full"
              style={{ fontFamily: "inherit" }}
            >
              {/* 轴线 */}
              <line x1="60" y1="248" x2="380" y2="248" stroke="#cbd5e1" strokeWidth="1.5" />
              <line x1="60" y1="248" x2="60" y2="30" stroke="#cbd5e1" strokeWidth="1.5" />
              {/* 虚线网格 */}
              <line x1="220" y1="248" x2="220" y2="30" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="4,4" />
              <line x1="60" y1="139" x2="380" y2="139" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="4,4" />
              {/* 轴标签 */}
              <text x="220" y="278" textAnchor="middle" fontSize="11" fill="#64748b" fontWeight="600">供应复杂度 / 风险 →</text>
              <text x="18" y="139" textAnchor="middle" fontSize="11" fill="#64748b" fontWeight="600" transform="rotate(-90, 18, 139)">采购影响力 ↑</text>
              {/* 轴刻度 */}
              <text x="60" y="262" textAnchor="middle" fontSize="9" fill="#94a3b8">低</text>
              <text x="380" y="262" textAnchor="middle" fontSize="9" fill="#94a3b8">高</text>
              <text x="44" y="244" textAnchor="end" fontSize="9" fill="#94a3b8">低</text>
              <text x="44" y="38" textAnchor="end" fontSize="9" fill="#94a3b8">高</text>

              {/* 品类节点 */}
              {[
                // 象限 1：战略（右上）—— 高影响力+高复杂度
                { x: 295, y: 75, name: "安全件", cr3: "CR3=91%", color: "#ef4444", tone: "red", size: 44 },
                // 象限 2：杠杆（左上）—— 高影响力+低复杂度
                { x: 120, y: 65, name: "塑料粒子", cr3: "CR3=72%", color: "#8b5cf6", tone: "violet", size: 52 },
                { x: 155, y: 95, name: "化工化学", cr3: "CR3=65%", color: "#a78bfa", tone: "violet", size: 38 },
                { x: 100, y: 120, name: "紧固件", cr3: "CR3=78%", color: "#c4b5fd", tone: "violet", size: 36 },
                // 象限 3：瓶颈（右下）—— 低影响力+高复杂度
                { x: 300, y: 175, name: "进口原材料", cr3: "CR3=85%", color: "#f59e0b", tone: "amber", size: 40 },
                // 象限 4：非关键（左下）—— 低影响力+低复杂度
                { x: 110, y: 210, name: "表皮面料", cr3: "分散", color: "#94a3b8", tone: "slate", size: 28 },
                { x: 150, y: 225, name: "其他 N 个", cr3: "分散", color: "#cbd5e1", tone: "slate", size: 26 },
              ].map((item) => (
                <g key={item.name}>
                  <circle cx={item.x} cy={item.y} r={item.size / 2} fill={item.color} opacity="0.15" />
                  <circle cx={item.x} cy={item.y} r={item.size / 2} fill="none" stroke={item.color} strokeWidth="1.5" />
                  <text x={item.x} y={item.y - 2} textAnchor="middle" dominantBaseline="middle"
                    fontSize="10" fontWeight="700" fill="#1e293b">
                    {item.name}
                  </text>
                  <text x={item.x} y={item.y + 10} textAnchor="middle" dominantBaseline="middle"
                    fontSize="8" fill="#64748b">
                    {item.cr3}
                  </text>
                </g>
              ))}

              {/* 象限标签 */}
              <text x="160" y="52" textAnchor="middle" fontSize="10" fill="#a78bfa" fontWeight="700">杠杆型 Leverage</text>
              <text x="290" y="52" textAnchor="middle" fontSize="10" fill="#ef4444" fontWeight="700">战略型 Strategic</text>
              <text x="160" y="238" textAnchor="middle" fontSize="10" fill="#94a3b8" fontWeight="700">非关键 Non-critical</text>
              <text x="290" y="238" textAnchor="middle" fontSize="10" fill="#f59e0b" fontWeight="700">瓶颈型 Bottleneck</text>
            </svg>
          </div>

          {/* 图例 */}
          <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
            {[
              { label: "战略型（右上）", desc: "高影响力+高复杂度 → 集团直管，双源备份", color: "bg-red-100 text-red-700 border-red-200" },
              { label: "杠杆型（左上）✓", desc: "高影响力+低复杂度 → 集采谈判，降本空间最大", color: "bg-violet-100 text-violet-700 border-violet-200" },
              { label: "瓶颈型（右下）", desc: "低影响力+高复杂度 → 备份供应商，降低风险", color: "bg-amber-100 text-amber-700 border-amber-200" },
              { label: "非关键（左下）", desc: "低影响力+低复杂度 → 授权事业部，简化流程", color: "bg-slate-100 text-slate-600 border-slate-200" },
            ].map((l) => (
              <div key={l.label} className={`rounded border px-3 py-2 text-xs ${l.color}`}>
                <div className="font-semibold">{l.label}</div>
                <div className="mt-0.5 opacity-80">{l.desc}</div>
              </div>
            ))}
          </div>

          {/* 选品结论 */}
          <div className="mt-4 rounded-xl border border-violet-200 bg-violet-50 px-4 py-3 text-sm text-violet-800">
            <strong>COE 选品结论：</strong>三大集采品类（塑料粒子✓ 化工化学✓ 紧固件✓）均落在<strong>杠杆型象限</strong>，
            是集采降本效果最显著的品类。其余品类通过品类筛选评分模型，界定为集团直管或分权授权。
            剩余品类（表皮面料/玻璃/电子件/橡胶等）授权事业部在框架内执行，由 BP 监督，SSC 系统卡点。
          </div>
        </Card>
      </Section>

      {/* 故事线 */}
      <Section
        title="COE 故事线：3 大集采品类的战略介入路径"
        subtitle="点击节点查看 COE 在该节点的 SOP 动作及对应系统界面"
      >
        <StoryLane
          role="COE"
          selectedId={selectedEvent?.id}
          onSelect={(e) => setSelectedEvent(e)}
        />
      </Section>

      {/* COE 的战略价值：TCO 模型 */}
      <Section
        title="COE 的核心武器：TCO 模型"
        subtitle="在 PA66-GF30 谈判中，TCO 模型是如何帮 BP 争取到 12% 降价的"
      >
        <Card>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <div className="mb-3 text-sm font-semibold text-ink">S1 报价拆解 vs COE 基准</div>
              {[
                { item: "原料成本", s1: 62, coe: 62, note: "透明" },
                { item: "加工费", s1: 18, coe: 15, note: "高 3pp" },
                { item: "技术服务费", s1: 12, coe: 4, note: "虚高 8pp" },
                { item: "物流成本", s1: 5, coe: 5, note: "透明" },
                { item: "利润空间", s1: 3, coe: 3, note: "合理" },
              ].map((r) => (
                <div key={r.item} className="mb-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-600">{r.item}</span>
                    <span className="text-slate-400">{r.note}</span>
                  </div>
                  <div className="mt-0.5 flex items-center gap-1">
                    <div className="h-2 flex-1 rounded-full bg-slate-100">
                      <div className="h-2 rounded-full bg-violet-400" style={{ width: `${r.coe * 2}%` }} />
                    </div>
                    <div className="h-2 flex-1 rounded-full bg-slate-100">
                      <div className="h-2 rounded-full bg-rose-300" style={{ width: `${r.s1 * 2}%` }} />
                    </div>
                  </div>
                  <div className="flex justify-between text-xs text-slate-400">
                    <span>COE {r.coe}%</span>
                    <span>S1 {r.s1}%</span>
                  </div>
                </div>
              ))}
              <div className="mt-3 rounded border border-violet-200 bg-violet-50 p-2 text-xs text-violet-700">
                COE 结论：S1 报价中技术服务费虚高 8pp，谈判目标直指此项，要求降低至 4pp
              </div>
            </div>
            <div>
              <div className="mb-3 text-sm font-semibold text-ink">COE 在 PA66 生命周期中的战略决策</div>
              <ul className="space-y-3 text-sm text-slate-700">
                <li className="flex items-start gap-2">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400" />
                  <div><strong>T-18 个月</strong>：识别 Single-Source 风险，强制要求 S2 同步认证</div>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400" />
                  <div><strong>T-11 个月</strong>：TCO 模型发现 S1 报价虚高，提供谈判弹药</div>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400" />
                  <div><strong>T-9 个月</strong>：亲自出马谈判，用 S2 备选作杠杆，达成 12% 降价</div>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-400" />
                  <div><strong>T+18 个月</strong>：危机爆发，COE 立即启动 S2 紧急增产方案</div>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                  <div><strong>T+21 个月</strong>：危机解除，将 S2 正式纳入主供备选，S1 降权</div>
                </li>
              </ul>
            </div>
          </div>
        </Card>
      </Section>

      {/* COE 的全部事件 — 可点击 */}
      <Section
        title="COE 视角：PA66-GF30 全生命周期"
        subtitle={`共 ${myEvents.length} 个关键介入 · 点击卡片查看系统操作界面`}
      >
        <div className="space-y-2">
          {myEvents.map((e) => (
            <Card
              key={e.id}
              onClick={() => setSelectedEvent(e)}
              className="cursor-pointer hover:shadow-md hover:border-violet-200 transition-all duration-150"
            >
              <div className="flex items-start gap-3">
                <div className="shrink-0 rounded border border-slate-200 bg-slate-50 px-2 py-1 text-xs font-mono text-slate-500">
                  {e.week}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <Pill tone="slate">{PHASE_LABEL[e.phase]}</Pill>
                    <span className="text-sm font-semibold text-ink">{e.title}</span>
                    {/* 系统标签 */}
                    <div className="ml-auto flex items-center gap-1 shrink-0">
                      {e.systems.map((sys) => (
                        <span key={sys} className="rounded border border-slate-200 bg-white px-1.5 py-0.5 text-xs text-slate-400">
                          {sys}
                        </span>
                      ))}
                      <span className="flex items-center gap-1 rounded border border-violet-200 bg-violet-50 px-1.5 py-0.5 text-xs text-violet-600">
                        <svg className="h-3 w-3" viewBox="0 0 16 16" fill="none">
                          <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                        </svg>
                        查看系统
                      </span>
                    </div>
                  </div>
                  <div className="mt-2 flex flex-col gap-2 sm:flex-row sm:gap-4">
                    <div className="flex-1 rounded bg-violet-50 p-3 text-sm text-slate-700 leading-relaxed">
                      <div className="mb-1 text-xs font-semibold text-violet-700">SOP 落地动作</div>
                      {e.coe.action}
                    </div>
                    <div className="flex-1 rounded bg-rose-50 p-3 text-sm text-slate-700 leading-relaxed">
                      <div className="mb-1 text-xs font-semibold text-rose-700">SOP 管控要点</div>
                      {e.coe.concern}
                    </div>
                  </div>
                  <div className="mt-2 flex items-start gap-1.5 text-xs text-emerald-600">
                    <span className="shrink-0 mt-px font-semibold text-emerald-600">成果输出：</span>
                    <span>{e.coe.output}</span>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      {/* 配套系统 */}
      <Section title="COE 配套系统">
        <div className="flex flex-wrap gap-2">
          {["PLM", "BOM Master", "Cost Model (TCO)", "SRM", "QMS"].map((s) => (
            <Pill key={s} tone="violet">{s}</Pill>
          ))}
        </div>
        <div className="mt-3 rounded-lg border border-violet-100 bg-violet-50/50 px-3 py-2 text-xs text-slate-600">
          💡 <strong className="text-violet-700">三页联动</strong>：同一个节点在 COE / BP / SSC 三页上分别对应不同 SOP 动作与系统组合。
          建议从 COE 页面点击某节点进入弹窗，再切换到 BP / SSC 页面查看同一节点上的对应对接动作与系统。
        </div>
      </Section>

      {/* 系统弹窗 */}
      {selectedEvent && (
        <SystemModal
          event={selectedEvent}
          role="COE"
          onClose={() => setSelectedEvent(null)}
        />
      )}
    </div>
  );
}
