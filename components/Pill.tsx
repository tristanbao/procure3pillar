export type Tone = "blue" | "amber" | "rose" | "emerald" | "slate" | "violet";

const TONE_CLASS: Record<Tone, string> = {
  blue: "bg-brand-50 text-brand-700 border-brand-100",
  amber: "bg-amber-50 text-amber-700 border-amber-100",
  rose: "bg-rose-50 text-rose-700 border-rose-100",
  emerald: "bg-emerald-50 text-emerald-700 border-emerald-100",
  slate: "bg-slate-100 text-slate-700 border-slate-200",
  violet: "bg-violet-50 text-violet-700 border-violet-100",
};

export function Pill({
  children,
  tone = "slate",
}: {
  children: React.ReactNode;
  tone?: Tone;
}) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${TONE_CLASS[tone]}`}
    >
      {children}
    </span>
  );
}

export function riskTone(level: "高" | "中" | "低" | "中高"): Tone {
  if (level === "高") return "rose";
  if (level === "中高" || level === "中") return "amber";
  return "emerald";
}

export function complexityTone(c: "高" | "中" | "低"): Tone {
  if (c === "高") return "violet";
  if (c === "中") return "blue";
  return "slate";
}
