import { Drawer } from 'tdesign-react';
import type { UnqualifiedEnterprise } from '../types';
import { crmEditRoute, UNQUALIFIED_THRESHOLD } from '../types';

export interface UnqualifiedDrawerProps {
  visible: boolean;
  enterprises: UnqualifiedEnterprise[];
  onClose: () => void;
}

/**
 * 「查看未达标企业」抽屉（订单原文：列出完整度低于 80% 的企业，
 * 可跳转 CRM 编辑页）。链接 href 为站内相对路由（CRM 编辑页）。
 */
export function UnqualifiedDrawer({ visible, enterprises, onClose }: UnqualifiedDrawerProps) {
  const rows = enterprises.filter((e) => e.completeness < UNQUALIFIED_THRESHOLD);
  return (
    <Drawer
      visible={visible}
      onClose={onClose}
      size="480px"
      header={<span data-testid="drawer-title">未达标企业（完整度 &lt; {UNQUALIFIED_THRESHOLD}%）</span>}
      footer={false}
      destroyOnClose
    >
      <ul className="cp-unqualified-list" data-testid="unqualified-list">
        {rows.map((e) => (
          <li className="cp-unqualified-item" data-testid="unqualified-item" key={e.enterpriseId}>
            <div className="cp-uq-head">
              <a
                className="cp-uq-link"
                data-testid={`crm-link-${e.enterpriseId}`}
                href={crmEditRoute(e.enterpriseId)}
                onClick={(ev) => ev.preventDefault()} /* demo 内不真跳转 */
              >
                {e.enterpriseName}
              </a>
              <span className="cp-uq-score">{e.completeness}%</span>
            </div>
            <div className="cp-uq-meta">
              负责人：{e.managerName} · 缺失：{e.missingFields || '（无）'}
            </div>
          </li>
        ))}
        {rows.length === 0 ? <li>没有未达标企业 🎉</li> : null}
      </ul>
    </Drawer>
  );
}
