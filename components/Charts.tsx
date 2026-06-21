export function BarChart({
  data,
  max,
  format = (v) => String(v),
  color = "bg-brand-500",
}: {
  data: { label: string; value: number; sub?: string }[];
  max?: number;
  format?: (v: number) => string;
  color?: string;
}) {
  const m = max ?? Math.max(...data.map((d) => d.value), 1);
  return (
    <div className="space-y-2">
      {data.map((d) => (
        <div key={d.label}>
          <div className="mb-1 flex items-baseline justify-between text-sm">
            <span className="text-slate-700">{d.label}</span>
            <span className="font-semibold text-ink">{format(d.value)}</span>
          </div>
          <div className="h-2 w-full rounded-full bg-slate-100">
            <div
              className={`h-2 rounded-full ${color}`}
              style={{ width: `${Math.max(2, (d.value / m) * 100)}%` }}
            />
          </div>
          {d.sub && (
            <div className="mt-0.5 text-xs text-slate-400">{d.sub}</div>
          )}
        </div>
      ))}
    </div>
  );
}

export function Donut({
  value,
  label,
  color = "#2563eb",
}: {
  value: number; // 0-100
  label: string;
  color?: string;
}) {
  const r = 36;
  const c = 2 * Math.PI * r;
  const dash = (value / 100) * c;
  return (
    <div className="flex items-center gap-3">
      <svg width="96" height="96" viewBox="0 0 96 96">
        <circle
          cx="48"
          cy="48"
          r={r}
          fill="none"
          stroke="#e2e8f0"
          strokeWidth="10"
        />
        <circle
          cx="48"
          cy="48"
          r={r}
          fill="none"
          stroke={color}
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={`${dash} ${c - dash}`}
          transform="rotate(-90 48 48)"
        />
        <text
          x="48"
          y="52"
          textAnchor="middle"
          fontSize="16"
          fontWeight="700"
          fill="#0f172a"
        >
          {value}%
        </text>
      </svg>
      <div className="text-sm text-slate-600">{label}</div>
    </div>
  );
}
