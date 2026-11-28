/** AC-1 相关组件渲染：目标线可见、差距标注、mock 数据形状 */
import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ProgressWithTarget } from '../src/components/ProgressWithTarget';
import { StatCards } from '../src/components/StatCards';
import {
  MOCK_SUMMARY, MOCK_STATS, MOCK_UNQUALIFIED, MOCK_FIELD_GAPS,
} from '../src/mock';
import { UNQUALIFIED_THRESHOLD } from '../src/types';

describe('progress with 95% target line', () => {
  it('renders the target marker at 95% and the gap note', () => {
    render(<ProgressWithTarget overall={MOCK_SUMMARY.overall} target={MOCK_SUMMARY.target} />);
    const marker = screen.getByTestId('target-marker');
    expect(marker.style.left).toBe('95%');
    expect(marker).toHaveTextContent('目标 95%');
    expect(screen.getByTestId('target-gap')).toHaveTextContent('距目标还差 24 个百分点');
  });
  it('at-target shows 已达到目标线', () => {
    render(<ProgressWithTarget overall={95} target={95} />);
    expect(screen.getByTestId('target-gap')).toHaveTextContent('已达到目标线');
  });
});

describe('stat cards', () => {
  it('renders 能力卡完成率 and 新鲜度 cards with trends', () => {
    render(<StatCards stats={MOCK_STATS} />);
    const cards = screen.getAllByTestId('stat-card');
    expect(cards.length).toBe(2);
    expect(screen.getByText('能力卡完成率')).toBeInTheDocument();
    expect(screen.getByText('64%')).toBeInTheDocument();
    expect(screen.getByText('52%')).toBeInTheDocument();
  });
});

describe('mock data invariants', () => {
  it('unqualified list strictly below threshold', () => {
    for (const e of MOCK_UNQUALIFIED) expect(e.completeness).toBeLessThan(UNQUALIFIED_THRESHOLD);
  });
  it('field gaps are exactly 5 and descending', () => {
    expect(MOCK_FIELD_GAPS.length).toBe(5);
    const counts = MOCK_FIELD_GAPS.map((g) => g.missingCount);
    expect(counts).toEqual([...counts].sort((a, b) => b - a));
  });
});
