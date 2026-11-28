import { useMemo, useState } from 'react';
import { Table } from 'tdesign-react';
import type { ManagerRow } from '../types';

export interface ManagerTableProps {
  managers: ManagerRow[];
}

export type SortDirection = 'asc' | 'desc';
/** 默认按完整度降序（订单：按会员经理的表格…可排序） */
export function sortManagers(rows: ManagerRow[], key: keyof ManagerRow, dir: SortDirection): ManagerRow[] {
  const sorted = [...rows].sort((a, b) => {
    const va = a[key];
    const vb = b[key];
    if (typeof va === 'number' && typeof vb === 'number') return va - vb;
    return String(va).localeCompare(String(vb), 'zh-CN');
  });
  return dir === 'desc' ? sorted.reverse() : sorted;
}

/** 纯函数：完整度 -> 内嵌条形宽度百分比（0-100），供 cell 与测试共用 */
export const barWidth = (completeness: number) => Math.max(0, Math.min(100, completeness));

/** 按会员经理的表格：企业数、完整度（单元格内嵌条形），可排序。 */
export function ManagerTable({ managers }: ManagerTableProps) {
  const [sortBy, setSortBy] = useState<keyof ManagerRow>('completeness');
  const [direction, setDirection] = useState<SortDirection>('desc');

  const sorted = useMemo(() => sortManagers(managers, sortBy, direction), [managers, sortBy, direction]);

  type SortPayload = { sortBy?: string; descending?: boolean } | { sortBy?: string; descending?: boolean }[];
  const onSortChange = (data: { sorter?: SortPayload }) => {
    const s = Array.isArray(data.sorter) ? data.sorter[0] : data.sorter;
    if (s?.sortBy) {
      setSortBy(s.sortBy as keyof ManagerRow);
      setDirection(s.descending ? 'desc' : 'asc');
    }
  };

  const columns = [
    {
      colKey: 'managerName',
      title: '会员经理',
      sorter: (a: ManagerRow, b: ManagerRow) =>
        a.managerName.localeCompare(b.managerName, 'zh-CN'),
      cell: ({ row }: { row: ManagerRow }) => <span data-testid="manager-name">{row.managerName}</span>,
    },
    {
      colKey: 'enterpriseCount',
      title: '企业数',
      sorter: (a: ManagerRow, b: ManagerRow) => a.enterpriseCount - b.enterpriseCount,
      width: 110,
    },
    {
      colKey: 'completeness',
      title: '完整度',
      sorter: (a: ManagerRow, b: ManagerRow) => a.completeness - b.completeness,
      cell: ({ row }: { row: ManagerRow }) => (
        <div className="cp-bar-cell" data-testid="bar-cell">
          <div className="cp-bar-track">
            <div className="cp-bar-fill" style={{ width: `${barWidth(row.completeness)}%` }} />
          </div>
          <span className="cp-bar-value">{row.completeness}%</span>
        </div>
      ),
    },
  ];

  return (
    <div className="cp-manager-table" data-testid="manager-table">
      <Table
        rowKey="managerId"
        columns={columns}
        data={sorted}
        onChange={onSortChange}
        pagination={undefined}
      />
    </div>
  );
}
