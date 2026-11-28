/** Deterministic fictional mock data (S2-WB stub per order dependency clause).
 *  企业名均为虚构；无真实 PII；无客户名称。 */
import type {
  CompletenessSummary, FieldGap, ManagerRow, StatItem, UnqualifiedEnterprise,
} from './types';
import { UNQUALIFIED_THRESHOLD } from './types';

export const MOCK_SUMMARY: CompletenessSummary = { overall: 71, target: 95 };

export const MOCK_MANAGERS: ManagerRow[] = [
  { managerId: 'm1', managerName: '李经理（虚构）', enterpriseCount: 18, completeness: 82 },
  { managerId: 'm2', managerName: '王经理（虚构）', enterpriseCount: 24, completeness: 68 },
  { managerId: 'm3', managerName: '赵经理（虚构）', enterpriseCount: 11, completeness: 90 },
  { managerId: 'm4', managerName: '陈经理（虚构）', enterpriseCount: 15, completeness: 57 },
  { managerId: 'm5', managerName: '孙经理（虚构）', enterpriseCount: 20, completeness: 74 },
];

export const MOCK_FIELD_GAPS: FieldGap[] = [
  { fieldKey: 'business_license', fieldLabel: '营业执照', missingCount: 46 },
  { fieldKey: 'track_code', fieldLabel: '赛道代码', missingCount: 38 },
  { fieldKey: 'contact_phone', fieldLabel: '联系电话', missingCount: 31 },
  { fieldKey: 'scale', fieldLabel: '企业规模', missingCount: 27 },
  { fieldKey: 'annual_revenue', fieldLabel: '年营收', missingCount: 19 },
];

export const MOCK_STATS: StatItem[] = [
  { label: '能力卡完成率', value: '64%', trend: { direction: 'up', text: '+6%' } },
  { label: '资料新鲜度（30 天内更新占比）', value: '52%', trend: { direction: 'down', text: '-3%' } },
];

export const MOCK_UNQUALIFIED: UnqualifiedEnterprise[] = [
  { enterpriseId: 'e-0001', enterpriseName: '晨曦科技（虚构）', completeness: 43, managerName: '陈经理（虚构）', missingFields: '营业执照, 联系电话, 年营收' },
  { enterpriseId: 'e-0002', enterpriseName: '云杉贸易（虚构）', completeness: 58, managerName: '王经理（虚构）', missingFields: '赛道代码, 企业规模' },
  { enterpriseId: 'e-0003', enterpriseName: '白石建材（虚构）', completeness: 66, managerName: '陈经理（虚构）', missingFields: '营业执照, 企业规模' },
  { enterpriseId: 'e-0004', enterpriseName: '南风食品（虚构）', completeness: 72, managerName: '王经理（虚构）', missingFields: '联系电话' },
  { enterpriseId: 'e-0005', enterpriseName: '青衡物流（虚构）', completeness: 79, managerName: '孙经理（虚构）', missingFields: '年营收' },
].filter((e) => e.completeness < UNQUALIFIED_THRESHOLD) as UnqualifiedEnterprise[];
