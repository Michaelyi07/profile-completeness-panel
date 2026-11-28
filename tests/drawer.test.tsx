/** AC-3: 抽屉中企业名称链接指向 CRM 编辑页（单元测试）+ 抽屉行为 */
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { CompletenessPanel } from '../src/CompletenessPanel';
import { UnqualifiedDrawer } from '../src/components/UnqualifiedDrawer';
import { crmEditRoute, UNQUALIFIED_THRESHOLD } from '../src/types';
import {
  MOCK_MANAGERS, MOCK_SUMMARY, MOCK_FIELD_GAPS, MOCK_STATS, MOCK_UNQUALIFIED,
} from '../src/mock';

describe('crm edit route', () => {
  it('builds internal CRM edit URLs', () => {
    expect(crmEditRoute('e-0001')).toBe('/crm/enterprise/e-0001/edit');
  });
});

describe('AC-3 drawer links', () => {
  it('every enterprise name links to its CRM edit page', () => {
    render(<UnqualifiedDrawer visible enterprises={MOCK_UNQUALIFIED} onClose={vi.fn()} />);
    for (const e of MOCK_UNQUALIFIED) {
      const link = screen.getByTestId(`crm-link-${e.enterpriseId}`);
      expect(link).toHaveAttribute('href', `/crm/enterprise/${e.enterpriseId}/edit`);
      expect(link).toHaveTextContent(e.enterpriseName);
    }
  });

  it('only lists enterprises below the 80% threshold', () => {
    render(<UnqualifiedDrawer visible enterprises={MOCK_UNQUALIFIED} onClose={vi.fn()} />);
    const items = screen.getAllByTestId('unqualified-item');
    expect(items.length).toBe(MOCK_UNQUALIFIED.length);
    for (const e of MOCK_UNQUALIFIED) expect(e.completeness).toBeLessThan(UNQUALIFIED_THRESHOLD);
  });
});

describe('drawer opens from the panel button', () => {
  it('「查看未达标企业」opens the drawer with content', () => {
    render(
      <CompletenessPanel
        summary={MOCK_SUMMARY} managers={MOCK_MANAGERS}
        fieldGaps={MOCK_FIELD_GAPS} stats={MOCK_STATS} unqualified={MOCK_UNQUALIFIED}
        chartDisabled
      />,
    );
    fireEvent.click(screen.getByTestId('open-drawer-btn'));
    expect(screen.getByTestId('drawer-title')).toHaveTextContent('未达标企业');
    expect(screen.getAllByTestId('unqualified-item').length).toBeGreaterThan(0);
  });
});
