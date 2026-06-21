// ============================================================
// 核心概念：物料（Material）是三支柱协作的主线
// 一个 Material 有多条 TimelineEvent，按时间顺序排列
// 每个 Event 有3个角色各自的视角（action / concern / output）：COE（寻源/策略）/ BP（执行/客户）/ SSC（交易处理）
// ============================================================

// ---------- 物料主档 ----------
export type Material = {
  code: string;
  name: string;
  spec: string;           // 典型规格
  usage: string;          // 用在哪些零件
  category: string;       // 属于哪个品类
  annualSpend: string;   // 年采购额
  keySupplier: string;   // 主供应商
  backupSupplier: string; // 备份供应商
  stockWeeks: number;    // 当前库存周数
};

// ---------- 时间线事件 ----------
export type EventPhase =
  | "NPI"
  | "SOURCING"
  | "CONTRACT"
  | "PRODUCTION"
  | "CRISIS"
  | "RECOVERY";

export type Event = {
  id: string;
  phase: EventPhase;
  week: string;          // 示意时间（相对 SOP 的周数）
  title: string;         // 事件标题
  type: "normal" | "risk" | "crisis" | "win";
  summary: string;       // 一句话描述
  // 3 个角色各自的视角
  coe: {
    action: string;     // 寻源策略、TCO、品类规划
    concern: string;
    output: string;
  };
  bp: {
    action: string;     // 执行落地、客户对接、异常响应
    concern: string;
    output: string;
  };
  ssc: {
    action: string;     // 订单、对账、付款、主数据
    concern: string;
    output: string;
  };
  // 触发升级时的升级路径
  escalation?: {
    from: string;   // "BP"
    to: string;     // "COE"
    reason: string;
    hours: number;  // 多少小时内
  };
  // 涉及的系统
  systems: string[];
  // 备注
  note?: string;
  // 涉及的 8 大业务特点（对应原文档）
  features: string[];
};

// ============================================================
// 物料数据：聚焦 PA66-GF30（工程塑料粒子）
// ============================================================
export const MATERIALS: Material[] = [
  {
    code: "PA66-GF30",
    name: "PA66-GF30（尼龙玻纤增强 30%）",
    spec: "PA66 + 30% 玻纤，耐热 230°C，拉伸强度 180 MPa",
    usage: "发动机支架、进气歧管、蓄电池支架、座椅骨架",
    category: "原料与辅料 / 工程塑料",
    annualSpend: "约 4,800 万元",
    keySupplier: "国际化工巨头 S1（索尔维 / 巴斯夫）",
    backupSupplier: "国内改性料厂商 S2（上海聚威）",
    stockWeeks: 4,
  },
  {
    code: "PCBA-MCU",
    name: "车身控制 MCU（英飞凌 TC3xx 系列）",
    spec: "Arm Cortex-R5F，双核，ASIL-D，512KB Flash",
    usage: "BCM 车身控制器、PEPS 无钥匙进入",
    category: "电子控制单元 / PCBA",
    annualSpend: "约 6,200 万元",
    keySupplier: "英飞凌",
    backupSupplier: "NXP / 瑞萨（国产替代中）",
    stockWeeks: 6,
  },
  {
    code: "HARNESS",
    name: "整车低压线束总成（具体项目）",
    spec: "整车低压线束，≥ 150 根导线，屏蔽与非屏蔽混布",
    usage: "整车低压电气连接",
    category: "线束与连接器",
    annualSpend: "约 8,400 万元",
    keySupplier: "科博达",
    backupSupplier: "莱尼 / 矢崎",
    stockWeeks: 2,
  },
];

// ============================================================
// 完整时间线：PA66-GF30 从 NPI 到危机恢复的 12 个关键事件
// ============================================================
export const TIMELINE: Event[] = [
  // ---- NPI ----
  {
    id: "PA66-NPI-01",
    phase: "NPI",
    week: "T-18",
    title: "新平台立项，PA66-GF30 进入 BOM，BP 提前介入 ESI",
    type: "normal",
    summary: "OEM 发布新平台 BOM，PA66-GF30 列入 3 个零件，COE 启动品类策略研究，BP 对接 OEM 工程，SSC 建物料编码",
    coe: {
      action: "查阅全球 PA66 供应商图谱，识别候选 S1（国际化工巨头）和 S2（国内改性料厂商）；启动《PA66-GF30 品类策略》编制",
      concern: "S1 是唯一通过 Tier1 认证的 PA66-GF30，单点风险极高；主料（PA66）+ 辅料（色母粒）是否要捆绑寻源？",
      output: "《PA66-GF30 品类策略》启动编制，明确寻源范围：主辅料一体化；指定 COE 品类经理统筹",
    },
    bp: {
      action: "将 OEM BOM 翻译为内部可采购规格，与工程确认关键参数；识别客户类型（主机厂项目 vs Tier 1 客户）并制定差异化服务策略",
      concern: "新平台 SOP T+14 个月，提前期 16 周，是否来得及？客户指定了 S1，备份 S2 是否合规？",
      output: "《BOM 翻译单》：PA66-GF30 规格确认，需求窗口 T-14 个月启动寻源；ESI 提前介入记录",
    },
    ssc: {
      action: "在 SAP 中预建 PA66-GF30 物料编码，关联 OEM 规格号；为色母粒等辅料建立关联物料组（MTRL-8832 物料组）",
      concern: "物料编码是否已存在于 SAP？是否需要新建？主辅料分开建档还是合并建组？",
      output: "物料编码 MTRL-8832 新建完成；辅料物料组建立；状态：待质量确认",
    },
    systems: ["SAP S/4", "PLM", "PMS"],
    features: ["F3-主辅料分离", "F1-双重客户结构"],
  },
  {
    id: "PA66-SRC-01",
    phase: "SOURCING",
    week: "T-14",
    title: "COE 发布品类策略：主辅料一体化锁定 S1 主供、S2 备份",
    type: "normal",
    summary: "COE 完成 PA66-GF30（含色母粒/助剂）品类策略：主辅料捆绑寻源，S1 为主供，S2 同步认证为双轨备份",
    coe: {
      action: "发布《PA66-GF30（含主辅料）品类策略书 v1.0》：明确禁止主辅料拆分采购；供应商须具备一体化供货能力；建立 TCO 基准",
      concern: "S1 同意配合 APQP，但 S2 认证还需 12 周，能否赶上 SOP？一体化策略 S1 会接受吗？",
      output: "《品类策略 v1.0》发布；RFx 任务分配：主供 S1，备份 S2；一体化寻源，禁止拆分",
    },
    bp: {
      action: "参加品类策略评审会，确认 S1 认证计划不影响项目节点；向 OEM 确认定点进度计划",
      concern: "客户 BOM 指定了 S1，但 S2 备份能否在 SOP 前完成认证？一体化采购是否需要客户重新批准？",
      output: "项目节点确认：S1 定点 T-10，S2 备份认证 T-8，与 SOP T+14 无冲突",
    },
    ssc: {
      action: "在 SRM 中录入 S1/S2 供应商主档，上传资质文件；为色母粒建立关联物料组",
      concern: "S1 供应商主档是否已有？还是需要全新建档？S2 的资质文件是否齐全？",
      output: "S1 供应商主档 SUP-2024-S1 已激活；S2 SUP-2024-S2 预登记；主辅料物料组关联完成",
    },
    systems: ["SRM", "SAP S/4", "CLM"],
    features: ["F3-主辅料分离", "F1-双重客户结构"],
  },
  {
    id: "PA66-SRC-02",
    phase: "SOURCING",
    week: "T-11",
    title: "S1 报价超预期：COE 用 TCO 模型拆穿，BP 设质量红线",
    type: "risk",
    summary: "S1 报价比 COE TCO 模型基准高出 18%；COE 提供谈判策略，BP 设定质量红线（禁止唯低价中标）",
    coe: {
      action: "运行 TCO 模型，发现 S1 报价含过高的技术服务费；向 BP 提供谈判弹药；明确：质量权重 ≥ 30%，价格跌破成本线强制二次审查",
      concern: "报价虚高是试探还是真实成本？如果不压价年化多支出 800 万；低价中标后 S1 会不会以次充好（特点 6）？",
      output: "《S1 成本拆解分析》：技术服务费虚高 12%，谈判目标降价 15%；《定点评审规则》：质量权重 ≥ 30%",
    },
    bp: {
      action: "向 COE 反馈项目利润率压力（无法接受超基准 5%）；提供主机厂年降目标（4%）供参考；执行质量评审打分",
      concern: "如果 S1 不降价，项目成本超标，主机厂年降目标怎么完成？谁来拍板接受？",
      output: "BP 向采购 VP 汇报，VP 指示：全力压价至基准 + 3%，否则换候选；质量评审：S1 技术评分 85 分",
    },
    ssc: {
      action: "整理 S1 历史合同价格，汇总近三年年降数据；整理历史来料 PPM 趋势数据，提交 COE/BP 参考",
      concern: "历史数据是否能证明 S1 有降价空间？历史来料 PPM 趋势如何（是否在恶化）？",
      output: "《S1 历史价格 + 质量分析》：年均涨幅 2.3%，存在 10-15% 降价空间；来料 PPM 稳定在 280（临界）",
    },
    systems: ["SRM", "SAP S/4", "Cost Model"],
    escalation: { from: "BP", to: "COE", reason: "三轮谈判后仍有 10% 价格差距，僵局", hours: 72 },
    features: ["F6-质量失效", "F8-主机厂年降传导"],
  },
  {
    id: "PA66-SRC-03",
    phase: "SOURCING",
    week: "T-9",
    title: "COE 出马，S1 接受 12% 降价；定点 + 模具产权确认",
    type: "win",
    summary: "COE 品类总监与 S1 亚太 VP 直接对话，锁定 12% 降价 + 18 个月价格锁死；主辅料捆绑写进合同，模具产权归华翔",
    coe: {
      action: "出马与 S1 亚太 VP 会谈，以 S2 备选方案为杠杆，2 小时达成原则性协议；合同明确：主辅料捆绑供货，禁止拆分",
      concern: "VP 直接谈有失身份，但 800 万年化节约值得；不能让 S1 感觉我们非他不可；S2 同步认证必须推进",
      output: "《原则性协议》：S1 降价 12%，18 个月锁价，主辅料捆绑供货；S2 同步进入 APQP 认证",
    },
    bp: {
      action: "将定点结果更新到 PMS 项目里程碑；向 OEM 报告定点完成（含年降 4% 传导计划）；确认模具产权归属（华翔买断，S1 代保管）",
      concern: "客户指定了 S1，但价格谈判中 S2 介入是否合规？需要向客户报备吗？主机厂年降目标如何分摊？",
      output: "向 OEM 采购发送定点通知邮件（主供 S1）；内部记录：年降 4% 由 S1 承担，主机厂传导达成",
    },
    ssc: {
      action: "在 SRM 中创建 S1 供应商认证档案，上传定点协议（含主辅料捆绑条款）；启动准入合规检查流程",
      concern: "供应商准入流程涉及哪些部门？主辅料捆绑条款是否在系统中体现？",
      output: "准入工单 ADMT-2024-S1 创建，流转：采购→质量→法务",
    },
    systems: ["SRM", "SAP S/4", "CLM"],
    features: ["F3-主辅料分离", "F8-主机厂年降传导", "F7-模具管理"],
  },
  {
    id: "PA66-CON-01",
    phase: "CONTRACT",
    week: "T-8",
    title: "合同条款卡在法务，BU 利益博弈暗流涌动",
    type: "risk",
    summary: "S1 合同因「管辖权条款」卡在法务审查 12 天；大内饰 BU 负责人私下联系 S1，质疑 COE 统一谈判的必要性",
    coe: {
      action: "发现大内饰 BU 绕过 COE 单独联系供应商，触发了「诸侯割据」的利益博弈条款；向采购 VP 报告 BU 越权行为",
      concern: "BU 绕过 COE 直接联系供应商，是历史惯例还是对新体系试探？是否需要动用「集采收益分享协议」化解？",
      output: "COE 向采购 VP 报告：BU 绕过集采直接联系供应商，建议启动「利益再分配」谈判；法务条款争议评估：不影响交付",
    },
    bp: {
      action: "SOP 节点 T+14 个月，当前 T-8，合同未签导致 PPAP 样品无法启动，升级至采购 VP；同时对接 OEM 的定点确认要求",
      concern: "SOP 节点如果因合同延误，是采购责任还是法务责任？客户指定的定点截止日期快到了怎么办？",
      output: "升级邮件发出：采购 VP → 法务 VP，VP 层面推动，5 天内解决",
    },
    ssc: {
      action: "整理历史同类合同模板供参考，标注已通过法务审查的条款；将主辅料捆绑条款写入合同管理系统（CLM）",
      concern: "S1 的合同模板与公司标准合同差异有多大？主辅料捆绑是否需要单独附件？",
      output: "合同差异分析表：12 项条款，8 项接受，3 项谈判，1 项红线（管辖权）；主辅料捆绑作为合同附件 A",
    },
    systems: ["CLM", "SAP S/4", "OA"],
    escalation: { from: "BP", to: "采购VP", reason: "合同审查超 10 天，SOP 前 PPAP 无法启动", hours: 48 },
    features: ["F2-诸侯割据", "F1-双重客户结构"],
  },
  {
    id: "PA66-CON-02",
    phase: "CONTRACT",
    week: "T-7",
    title: "VP 拍板：合同落地 + 模具清单交付 + SOP 启动",
    type: "win",
    summary: "采购 VP 与法务 VP 直接对话，管辖权条款双方各退一步，合同终版签署；BP 向客户报告定点完成，PPAP 启动",
    coe: {
      action: "参与合同终版评审，确认技术条款无遗留风险；确认主辅料捆绑条款已写入合同；模具保养责任条款确认",
      concern: "合同中是否保留了「技术变更通知」条款？模具保养责任是否明确（S1 代保管模式下）？",
      output: "《框架采购协议》终版签署，有效期 3 年，年度降价 3% 条款确认；主辅料捆绑条款生效；模具保养责任归 S1",
    },
    bp: {
      action: "更新项目里程碑；向 OEM 报告：PA66-GF30 定点完成，PPAP 启动（附年降传导计划）；模具清单移交确认（产权归华翔）",
      concern: "客户是否需要定点证书？PPAP 文件（控制计划/FMEA/MSA）是否齐全？模具由谁管理？",
      output: "向 OEM 提交《供应商批准请求（SAR）》；模具移交清单交付工厂采购；PPAP 文件提交",
    },
    ssc: {
      action: "在 CLM 中归档终版合同（含主辅料附件）；设置合同到期提醒（T-6 个月）；模具档案 MOLD-2024-01 建立",
      concern: "合同到期前多久需要触发续约谈判？模具状态谁负责更新？",
      output: "合同档案 CLA-2024-S1 归档；到期提醒 T-6 个月；模具档案建立，保养责任归供应商",
    },
    systems: ["CLM", "SAP S/4", "OA"],
    features: ["F7-模具管理", "F4-项目/量产移交"],
  },
  {
    id: "PA66-HANDOVER",
    phase: "PRODUCTION",
    week: "T+1",
    title: "SOP+1：BP 向 SSC 三阶段移交（第 1 阶段：日常订单）",
    type: "normal",
    summary: "SOP 量产，BP 开始向 SSC 移交日常订单管理权；按三阶段移交标准：SOP+1 月移交代工单，SOP+3 月移交质量，SOP+6 月彻底脱手",
    coe: {
      action: "确认三阶段移交标准已写入 BP 和 SSC 的工作手册；监控移交进度；审核 SOP+1 移交检查表",
      concern: "BP 是否会舍不得放手？SSC 能否承接日常订单管理的复杂度？",
      output: "《三阶段移交检查表》已分发 BP 和 SSC；移交里程碑写入 PMS",
    },
    bp: {
      action: "将 PA66-GF30 日常订单（PO 下达/交期跟进/对账）移交给 SSC；保留只读权限 + 异常接管权限（6 个月内）",
      concern: "移交后 SSC 能 handle 吗？客户紧急需求还能找 BP 吗？模具状态谁来盯？",
      output: "日常订单管理权移交给 SSC；BP 保留只读 + 异常接管权限（6 个月内）；模具状态继续由 BP 监控至 SOP+3",
    },
    ssc: {
      action: "接收 PA66-GF30 日常订单管理权；在 SAP 中承接 PO 下达/交期跟踪/对账操作；开始三单匹配",
      concern: "PA66-GF30 的价格主档是否正确？供应商联系人是否已更新？紧急订单能否快速响应？",
      output: "日常订单管理权接收完成；三单匹配流程启动；PA66-GF30 专属 SSC 联络人指定",
    },
    systems: ["SAP S/4", "SRM"],
    features: ["F4-项目/量产移交"],
  },
  {
    id: "PA66-PRD-01",
    phase: "PRODUCTION",
    week: "T+2（量产爬坡）",
    title: "S1 来料 PPM 偏高，BP 主理 8D：质量 vs 成本博弈",
    type: "risk",
    summary: "S1 第三批 PA66-GF30 来料 PPM 超标（320 PPM vs 目标 ≤ 150），SSC 触发质量异常工单，BP 主理 8D 调查",
    coe: {
      action: "收到质量异常通知，评估是否为批次问题还是 S1 工艺变更；启动价格-质量关联预警（跌破成本 + CPK 下降 = 红灯）",
      concern: "如果 S1 工艺变更未通知，可能涉及合同违约；同时担心：COE 降本压力是否导致 S1 以次充好？",
      output: "向 S1 发出《技术质疑函》：要求 5 个工作日内提供工艺变更说明；价格-质量关联预警触发",
    },
    bp: {
      action: "主理 8D 调查，协调 COE 和 SSC；与 OEM 质量工程师沟通评估影响；援引《质量对赌协议》要求 S1 赔偿",
      concern: "如果客户产线因材料问题停线，责任谁承担？是否需要向主机厂报备潜在风险？",
      output: "8D 报告 v1.0：根本原因是 S1 混料批次管理疏失；援引《质量对赌协议》要求 S1 赔偿；客户知情邮件发出：预计 2 周内解决",
    },
    ssc: {
      action: "在 QMS 中创建来料不良工单，处理退货/换货指令，更新 SAP 库存数据；冻结对 S1 的待处理发票",
      concern: "换货周期 5 天，库存 3 周，刚好临界，需要实时监控；发票暂停是否触发 S1 抗议？",
      output: "退货单 RM-2024-0312 创建；库存预警：当前 3.2 周，换货到位后 4.8 周",
    },
    systems: ["QMS", "WMS", "SAP S/4", "SRM"],
    features: ["F6-质量失效", "F3-主辅料分离"],
  },
  {
    id: "PA66-PRD-02",
    phase: "PRODUCTION",
    week: "T+6（量产稳定）",
    title: "年度降价达成 + SOP+3 质量监控权移交",
    type: "normal",
    summary: "COE 完成年降谈判，S1 接受 3.5%（超合同约定 3%）；SOP+3 月，质量稳定，BP 将质量监控权正式移交给工厂采购",
    coe: {
      action: "主导年降谈判：以 S2 通过 APQP 认证为筹码，S1 接受 3.5% 年降；更新 TCO 模型；将质量成本纳入净降本考核",
      concern: "S2 认证通过后，S1 是否会反过来压价报复？年降 3.5% 是否会影响 S1 质量稳定性？",
      output: "谈判纪要：S1 同意 3.5% 年降，超出合同约定 0.5pp；净降本额 = 采购降本 - 质量成本（对赌扣款后为正）",
    },
    bp: {
      action: "向项目财务确认年降收益归属；将年降结果向主机厂传导（年降 4% 目标达成）；执行 SOP+3 质量移交（模具保养状态 + 质量监控权移交）",
      concern: "年降收益是否需要与客户分享？质量移交后 BP 还有哪些权限？模具保养谁盯？",
      output: "年降传导报告提交 OEM（4% 达成）；SOP+3 移交完成，PPAP 文件清单确认，模具保养记录归档",
    },
    ssc: {
      action: "执行 SOP+3 移交检查表（PPAP 文件/模具清单/产能承诺书）；在 CLM 中创建降价补充协议归档；核对 SAP Info Record 价格更新",
      concern: "SOP+3 移交检查表中的汽车行业专项项是否齐全？",
      output: "补充协议 CLA-2024-S1-A1 归档；SOP+3 移交完成，PPAP 文件清单确认",
    },
    systems: ["SAP S/4", "CLM", "SRM", "QMS"],
    features: ["F8-主机厂年降传导", "F4-项目/量产移交", "F7-模具管理"],
  },
  {
    id: "PA66-CRI-01",
    phase: "CRISIS",
    week: "T+18",
    title: "S1 工厂爆炸：断供危机 + BU 利益博弈浮出水面",
    type: "crisis",
    summary: "S1 欧洲工厂发生安全事故，PA66 产能骤降；大内饰 BU 负责人借机向采购 VP 施压，要求「临时恢复 BU 自主采购权」，COE 启动「利益再分配」机制化解",
    coe: {
      action: "立即启动危机响应：评估 S2 认证状态，联系 S2 紧急增产；识别大内饰 BU 借危机谋利的风险，启动集采收益分享协议",
      concern: "S2 是否能快速供货？大内饰 BU 是否会借机绕开 COE 单独联系供应商？如何防止「诸侯割据」死灰复燃？",
      output: "S2 紧急增产评估：S2 库存 1 周 + 加班增产 2 周 = 3 周，仍缺 5 周；BU 越权采购风险上报 VP",
    },
    bp: {
      action: "联系 OEM 采购总监，报告断供风险，申请临时减产 20%；向主机厂提交断供预警函（含恢复计划）；警惕 BU 趁机绕开 COE 采购",
      concern: "OEM 会同意吗？如果不同意，华翔产线停线，每天损失约 80 万；客户指定的 S1 断供，责任如何界定？",
      output: "OEM 初步回应：临时减产批准 2 周，安全库存调用申请审批中（需 48h）；《断供预警函》发出",
    },
    ssc: {
      action: "冻结 PA66-GF30 所有非紧急订单，重新排布未来 8 周发货计划；甄别哪些是 BU 趁机冒领的紧急需求",
      concern: "哪些客户订单必须保障，哪些可以延后？需要 BP 和 COE 联合决策；BU 是否在趁机浑水摸鱼？",
      output: "《8 周供应排布表》发出：优先保障 OEM 装配线（大内饰项目），其余延后 2-4 周",
    },
    systems: ["SAP S/4", "SRM", "WMS"],
    escalation: { from: "BP", to: "COE", reason: "S1 断供 8 周，库存仅 3 周，市场溢价 180%，需 VP 授权紧急采购", hours: 4 },
    features: ["F2-诸侯割据", "F6-质量失效", "F1-双重客户结构"],
  },
  {
    id: "PA66-CRI-02",
    phase: "CRISIS",
    week: "T+18（断供第 3 天）",
    title: "COE 决策：S2 增产 + 市场现货并行；VP 授权紧急采购；BU 博弈暂时搁置",
    type: "risk",
    summary: "COE 召集危机会议，决策：S2 立即增产 + 市场现货补 3 周缺口 + 向 S1 追赔；VP 授权紧急采购（溢价 180%）；BU 自主采购诉求被驳回",
    coe: {
      action: "主持危机响应会议，决策：S2 紧急增产 + 市场现货 + 启动 S1 不可抗力索赔；动用「集采收益分享协议」稳住 BU",
      concern: "S1 能否认定为不可抗力？如果是，索赔能追回多少？BU 借机夺权如何防范？",
      output: "危机响应方案确定：S2 增产 3 周，市场现货 3 周；法务启动不可抗力评估；BU「集采收益分享协议」触发，保障 BU 利益",
    },
    bp: {
      action: "向 OEM 发送正式断供预警函，同步更新 PPAP 节点，请求 OEM 对 SOP 做适应性调整；安抚客户；协调紧急采购的对外沟通",
      concern: "OEM 是否会因断供扣供应商评分？合同中不可抗力的客户通知义务是什么？",
      output: "《断供预警函》发出；与 OEM 协商 SOP 暂缓 3 周，后续加速追回",
    },
    ssc: {
      action: "在 SAP 中创建紧急采购工单（低频大单 = >50 万，需 VP 授权）；同步更新库存预计到达时间；设置每日断供风险看板；甄别正常采购 vs 趁机冒领",
      concern: "紧急采购的发票和付款流程是否需要特批？三单匹配能否快速完成？",
      output: "紧急采购工单 EMO-2024-001 创建；付款流程：VP 预批，T+7 天付款",
    },
    systems: ["SAP S/4", "SRM", "CLM", "WMS"],
    escalation: { from: "COE", to: "采购VP", reason: "紧急采购溢价 180%，需 VP 授权；不可抗力索赔启动", hours: 8 },
    features: ["F2-诸侯割据", "F5-高频小单"],
  },
  {
    id: "PA66-REC-01",
    phase: "RECOVERY",
    week: "T+21",
    title: "S1 恢复供应，0 断线；S2 正式转正；双轨备份 SOP 建立",
    type: "win",
    summary: "S1 欧洲工厂复产，恢复正常供应；华翔 0 产线断线；S2 通过危机验证，正式转为主供备选（配额 30%）；COE 建立「年用量 Top 50 双轨备份 SOP」",
    coe: {
      action: "复盘危机：更新《PA66 供应风险地图》；将 S2 正式纳入双轨备份，S1 降为 A 类；启动 Top 50 物料双轨备份全面排查",
      concern: "这次危机暴露了哪些系统性漏洞？Top 50 物料中有多少是单点供应？COE 团队能否覆盖？",
      output: "《危机复盘报告》：S1 风险评级 A+→A；S2 升级为 A-，目标 3 年内占比 40%；Top 50 双轨备份 SOP 建立",
    },
    bp: {
      action: "向 OEM 提交危机结案报告，说明 0 断线保障，请求恢复 SOP 正常节奏；更新客户年降传导计划；确认 S2 纳入客户供应商名录",
      concern: "OEM 是否会对华翔的危机应对打分？S2 进入是否需要客户重新批准？",
      output: "《断供危机结案报告》提交 OEM；华翔供应商评级维持；S2 纳入供应商名录申请启动",
    },
    ssc: {
      action: "关闭紧急采购工单，归档所有危机期间文档，更新供应商绩效档案；将 S2 信息同步到供应商主档；与 S2 签订长期协议（配额 30%）",
      concern: "危机期间的特殊采购流程是否需要形成制度？S2 的付款条件与 S1 一致吗？",
      output: "《紧急采购制度 v1.0》草稿：VP 授权门槛、溢价上限、特批流程；S2 供应商档案完善；与 S2 签订《战略采购协议》",
    },
    systems: ["SAP S/4", "CLM", "SRM", "QMS"],
    features: ["F6-质量失效", "F7-模具管理"],
  },
  {
    id: "PA66-REC-02",
    phase: "RECOVERY",
    week: "T+24",
    title: "三支柱复盘会：把一次危机变成一套机制 + 速赢兑现",
    type: "normal",
    summary: "COE 召集三支柱复盘会，提炼 3 项机制改进；复盘年降传导达成率；验证「主辅料一体化」降本效果（5.4% → 10.56%）",
    coe: {
      action: "主导复盘：① 双轨备份 SOP（Top 50 物料强制双供）；② 供应风险预警仪表盘（库存 < 4 周自动预警）；③ 价格-质量关联算法（跌破成本 8% + CPK 下降 = 红灯）",
      concern: "这 3 项改进需要多少资源？Top 50 物料排查预计耗时多久？能否纳入下季度 COE 工作计划？",
      output: "《PA66 危机复盘 + 机制改进计划》：3 项改进纳入 Q3 COE 工作计划；速赢兑现：主辅料一体化降本 10.56%（超预期）",
    },
    bp: {
      action: "复盘 BP 在危机中的响应速度；更新《客户沟通模板 v2.0》（新增「供应风险预警 + 恢复计划」）；向 OEM 汇报年降传导达成（4%）",
      concern: "BP 的客户沟通模板是否需要更新？年降传导达成后是否需要重新评估客户关系？",
      output: "《客户沟通模板 v2.0》草稿；年降 4% 传导达成确认",
    },
    ssc: {
      action: "提交《PA66-GF30 主数据完整档案》；验证 SSC 订单分流策略（高频小单自动化）；整理《紧急采购三单匹配 SOP》简化版",
      concern: "PA66-GF30 的主数据是否完整？高频小单自动化后，SSC 效率提升了多少？",
      output: "PA66-GF30 主数据档案 MTRL-8832 完善；高频小单自动化后，SSC 处理效率提升 60%；《紧急采购三单匹配 SOP》提交财务审批",
    },
    systems: ["SAP S/4", "SRM", "QMS", "BI"],
    features: ["F2-诸侯割据", "F3-主辅料分离", "F5-高频小单", "F6-质量失效", "F8-主机厂年降传导"],
  },
];



// ============================================================
// 升级路径配置
// ============================================================
export const ESCALATION_RULES = [
  { trigger: "库存 < 4 周", from: "BP", to: "COE", hours: 4, tone: "rose" as const },
  { trigger: "断供风险", from: "BP", to: "COE", hours: 4, tone: "rose" as const },
  { trigger: "价格僵局", from: "BP", to: "COE", hours: 72, tone: "amber" as const },
  { trigger: "质量异常", from: "BP", to: "COE", hours: 24, tone: "amber" as const },
];

// ============================================================
// 8 大业务特点（对应原文档《汽车零部件 Tier1 企业采购业务特点》）
// ============================================================
export const FEATURES = [
  {
    code: "F1",
    title: "双重客户结构",
    subtitle: "既服务主机厂又服务 Tier 1",
    detail: "主机厂项目：24-36 个月、APQP/PPAP 严格；Tier 1 客户：6-12 个月、快速响应。BP 必须区分服务模式。",
    demo_mapping: "PA66-NPI-01、PA66-SRC-01：BP 对接 OEM BOM，同时服务大内饰 / 李尔等 Tier 1",
  },
  {
    code: "F2",
    title: "诸侯割据",
    subtitle: "7 个事业部各自为政",
    detail: "事业部负责人担心集采切断自主权。COE 需「统谈统签 + 事业部配额分配」，化解「吃亏心理」。",
    demo_mapping: "PA66-CON-01（BU 绕过 COE 联系供应商）、PA66-CRI-01/02（大内饰 BU 借危机施压）、PA66-REC-02（集采收益分享机制）",
  },
  {
    code: "F3",
    title: "主辅料分离陷阱",
    subtitle: "主料 + 辅料捆绑采购",
    detail: "人为拆分采购：主料低价中标，辅料高价补回，总成本不降反升。必须按「价值链完整性」合并品类。",
    demo_mapping: "PA66-NPI-01、PA66-SRC-01：COE 强制主辅料捆绑寻源；PA66-PRD-01：8D 异常中体现辅料质量风险",
  },
  {
    code: "F4",
    title: "项目 / 量产移交",
    subtitle: "SOP 后三阶段移交标准",
    detail: "项目 BP「舍不得放手」导致资源浪费。SOP+1/月：移交代工单；SOP+3/月：移交质量；SOP+6/月：彻底脱手。",
    demo_mapping: "PA66-HANDOVER（SOP+1 三阶段移交）、PA66-PRD-02（SOP+3 质量移交）",
  },
  {
    code: "F5",
    title: "高频小单 / 低频大单",
    subtitle: "订单分级处理",
    detail: "高频小单（<5 万）：全自动化 + RPA；低频大单（>50 万）：人工处理 + 重点监控。100 人团队可压缩至 30-40 人。",
    demo_mapping: "PA66-CRI-02（紧急采购=低频大单，需 VP 授权）、PA66-REC-02（SSC 高频小单自动化，效率提升 60%）",
  },
  {
    code: "F6",
    title: "质量失效恶性循环",
    subtitle: "低价中标 → 以次充好 → 质量事故",
    detail: "唯低价中标导致供应商偷工减料。COE 必须：质量权重 ≥ 30%、价格-质量关联预警、净降本考核（含质量成本）。",
    demo_mapping: "PA66-SRC-02（质量权重 ≥ 30%）、PA66-PRD-01（S1 来料 PPM 超标，8D + 质量对赌）、PA66-CRI-01（S1 断供暴露质量隐患）",
  },
  {
    code: "F7",
    title: "模具管理迷雾",
    subtitle: "产权 + 保养责任 + 切换成本",
    detail: "模具产权归属、保养责任、切换成本是采购特殊难点。华翔优先「华翔买断 + 供应商代管」模式。",
    demo_mapping: "PA66-SRC-03（合同明确模具产权条款）、PA66-CON-02（模具移交清单交付）、PA66-PRD-02（模具保养状态检查）",
  },
  {
    code: "F8",
    title: "主机厂年降传导",
    subtitle: "年降 3-5%，必须传导给供应商",
    detail: "主机厂每年下达年降指标，Tier 1 必须向下传导。BP 用 COE 提供的成本数据与主机厂谈判，争取合理目标。",
    demo_mapping: "PA66-SRC-02（主机厂年降 4% 目标拆解到品类）、PA66-SRC-03（定点协议含年降 3%）、PA66-PRD-02（年降传导达成）",
  },
];

// ============================================================
// 全局指标（保留用于首页）
// ============================================================
export const SUMMARY = {
  totalSpend: "约 15.4 亿元/年",
  supplierCount: 248,
  topMaterialRisk: "PA66-GF30（S1 单点风险）",
  annualSavings: "1.2 亿元",
  currentMaturity: 62,
  targetMaturity: 90,
};

// ============================================================
// 阶段元信息
// ============================================================
export const PHASES: { key: EventPhase; label: string; color: string }[] = [
  { key: "NPI", label: "新平台立项", color: "#94a3b8" },
  { key: "SOURCING", label: "战略寻源", color: "#8b5cf6" },
  { key: "CONTRACT", label: "合同谈判", color: "#2563eb" },
  { key: "PRODUCTION", label: "量产运行", color: "#059669" },
  { key: "CRISIS", label: "危机响应", color: "#dc2626" },
  { key: "RECOVERY", label: "恢复复盘", color: "#d97706" },
];

// ============================================================
// 品类汇总（用于 COE 品类画像）
// ============================================================
export type Category = {
  code: string;
  name: string;
  totalSuppliers: number;
  keySuppliers: number;
  singleSource: number;
  annualVolume: string;
  leadTime: string;
  technicalComplexity: "高" | "中" | "低";
  costShare: number;
  riskLevel: "高" | "中" | "低" | "中高";
  examples: string[];
};

export const CATEGORIES: Category[] = [
  { code: "PCBA", name: "电子控制单元 / PCBA", totalSuppliers: 38, keySuppliers: 12, singleSource: 4, annualVolume: "约 4.2 亿", leadTime: "12-16 周", technicalComplexity: "高", costShare: 28, riskLevel: "高", examples: ["BCM 车身控制器", "车载娱乐主机", "T-Box"] },
  { code: "SENSOR", name: "传感器与执行器", totalSuppliers: 22, keySuppliers: 8, singleSource: 2, annualVolume: "约 1.8 亿", leadTime: "8-12 周", technicalComplexity: "高", costShare: 15, riskLevel: "中高", examples: ["毫米波雷达", "车载摄像头", "线控转向"] },
  { code: "MECH", name: "机械结构件", totalSuppliers: 86, keySuppliers: 24, singleSource: 1, annualVolume: "约 5.1 亿", leadTime: "6-10 周", technicalComplexity: "中", costShare: 32, riskLevel: "中", examples: ["冲压件", "压铸件", "注塑件"] },
  { code: "ELEC", name: "线束与连接器", totalSuppliers: 18, keySuppliers: 7, singleSource: 3, annualVolume: "约 2.3 亿", leadTime: "6-8 周", technicalComplexity: "中", costShare: 12, riskLevel: "中", examples: ["整车低压线束", "高压线束", "接插件"] },
  { code: "RAW", name: "原料与辅料", totalSuppliers: 54, keySuppliers: 15, singleSource: 0, annualVolume: "约 1.4 亿", leadTime: "2-4 周", technicalComplexity: "低", costShare: 8, riskLevel: "低", examples: ["铜材/铝材", "塑胶粒", "包装耗材"] },
  { code: "MRO", name: "MRO 与设备", totalSuppliers: 30, keySuppliers: 6, singleSource: 0, annualVolume: "约 0.6 亿", leadTime: "2-6 周", technicalComplexity: "低", costShare: 5, riskLevel: "低", examples: ["工装夹具", "备品备件", "维保服务"] },
];

// ============================================================
// 泳道图数据（保留用于 /swimlane 路由）
// ============================================================
// 寻源 → COE（品类策略/寻源执行）
// 谈判 → COE + BP（策略+客户接口）
// 定点 → BP（主导）
// 量产 → BP（执行）+ SSC（交易）
