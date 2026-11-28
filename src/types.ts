/** Data contracts for the profile-completeness panel (S3-DASH-008). */

/** 整体完整度（含 95% 目标） */
export interface CompletenessSummary {
  /** 0-100 */
  overall: number;
  /** 订单原文目标线 95% */
  target: number;
}

/** 按会员经理的表格行：企业数、完整度（单元格内嵌条形、可排序） */
export interface ManagerRow {
  managerId: string;
  managerName: string;
  /** 负责企业数 */
  enterpriseCount: number;
  /** 平均完整度 0-100 */
  completeness: number;
}

/** 缺失最多的字段条形图项 */
export interface FieldGap {
  fieldKey: string;
  fieldLabel: string;
  /** 缺失该字段的企业数 */
  missingCount: number;
}

/** 指标卡 */
export interface StatItem {
  label: string;
  value: string;
  /** 可选趋势：正负号决定配色 */
  trend?: { direction: 'up' | 'down'; text: string };
}

/** 未达标企业（完整度 < 80%） */
export interface UnqualifiedEnterprise {
  enterpriseId: string;
  enterpriseName: string;
  /** 0-100 */
  completeness: number;
  managerName: string;
  /** 主要缺失字段标签，逗号连接 */
  missingFields: string;
}

/** CRM 编辑页路由（订单：可跳转 CRM 编辑页） */
export const crmEditRoute = (enterpriseId: string) => `/crm/enterprise/${enterpriseId}/edit`;

/** 抽屉阈值（订单原文：完整度低于 80% 的企业） */
export const UNQUALIFIED_THRESHOLD = 80;

export interface CompletenessPanelProps {
  summary: CompletenessSummary;
  managers: ManagerRow[];
  fieldGaps: FieldGap[];
  stats: StatItem[];
  unqualified: UnqualifiedEnterprise[];
}
