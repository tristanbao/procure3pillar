"use client";
import { Card } from "@/components/Card";
import { Pill } from "@/components/Pill";
import { Section } from "@/components/Section";
import { Swimlane } from "@/components/Swimlane";

export default function SwimlanePage() {
  return (
    <div>
      <Section
        title="端到端流程泳道图"
        subtitle="战略寻源 → 商务谈判 → 定点决策 → 量产保供 · 4 阶段 × 4 角色"
      >
        <Swimlane />
      </Section>

      <Section title="三支柱协作节奏" subtitle="把跨部门协作显性化">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          <Card>
            <div className="text-sm font-semibold text-ink">节奏</div>
            <ul className="mt-2 space-y-1.5 text-sm text-slate-600">
              <li>• 月度品类策略刷新会（COE 主持）</li>
              <li>• 周度跨支柱点检（BP 主持）</li>
              <li>• 日度异常工单（BP 主理）</li>
              <li>• 月度供应商分级（COE）</li>
            </ul>
          </Card>
          <Card>
            <div className="text-sm font-semibold text-ink">升级机制</div>
            <ul className="mt-2 space-y-1.5 text-sm text-slate-600">
              <li>• 异常 4h 内到 BP 升级 COE</li>
              <li>• 8h 未解到 COE</li>
              <li>• 24h 未解到 BP</li>
              <li>• 影响交付到采购 VP</li>
            </ul>
          </Card>
          <Card>
            <div className="text-sm font-semibold text-ink">关键交接点</div>
            <ul className="mt-2 space-y-1.5 text-sm text-slate-600">
              <li>• BP → COE：BOM 翻译 → 品类策略（T+1 周内）</li>
              <li>• COE：品类策略 → RFx 立项（T+3 天内）</li>
              <li>• BP：定点会 → 双轨备份（T+1 周）</li>
            </ul>
          </Card>
        </div>
      </Section>
    </div>
  );
}
