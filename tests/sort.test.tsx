/** AC-2: 表格按完整度排序正确（单元测试） */
import { describe, expect, it } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import { CompletenessPanel } from '../src/CompletenessPanel';
import { sortManagers, barWidth } from '../src/components/ManagerTable';
import {
  MOCK_MANAGERS, MOCK_SUMMARY, MOCK_FIELD_GAPS, MOCK_STATS, MOCK_UNQUALIFIED,
} from '../src/mock';

describe('pure sort function (sortManagers)', () => {
  it('sorts by completeness ascending', () => {
    const out = sortManagers(MOCK_MANAGERS, 'completeness', 'asc');
    const values = out.map((r) => r.completeness);
    expect(values).toEqual([...values].sort((a, b) => a - b));
    expect(out[0].completeness).toBe(57);
  });
  it('sorts by completeness descending (default view)', () => {
    const out = sortManagers(MOCK_MANAGERS, 'completeness', 'desc');
    expect(out[0].completeness).toBe(90);
    expect(out[out.length - 1].completeness).toBe(57);
  });
  it('sorts by enterpriseCount', () => {
    const out = sortManagers(MOCK_MANAGERS, 'enterpriseCount', 'desc');
    expect(out[0].enterpriseCount).toBe(24);
  });
  it('barWidth clamps to [0,100]', () => {
    expect(barWidth(0)).toBe(0);
    expect(barWidth(57)).toBe(57);
    expect(barWidth(150)).toBe(100);
  });
});

describe('AC-2 rendered table order (default: completeness desc)', () => {
  it('renders rows sorted by completeness descending', () => {
    render(
      <CompletenessPanel
        summary={MOCK_SUMMARY} managers={MOCK_MANAGERS}
        fieldGaps={MOCK_FIELD_GAPS} stats={MOCK_STATS} unqualified={MOCK_UNQUALIFIED}
        chartDisabled
      />,
    );
    const table = screen.getByTestId('manager-table');
    const names = within(table).getAllByTestId('manager-name').map((n) => n.textContent);
    // 90(赵) -> 82(李) -> 74(孙) -> 68(王) -> 57(陈)
    expect(names).toEqual(['赵经理（虚构）', '李经理（虚构）', '孙经理（虚构）', '王经理（虚构）', '陈经理（虚构）']);
    // 单元格内嵌条形与数值一致
    const fills = within(table).getAllByTestId('bar-cell')
      .map((cell) => cell.querySelector('.cp-bar-fill') as HTMLElement);
    expect(fills[0].style.width).toBe('90%');
    expect(fills[4].style.width).toBe('57%');
  });
});
