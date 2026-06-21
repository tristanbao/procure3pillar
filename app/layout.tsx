import type { Metadata } from "next";
import "./globals.css";
import { Nav } from "@/components/Nav";

export const metadata: Metadata = {
  title: "华翔电子 · 采购三支柱落地",
  description:
    "面向汽车零部件 Tier1 的采购三支柱体系落地咨询一体化交付 Demo。",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <body className="min-h-screen font-sans antialiased">
        <Nav />
        <main className="mx-auto max-w-7xl px-6 py-8">{children}</main>
        <footer className="border-t border-line bg-white">
          <div className="mx-auto max-w-7xl px-6 py-6 text-xs text-slate-400">
            © 2026 华翔电子咨询项目 · 内部沟通稿 · 数据为示意, 真实落地以甲方资料为准
          </div>
        </footer>
      </body>
    </html>
  );
}
