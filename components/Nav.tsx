"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV = [
  { label: "总览", href: "/" },
  { label: "驾驶舱", href: "/dashboard" },
  { label: "COE", href: "/coe" },
  { label: "BP", href: "/bp" },
  { label: "SSC", href: "/ssc" },
  { label: "业务特点", href: "/features" },
];

export function Nav() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center gap-1 px-4 py-3">
        {/* Logo */}
        <Link href="/" className="mr-4 flex items-center gap-2">
          <div className="grid h-8 w-8 place-items-center rounded-lg bg-brand-600 text-white text-sm font-bold">
            HX
          </div>
          <div>
            <div className="text-sm font-bold text-ink leading-none">华翔电子</div>
            <div className="text-xs text-slate-400 leading-none mt-0.5">采购三支柱</div>
          </div>
        </Link>

        {/* 导航链接 */}
        <nav className="flex flex-wrap items-center gap-1 ml-auto">
          {NAV.map((n) => {
            const active = pathname === n.href;
            return (
              <Link
                key={n.href}
                href={n.href}
                className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                  active
                    ? "bg-brand-100 text-brand-700"
                    : "text-slate-500 hover:bg-slate-100 hover:text-ink"
                }`}
              >
                {n.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
