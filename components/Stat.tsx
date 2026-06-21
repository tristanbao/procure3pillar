export function Stat({
  label,
  value,
  delta,
}: {
  label: string;
  value: string;
  delta?: string;
}) {
  return (
    <div className="rounded-xl border border-line bg-white p-4">
      <div className="text-xs uppercase tracking-wide text-slate-500">
        {label}
      </div>
      <div className="mt-1 text-2xl font-bold text-ink">{value}</div>
      {delta && (
        <div className="mt-1 text-xs text-emerald-600">{delta}</div>
      )}
    </div>
  );
}
