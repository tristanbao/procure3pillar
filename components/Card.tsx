import type { ReactNode, MouseEventHandler } from "react";

export function Card({
  children,
  className = "",
  tone = "default",
  onClick,
}: {
  children: ReactNode;
  className?: string;
  tone?: "default" | "brand" | "warn" | "success";
  onClick?: MouseEventHandler<HTMLDivElement>;
}) {
  const tones = {
    default: "bg-white border-line",
    brand: "bg-brand-50 border-brand-100",
    warn: "bg-amber-50 border-amber-100",
    success: "bg-emerald-50 border-emerald-100",
  };
  return (
    <div
      onClick={onClick}
      className={`rounded-2xl border p-5 shadow-sm ${tones[tone]} ${className}`}
    >
      {children}
    </div>
  );
}
