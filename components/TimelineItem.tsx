"use client";
import { useState } from "react";
import { Pill, Tone } from "./Pill";
import { Card } from "./Card";
import { Event } from "@/lib/data";

const ACTOR_TONE: Record<string, "amber" | "violet" | "emerald"> = {
  COE: "violet",
  BP: "amber",
  SSC: "emerald",
};
const ACTOR_LABEL: Record<string, string> = {
  COE: "品类策略中心",
  BP: "业务伙伴",
  SSC: "共享服务中心",
};

const TYPE_TONE: Record<Event["type"], Tone> = {
  normal: "slate",
  risk: "amber",
  crisis: "rose",
  win: "emerald",
};
const TYPE_LABEL: Record<Event["type"], string> = {
  normal: "日常",
  risk: "风险预警",
  crisis: "危机",
  win: "里程碑",
};

export function TimelineItem({ event }: { event: Event }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      {/* 连接线 */}
      <div className="absolute left-6 top-14 bottom-0 w-px bg-line" />

      {/* 主行 */}
      <div
        className={`relative mb-1 flex cursor-pointer items-start gap-4 rounded-2xl border p-4 transition-all ${
          open
            ? event.type === "crisis"
              ? "border-rose-300 bg-rose-50 shadow-sm"
              : event.type === "risk"
                ? "border-amber-200 bg-amber-50 shadow-sm"
                : event.type === "win"
                  ? "border-emerald-200 bg-emerald-50 shadow-sm"
                  : "border-brand-200 bg-brand-50 shadow-sm"
            : "border-line bg-white hover:border-brand-200 hover:bg-brand-50/30"
        }`}
        onClick={() => setOpen(!open)}
      >
        {/* 时间轴圆点 */}
        <div
          className={`relative z-10 grid h-12 w-12 shrink-0 place-items-center rounded-full border-2 text-xs font-bold ${
            event.type === "crisis"
              ? "border-rose-400 bg-rose-100 text-rose-700"
              : event.type === "risk"
                ? "border-amber-400 bg-amber-100 text-amber-700"
                : event.type === "win"
                  ? "border-emerald-400 bg-emerald-100 text-emerald-700"
                  : "border-slate-300 bg-white text-slate-600"
          }`}
        >
          {event.week}
        </div>

        {/* 内容 */}
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm font-semibold text-ink">{event.title}</span>
            <Pill tone={TYPE_TONE[event.type]}>{TYPE_LABEL[event.type]}</Pill>
            {event.escalation && (
              <Pill tone="rose">
                ⚡ 升级 {event.escalation.from} → {event.escalation.to}
              </Pill>
            )}
          </div>
          <div className="mt-1 text-sm text-slate-600">{event.summary}</div>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {event.systems.map((s) => (
              <span
                key={s}
                className="rounded border border-slate-200 bg-white px-1.5 py-0.5 text-xs text-slate-500"
              >
                {s}
              </span>
            ))}
            {event.features.map((f) => (
              <span
                key={f}
                className="rounded border border-violet-200 bg-violet-50 px-1.5 py-0.5 text-xs font-medium text-violet-700"
              >
                {f}
              </span>
            ))}
          </div>
        </div>

        {/* 展开箭头 */}
        <div className="shrink-0 text-slate-400">
          <svg
            className={`h-5 w-5 transition-transform ${open ? "rotate-180" : ""}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>

      {/* 展开详情：3 角色视角 */}
      {open && (
        <div className="mb-4 ml-10 grid grid-cols-1 gap-3 rounded-2xl border border-line bg-slate-50 p-4 md:grid-cols-3">
          {(["coe", "bp", "ssc"] as const).map((role) => {
            const r = event[role];
            const roleKey = role.toUpperCase();
            const tone = ACTOR_TONE[roleKey];
            return (
              <div key={role} className="rounded-xl border border-line bg-white p-3">
                <div className="mb-2 flex items-center gap-2">
                  <Pill tone={tone}>{roleKey}</Pill>
                  <span className="text-xs text-slate-400">{ACTOR_LABEL[roleKey]}</span>
                </div>
                <div className="space-y-2.5 text-xs">
                  <div>
                    <div className="mb-0.5 font-semibold text-brand-700">SOP 落地动作</div>
                    <div className="rounded bg-brand-50 p-2 leading-relaxed text-slate-700">
                      {r.action}
                    </div>
                  </div>
                  <div>
                    <div className="mb-0.5 font-semibold text-rose-700">SOP 管控要点</div>
                    <div className="rounded bg-rose-50 p-2 leading-relaxed text-slate-700">
                      {r.concern}
                    </div>
                  </div>
                  <div>
                    <div className="mb-0.5 font-semibold text-emerald-700">成果输出</div>
                    <div className="rounded bg-emerald-50 p-2 leading-relaxed text-slate-700">
                      {r.output}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
