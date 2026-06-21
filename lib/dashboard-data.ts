// ============================================================
// Dashboard 数据层：试点 BGBU + 4 品类 + 8 周路线图
// 对应方案：4.1.3 品类策略 / 4.4 指标看板 / 7.2 实施路线
// ============================================================

export type Bgbu = "大内饰" | "劳伦斯";

export type MaturityLevel = "L1 起步" | "L2 试行" | "L3 落地" | "L4 优化" | "L5 自驱";

// ---------- 整体项目状态 ----------
export const PROJECT_META = {
  name: "采购三支柱体系落地（一期）",
  scope: "大内饰 BGBU + 劳伦斯 BGBU（共用同一 ERP 组织）· 年采购额 12.3 亿 · 辐射全集团 45 亿",
  deadline: "2026-07-31",
  startDate: "2026-06-01",
  totalWeeks: 8,
  currentWeek: 4,  // 当前是第 4 周
  overallProgress: 0.42,
  steeringCommittee: "采购转型指导委员会 · VP-陈总挂帅",
  sponsor: "集团采购中心",
  // 真实数据锚点（来源：华翔管理层访谈，2026-06）
  annualSpend: 45,        // 全集团年采购额（亿元）
  tcoSavings: 2.4,        // 本年累计 TCO 降本额（亿元）
  savingsTarget: 7,       // 本年降本目标（亿元）
  pilotSavingsRate: 10.56, // 试点品类（塑料粒子）降本率 %
  historicalSavingsRate: 5.4, // 历史降本率（含水分）
};

// ---------- 整体进度（WBS 8 大模块） ----------
export const WORK_BREAKDOWN = [
  { code: "W1", name: "现状盘点（BGBU 数据）", weeks: [1, 2], progress: 0.95, owner: "COE" },
  { code: "W2", name: "品类字典构建（4-5 级）", weeks: [3, 4], progress: 0.65, owner: "COE+BP" },
  { code: "W3", name: "4 个品类策略制定", weeks: [4, 6], progress: 0.40, owner: "COE" },
  { code: "W4", name: "三支柱职责/SOP 制度", weeks: [5, 6], progress: 0.30, owner: "三支柱" },
  { code: "W5", name: "BP 人员盘点与转型", weeks: [5, 7], progress: 0.20, owner: "HR+BP" },
  { code: "W6", name: "SSC 流程与 SLA", weeks: [5, 7], progress: 0.25, owner: "SSC" },
  { code: "W7", name: "驾驶舱 + 降本系统 PRD", weeks: [6, 8], progress: 0.15, owner: "数字化" },
  { code: "W8", name: "汇报评审与交付", weeks: [7, 8], progress: 0.05, owner: "PMO" },
];

// ---------- 高管驾驶舱 8 大核心 KPI ----------
// 口径定义见方案 4.4.3
export type Kpi = {
  code: string;
  name: string;
  value: number;       // 当前值
  target: number;      // 目标值
  unit: string;        // 单位（%/亿/次）
  direction: "up" | "down"; // up=越大越好, down=越小越好
  delta: number;       // 同比/环比
  deltaLabel: string;
  formula: string;     // 计算公式（来自 4.4.3）
  source: string;      // 数据来源系统
  status: "green" | "amber" | "red";
  comment: string;
  drilldown?: {
    bgbu: { name: Bgbu; value: number }[];
    trend: { month: string; value: number }[];
    breakdown: { label: string; value: number; unit: string }[];
  };
};

export const EXEC_KPIS: Kpi[] = [
  {
    code: "K-CST-01",
    name: "采购降本率",
    value: 10.56,
    target: 6.0,
    unit: "%",
    direction: "up",
    delta: 5.16,
    deltaLabel: "vs 历史 5.4%（含水分）",
    formula: "当期已实现降本额 ÷ 当期采购总额 ×100%",
    source: "降本系统 / ERP",
    status: "green",
    comment: "试点品类（塑料粒子）集采后一次性挤出水分：历史 5.4%→10.56%。全年目标 6%，结构降本贡献更大",
    drilldown: {
      bgbu: [
        { name: "大内饰", value: 11.2 },
        { name: "劳伦斯", value: 9.3 },
      ],
      trend: [
        { month: "1月", value: 5.4 }, { month: "2月", value: 5.8 },
        { month: "3月", value: 7.1 }, { month: "4月", value: 8.4 },
        { month: "5月", value: 9.6 }, { month: "6月", value: 10.56 },
      ],
      breakdown: [
        { label: "塑料粒子（主材+辅料一体）", value: 10.56, unit: "%" },
        { label: "化工化学（胶水/发泡剂等）", value: 4.2, unit: "%" },
        { label: "紧固件（螺钉螺母）", value: 20.0, unit: "%" },
        { label: "其他品类（非集采）", value: 2.1, unit: "%" },
      ],
    },
  },
  {
    code: "K-CST-02",
    name: "TCO 降本额（年化）",
    value: 24000,
    target: 70000,
    unit: "万元",
    direction: "up",
    delta: 8500,
    deltaLabel: "本年累计",
    formula: "Σ(老 TCO - 新 TCO),含采购+质量+物流+库存",
    source: "TCO 模型 / 降本系统",
    status: "green",
    comment: "塑料粒子（10.56%）+ 化工化学（4.2%）+ 紧固件（20%）三大品类集采，年化 2.4 亿。目标 7 亿（含全品类）",
    drilldown: {
      bgbu: [
        { name: "大内饰", value: 14800 },
        { name: "劳伦斯", value: 9200 },
      ],
      trend: [
        { month: "1月", value: 800 }, { month: "2月", value: 1100 },
        { month: "3月", value: 3600 }, { month: "4月", value: 6100 },
        { month: "5月", value: 15800 }, { month: "6月", value: 24000 },
      ],
      breakdown: [
        { label: "塑料粒子（集采：主材+辅料一体化）", value: 15600, unit: "万元" },
        { label: "化工化学（胶水/发泡剂/色母等）", value: 4200, unit: "万元" },
        { label: "紧固件（656 万采购额→降 130 万）", value: 130, unit: "万元" },
        { label: "其他品类（非集采/分权）", value: 4070, unit: "万元" },
      ],
    },
  },
  {
    code: "K-QUA-01",
    name: "来料合格率",
    value: 98.5,
    target: 99.0,
    unit: "%",
    direction: "up",
    delta: 0.4,
    deltaLabel: "同比",
    formula: "合格到货批次 ÷ 到货总批次 ×100%",
    source: "QMS 质量系统",
    status: "amber",
    comment: "塑料件合格率上升 0.6pp,电子件 PPM 仍偏高",
    drilldown: {
      bgbu: [
        { name: "大内饰", value: 98.9 },
        { name: "劳伦斯", value: 97.8 },
      ],
      trend: [
        { month: "1月", value: 97.6 }, { month: "2月", value: 97.8 },
        { month: "3月", value: 97.9 }, { month: "4月", value: 98.1 },
        { month: "5月", value: 98.3 }, { month: "6月", value: 98.5 },
      ],
      breakdown: [
        { label: "注塑件（外观+尺寸）", value: 99.4, unit: "%" },
        { label: "车规 MCU/PCBA", value: 97.2, unit: "%" },
        { label: "安全件（100% 全检）", value: 99.9, unit: "%" },
        { label: "进口原材料（成分检测）", value: 99.1, unit: "%" },
      ],
    },
  },
  {
    code: "K-DEL-01",
    name: "物料齐套率",
    value: 96.3,
    target: 98.0,
    unit: "%",
    direction: "up",
    delta: 1.1,
    deltaLabel: "同比",
    formula: "齐套订单数 ÷ 应齐套订单数 ×100%",
    source: "PMC / ERP",
    status: "amber",
    comment: "PA66-GF30 等进口料受地缘影响,推动双轨备份后预计 Q4 达标",
    drilldown: {
      bgbu: [
        { name: "大内饰", value: 97.1 },
        { name: "劳伦斯", value: 94.8 },
      ],
      trend: [
        { month: "1月", value: 93.5 }, { month: "2月", value: 94.1 },
        { month: "3月", value: 95.2 }, { month: "4月", value: 95.8 },
        { month: "5月", value: 96.0 }, { month: "6月", value: 96.3 },
      ],
      breakdown: [
        { label: "注塑件（标准品）", value: 98.5, unit: "%" },
        { label: "车规 MCU（长周期）", value: 92.0, unit: "%" },
        { label: "安全件（紧急绿色通道）", value: 100.0, unit: "%" },
        { label: "进口原材料（双轨备份中）", value: 93.8, unit: "%" },
      ],
    },
  },
  {
    code: "K-DEL-02",
    name: "订单准时交付率",
    value: 94.7,
    target: 96.0,
    unit: "%",
    direction: "up",
    delta: 0.9,
    deltaLabel: "同比",
    formula: "准时交付订单数 ÷ 总交付订单数 ×100%",
    source: "SRM / ERP",
    status: "amber",
    comment: "S1 断供危机已基本恢复,Q4 冲击可控",
    drilldown: {
      bgbu: [
        { name: "大内饰", value: 95.5 },
        { name: "劳伦斯", value: 93.2 },
      ],
      trend: [
        { month: "1月", value: 92.1 }, { month: "2月", value: 92.8 },
        { month: "3月", value: 93.5 }, { month: "4月", value: 94.0 },
        { month: "5月", value: 94.4 }, { month: "6月", value: 94.7 },
      ],
      breakdown: [
        { label: "标准品（自动订单）", value: 97.8, unit: "%" },
        { label: "非标品（BPM 审批中）", value: 89.3, unit: "%" },
        { label: "紧急插单", value: 91.5, unit: "%" },
        { label: "VMI 拉动式", value: 98.9, unit: "%" },
      ],
    },
  },
  {
    code: "K-EFF-01",
    name: "自动化订单占比",
    value: 72.0,
    target: 80.0,
    unit: "%",
    direction: "up",
    delta: 8.5,
    deltaLabel: "同比",
    formula: "系统自动生成订单数 ÷ 订单总数 ×100%",
    source: "ERP / RPA 平台",
    status: "amber",
    comment: "RPA 覆盖 65% 标准品订单,集采目录扩容后预计 Q3 达 78%",
    drilldown: {
      bgbu: [
        { name: "大内饰", value: 76.0 },
        { name: "劳伦斯", value: 65.0 },
      ],
      trend: [
        { month: "1月", value: 61.0 }, { month: "2月", value: 63.5 },
        { month: "3月", value: 65.8 }, { month: "4月", value: 68.1 },
        { month: "5月", value: 70.3 }, { month: "6月", value: 72.0 },
      ],
      breakdown: [
        { label: "集采目录品（自动下单）", value: 91.0, unit: "%" },
        { label: "VMI 品（系统拉动）", value: 88.0, unit: "%" },
        { label: "非标品（手工审批）", value: 42.0, unit: "%" },
        { label: "战略寻源品（RPA）", value: 78.0, unit: "%" },
      ],
    },
  },
  {
    code: "K-EFF-02",
    name: "PR→PO 平均时长",
    value: 18.5,
    target: 12.0,
    unit: "小时",
    direction: "down",
    delta: -4.2,
    deltaLabel: "同比(小时)",
    formula: "Σ(PO 生成时间 - PR 创建时间) ÷ 订单数",
    source: "ERP",
    status: "amber",
    comment: "标准品 8h 已达标;非标品 36h 仍偏高,BPM 优化进行中",
    drilldown: {
      bgbu: [
        { name: "大内饰", value: 15.0 },
        { name: "劳伦斯", value: 24.0 },
      ],
      trend: [
        { month: "1月", value: 26.5 }, { month: "2月", value: 24.8 },
        { month: "3月", value: 22.1 }, { month: "4月", value: 21.0 },
        { month: "5月", value: 19.6 }, { month: "6月", value: 18.5 },
      ],
      breakdown: [
        { label: "标准品（集采/自动）", value: 8.0, unit: "小时" },
        { label: "VMI 品（拉动式）", value: 6.0, unit: "小时" },
        { label: "非标品（BPM 审批）", value: 36.0, unit: "小时" },
        { label: "紧急插单", value: 4.0, unit: "小时" },
      ],
    },
  },
  {
    code: "K-CMP-01",
    name: "合规违例次数",
    value: 7,
    target: 0,
    unit: "次",
    direction: "down",
    delta: -3,
    deltaLabel: "环比",
    formula: "拆单+超目录+超权限审批的违例计数",
    source: "ERP + 合规规则引擎",
    status: "red",
    comment: "劳伦斯 BGBU 仍有 3 起超权限审批待整改,已下督办单",
    drilldown: {
      bgbu: [
        { name: "大内饰", value: 2 },
        { name: "劳伦斯", value: 5 },
      ],
      trend: [
        { month: "1月", value: 15 }, { month: "2月", value: 12 },
        { month: "3月", value: 10 }, { month: "4月", value: 9 },
        { month: "5月", value: 8 }, { month: "6月", value: 7 },
      ],
      breakdown: [
        { label: "超权限审批", value: 3, unit: "次" },
        { label: "拆单规避集采", value: 2, unit: "次" },
        { label: "超目录采购", value: 1, unit: "次" },
        { label: "未走 SRM 审批流", value: 1, unit: "次" },
      ],
    },
  },
];

// ---------- 红黄绿灯预警 + 价格-质量诊断 ----------
export type Alert = {
  level: "red" | "amber" | "green";
  title: string;
  detail: string;
  owner: string;       // 谁来推送给谁
  category: "价格-质量" | "供应" | "合规" | "数据" | "进度";
  bgbu?: Bgbu;
};

export const ALERTS: Alert[] = [
  // 价格-质量关联预警（呼应 4.4.3 模型）
  {
    level: "red",
    title: "塑料件价格-质量异常:PA66-GF30 报价同比下跌 12% + 关键尺寸均值偏移 0.03mm",
    detail: "S1 报价低于市场基准 8%,连续 3 批来料关键尺寸卡边,触发保供审查机制,BP 已下发 8D 工单",
    owner: "BP-李强 → COE-王芳",
    category: "价格-质量",
  },
  {
    level: "amber",
    title: "MCU 国产替代验证延期:瑞萨替代英飞凌 PPAP 推迟 2 周",
    detail: "客户工艺工程师对功能安全 ASIL-D 等级验收存在异议,BP 已申请 2 周延期并提交补偿方案",
    owner: "BP-陈伟 → COE-王芳",
    category: "供应",
    bgbu: "大内饰",
  },
  {
    level: "amber",
    title: "气囊骨架供应商单一来源:N2 占 100% 份额,无备份",
    detail: "COE 正在启动 N7 / N9 备用供应商 PPAP 认证,目标 Q3 完成",
    owner: "COE-王芳 → VP-陈总",
    category: "供应",
  },
  {
    level: "red",
    title: "劳伦斯 BGBU 3 起超权限审批未整改",
    detail: "涉及 2 起拆单规避审批 + 1 起超目录采购,SSC-张明已冻结违规采购员账号,待 BP 复核",
    owner: "SSC-张明 → BP-陈伟",
    category: "合规",
    bgbu: "劳伦斯",
  },
  {
    level: "amber",
    title: "主数据准确率未达标:大内饰有 47 个一物多码",
    detail: "MDM 治理进行中,预计 W6 关闭 80%,剩余迁移到 W8 统一处理",
    owner: "COE-王芳 → BP-李强",
    category: "数据",
    bgbu: "大内饰",
  },
  {
    level: "green",
    title: "断供危机 0 断线:S1 工厂爆炸后 21 天恢复,S2 紧急增产救场",
    detail: "危机期间未发生 OEM 产线停线,客户对华翔的应急保供评价从 B+ 提升到 A",
    owner: "三支柱联合",
    category: "供应",
  },
  {
    level: "green",
    title: "注塑件品类策略 v1.0 已发布,首批 3 家战略供应商框架协议签订完成",
    detail: "覆盖 80% 注塑件采购量,锁定 2 年价格 + 产能,预计年化降本 680 万",
    owner: "COE 注塑品类组",
    category: "进度",
  },
];

// ---------- 4 个品类的三支柱战略卡 ----------
export type CategoryCard = {
  code: string;
  name: string;
  selectionReason: string;     // 选品理由（对应方案 4 维度）
  selectionReasonTone: "amount" | "tech" | "quality" | "supply";
  annualSpend: string;
  supplierCount: number;
  cr3: string;
  coe: { action: string; target: string; progress: number; status: "green" | "amber" | "red" };
  bp: { action: string; target: string; progress: number; status: "green" | "amber" | "red"; bgbu: Bgbu };
  ssc: { action: string; target: string; progress: number; status: "green" | "amber" | "red" };
  risk: string;
  savingTarget: string;
};

// 三大集采品类（来源：华翔管理层访谈，2026-06）
export const CATEGORIES_PILOT: CategoryCard[] = [
  {
    code: "CAT-01",
    name: "塑料粒子",
    selectionReason: "高金额占比 · 集采第一优先级",
    selectionReasonTone: "amount",
    annualSpend: "约 16 亿（改性塑料粒子）",
    supplierCount: 8,
    cr3: "72%",
    coe: {
      action: "主材+辅料（金发统一供货）一体化谈判，去除采购员暗箱操作空间",
      target: "年化降本 10.56%（主材 5.4%→辅料水分 5%+）",
      progress: 0.85,
      status: "green",
    },
    bp: {
      action: "各事业部个性需求整合，统一报价口径，杜绝二次议价",
      target: "9 月前完成 80% 订单迁移到集团协议价",
      progress: 0.70,
      status: "green",
      bgbu: "大内饰",
    },
    ssc: {
      action: "集采目录已收录 280 个 SKU，实现自动下单；RPA 覆盖 85%",
      target: "PR→PO 自动化率 ≥ 90%",
      progress: 0.75,
      status: "green",
    },
    risk: "金发（主供）议价能力强，需警惕辅料捆绑销售",
    savingTarget: "年化降本 1.56 亿（主材+辅料一体化）",
  },
  {
    code: "CAT-02",
    name: "化工化学",
    selectionReason: "通用性强 · 供应商标准件多",
    selectionReasonTone: "tech",
    annualSpend: "约 2.1 亿（胶水/发泡剂/色母等）",
    supplierCount: 12,
    cr3: "65%",
    coe: {
      action: "建立品类筛选模型（采购影响力×供应复杂度），识别可集采范围",
      target: "年化降本 4.2%",
      progress: 0.55,
      status: "amber",
    },
    bp: {
      action: "各事业部胶水/发泡剂需求整合，统一框架协议",
      target: "Q3 完成框架协议签订",
      progress: 0.40,
      status: "amber",
      bgbu: "劳伦斯",
    },
    ssc: {
      action: "建立化工品主数据标准化，对接危化品合规资质管理",
      target: "主数据覆盖率 ≥ 95%",
      progress: 0.50,
      status: "amber",
    },
    risk: "部分特种添加剂为单一来源，需开发备份供应商",
    savingTarget: "年化降本 420 万",
  },
  {
    code: "CAT-03",
    name: "紧固件",
    selectionReason: "高度标准化 · 集采潜力最大",
    selectionReasonTone: "supply",
    annualSpend: "约 3,000 万",
    supplierCount: 15,
    cr3: "78%",
    coe: {
      action: "656 万采购额分析 → 通过动物模型识别水分，降本 130 万（20%）",
      target: "年化降本 300 万（10% 目标）",
      progress: 0.60,
      status: "green",
    },
    bp: {
      action: "螺钉螺母标准化整合，替换非最优供应商",
      target: "CR3 降至 60% 以下",
      progress: 0.50,
      status: "amber",
      bgbu: "大内饰",
    },
    ssc: {
      action: "建立紧固件电商目录，实现一键下单自动审批",
      target: "自动化下单率 ≥ 95%",
      progress: 0.55,
      status: "amber",
    },
    risk: "供应商配合度存疑（价格透明后利润空间压缩）",
    savingTarget: "年化降本 130 万（已实现）+ 目标 300 万",
  },
  {
    code: "CAT-04",
    name: "其他品类（分权授权）",
    selectionReason: "高定制化 · 事业部自主管理",
    selectionReasonTone: "supply",
    annualSpend: "其余 ~42 亿",
    supplierCount: 200,
    cr3: "分散",
    coe: {
      action: "建立品类筛选评分模型，输出卡拉杰克矩阵，定义集团直管/分权授权边界",
      target: "二期内完成全部品类分类（直管 3 个/分权 N 个）",
      progress: 0.30,
      status: "amber",
    },
    bp: {
      action: "BP 嵌入各事业部，在规则框架内执行品类管理",
      target: "事业部在授权范围内合规执行",
      progress: 0.20,
      status: "amber",
      bgbu: "大内饰",
    },
    ssc: {
      action: "系统卡点：非集采品类超目录采购需 SSC 审批，防范化整为零",
      target: "合规违例次数 ≤ 0",
      progress: 0.40,
      status: "amber",
    },
    risk: "定制化品类多（钢材/表皮面料/玻璃/橡胶/注塑件），无法一刀切集采",
    savingTarget: "品类筛选模型成熟后逐步扩大集采范围",
  },
];

// ---------- BGBU 对比（4.4.4 高管视图） ----------
// 真实结构：华翔管理层访谈——大内饰为 Tier-1（直接供应主机厂），劳伦斯为 Tier-2（供应大内饰）
export const BGBU_COMPARISON = {
  labels: ["战略品类落地", "降本达成率", "主数据质量", "BP 团队就位", "SSC 自动化", "合规健康度"],
  largeInterior: { name: "大内饰 BGBU", values: [78, 72, 68, 60, 80, 70] },     // Tier-1，直接主机厂
  lawrence: { name: "劳伦斯 BGBU", values: [62, 65, 72, 50, 75, 65] },          // Tier-2，供应大内饰
  detail: {
    "大内饰 BGBU": {
      headcount: "约 320 人（生产）/ 12 人（采购）",
      tier: "Tier-1（一级供应商）",
      projects: "30+ 个新项目并行，含赛力斯/特斯拉/吉利等",
      annualSpend: "年采购额 ~7.8 亿（试点一期）",
      keyCategories: ["塑料粒子", "化工化学", "紧固件"],
      pilotLead: "BP-李强（资深项目 BP）",
      strengths: "Tier-1 地位，主机厂议价能力强；集采推进快",
      weakness: "合规违例次数偏高，BP 双线汇报机制待强化",
    },
    "劳伦斯 BGBU": {
      headcount: "约 220 人（生产）/ 8 人（采购）",
      tier: "Tier-2（二级供应商）",
      projects: "12 个新项目 + 3 个域控平台（供应大内饰）",
      annualSpend: "年采购额 ~4.5 亿（试点一期）",
      keyCategories: ["PCBA", "进口原材料"],
      pilotLead: "BP-陈伟（域控专家）",
      strengths: "域控/电子件联合研发能力强；Tier-2 灵活性高",
      weakness: "Tier-2 利润薄，对大内饰依赖性强；需平衡价格与质量",
    },
  },
};

// ---------- 三支柱成熟度自评（L1-L5） ----------
export const MATURITY = {
  COE: { current: 2.6, target: 3.5, dimensions: [
    { name: "品类策略成熟度", value: 3 },
    { name: "战略供应商覆盖", value: 3 },
    { name: "TCO 降本机制", value: 2 },
    { name: "联合研发能力", value: 2 },
    { name: "数据治理", value: 3 },
  ]},
  BP: { current: 2.4, target: 3.5, dimensions: [
    { name: "ESI 早期介入", value: 3 },
    { name: "目标成本达成", value: 2 },
    { name: "双线汇报协同", value: 2 },
    { name: "项目 BP 配比", value: 3 },
    { name: "客户接口能力", value: 2 },
  ]},
  SSC: { current: 2.8, target: 3.5, dimensions: [
    { name: "PR→PO 时效", value: 3 },
    { name: "RPA 自动化", value: 3 },
    { name: "三单匹配准确率", value: 3 },
    { name: "SLA/OLA 执行", value: 2 },
    { name: "合规卡点", value: 3 },
  ]},
};

// ---------- 4 个品类的供方结构（辅助图表） ----------
// 真实数据来源：华翔管理层访谈，2026-06
export const CATEGORY_SUPPLIER_STRUCTURE = [
  { code: "CAT-01", name: "塑料粒子", top: 72, mid: 18, tail: 10, suppliers: 8 },
  { code: "CAT-02", name: "化工化学", top: 65, mid: 22, tail: 13, suppliers: 12 },
  { code: "CAT-03", name: "紧固件", top: 78, mid: 15, tail: 7, suppliers: 15 },
  { code: "CAT-04", name: "其他品类", top: 40, mid: 30, tail: 30, suppliers: 200 },
];
