"use client";
import { TIMELINE, PHASES, type Event } from "@/lib/data";
import { Pill } from "./Pill";

const ROLE_TONE: Record<string, { dot: string; bar: string; bg: string; text: string }> = {
  COE: { dot: "bg-violet-500", bar: "bg-violet-200", bg: "bg-violet-50", text: "text-violet-700" },
  BP: { dot: "bg-amber-500", bar: "bg-amber-200", bg: "bg-amber-50", text: "text-amber-700" },
  SSC: { dot: "bg-emerald-500", bar: "bg-emerald-200", bg: "bg-emerald-50", text: "text-emerald-700" },
};

const PHASE_COLOR: Record<string, string> = {
  NPI: "#94a3b8",
  SOURCING: "#8b5cf6",
  CONTRACT: "#2563eb",
  PRODUCTION: "#059669",
  CRISIS: "#dc2626",
  RECOVERY: "#d97706",
};

/**
 * 故事线组件：横向展示 PA66-GF30 全生命周期 12 个节点
 * - 按角色高亮该角色有动作的节点
 * - 按阶段着色
 * - 点击节点触发 onSelect 回调
 */
export function StoryLane({
  role,
  selectedId,
  onSelect,
}: {
  role: "COE" | "BP" | "SSC";
  selectedId?: string;
  onSelect: (e: Event) => void;
}) {
  const tone = ROLE_TONE[role];
  const events = TIMELINE;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm overflow-hidden">
      {/* 标题与图例 */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Pill tone={role === "COE" ? "violet" : role === "BP" ? "amber" : "emerald"}>
              {role} 视角
            </Pill>
            <span className="text-xs text-slate-500">
              PA66-GF30 全生命周期 · 共 {events.length} 个节点
            </span>
          </div>
          <h3 className="text-sm font-semibold text-ink">
            故事线：跟随一粒塑料粒子，看 {role} 在每一节点介入
          </h3>
        </div>
        <div className="flex items-center gap-3 text-xs text-slate-500">
          <div className="flex items-center gap-1.5">
            <span className={`h-2 w-2 rounded-full ${tone.dot}`} />
            {role} 介入
          </div>
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-slate-300" />
            {role} 不介入
          </div>
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-rose-500" />
            危机节点
          </div>
        </div>
      </div>

      {/* 阶段色带 */}
      <div className="mb-3 flex h-2 rounded-full overflow-hidden">
        {PHASES.map((p) => {
          const count = events.filter((e) => e.phase === p.key).length;
          return (
            <div
              key={p.key}
              className="h-full"
              style={{
                backgroundColor: p.color,
                width: `${(count / events.length) * 100}%`,
                opacity: 0.55,
              }}
              title={p.label}
            />
          );
        })}
      </div>

      {/* 阶段标签 */}
      <div className="mb-4 flex text-xs text-slate-500">
        {PHASES.map((p) => {
          const count = events.filter((e) => e.phase === p.key).length;
          return (
            <div
              key={p.key}
              className="flex items-center gap-1"
              style={{ width: `${(count / events.length) * 100}%` }}
            >
              <span className="h-1.5 w-1.5 rounded-full shrink-0" style={{ backgroundColor: p.color }} />
              <span className="truncate">{p.label}</span>
            </div>
          );
        })}
      </div>

      {/* 节点圆点 + 连接线 */}
      <div className="relative">
        {/* 主线 */}
        <div className="absolute left-0 right-0 top-4 h-0.5 bg-slate-200" />
        <div className="relative flex justify-between">
          {events.map((e) => {
            const roleData = e[role.toLowerCase() as "coe" | "bp" | "ssc"];
            const isInvolved = roleData.action !== "";
            const isCrisis = e.type === "crisis";
            const isSelected = e.id === selectedId;
            return (
              <button
                key={e.id}
                onClick={() => onSelect(e)}
                className="group relative flex flex-col items-center w-14"
                title={`${e.week} · ${e.title}`}
              >
                {/* 圆点 */}
                <div
                  className={`relative z-10 h-4 w-4 rounded-full border-2 transition-all ${
                    isSelected
                      ? "border-slate-800 ring-2 ring-offset-2 ring-slate-300 scale-125"
                      : isCrisis
                        ? "border-rose-500 bg-rose-500 group-hover:scale-125"
                        : isInvolved
                          ? `${tone.dot} border-white group-hover:scale-125`
                          : "border-slate-300 bg-white group-hover:scale-125"
                  }`}
                />
                {/* 周次 */}
                <div className={`mt-1.5 text-xs font-mono ${
                  isInvolved ? "text-ink font-semibold" : "text-slate-400"
                }`}>
                  {e.week}
                </div>
                {/* 简短标题 */}
                <div className={`mt-0.5 text-xs leading-tight text-center line-clamp-2 px-0.5 ${
                  isInvolved ? "text-slate-700" : "text-slate-400"
                }`}>
                  {e.title.length > 14 ? e.title.slice(0, 14) + "..." : e.title}
                </div>
                {/* 介入标记 */}
                {isInvolved && (
                  <div className={`mt-0.5 h-1 w-6 rounded-full ${tone.bar}`} />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* 提示文字 */}
      <div className="mt-4 rounded-lg bg-slate-50 px-3 py-2 text-xs text-slate-500 flex items-center gap-2">
        <svg className="h-3.5 w-3.5 text-slate-400" viewBox="0 0 16 16" fill="none">
          <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.2" />
          <path d="M8 5v3.5M8 11v.01" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
        点击任意节点查看该节点上 {role} 角色的 SOP 落地动作及对应系统操作界面
      </div>
    </div>
  );
}
