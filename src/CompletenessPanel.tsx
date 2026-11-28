import { useState } from 'react';
import { Button } from 'tdesign-react';
import type { CompletenessPanelProps } from './types';
import { ProgressWithTarget } from './components/ProgressWithTarget';
import { ManagerTable } from './components/ManagerTable';
import { FieldGapsChart } from './charts/FieldGapsChart';
import { StatCards } from './components/StatCards';
import { UnqualifiedDrawer } from './components/UnqualifiedDrawer';

/**
 * 资料完整度面板（S3-DASH-008）：
 * 整体进度条+目标线 / 按经理表格（内嵌条形可排序）/ 缺失字段条形图 /
 * 指标卡 / 「查看未达标企业」抽屉。数据由 props 传入（接口先 mock）。
 */
export function CompletenessPanel(props: CompletenessPanelProps & { chartDisabled?: boolean }) {
  const { summary, managers, fieldGaps, stats, unqualified, chartDisabled } = props;
  const [drawerVisible, setDrawerVisible] = useState(false);

  return (
    <div className="cp-root" data-testid="completeness-panel">
      <div className="cp-section" data-testid="section-progress">
        <ProgressWithTarget overall={summary.overall} target={summary.target} />
      </div>

      <div className="cp-section">
        <StatCards stats={stats} />
      </div>

      <div className="cp-section" data-testid="section-field-gaps">
        <div className="cp-section-title">缺失最多的 5 个字段</div>
        <FieldGapsChart gaps={fieldGaps} disabled={chartDisabled} />
      </div>

      <div className="cp-section" data-testid="section-managers">
        <div className="cp-section-title">按会员经理</div>
        <ManagerTable managers={managers} />
      </div>

      <div className="cp-section">
        <Button theme="primary" data-testid="open-drawer-btn"
          onClick={() => setDrawerVisible(true)}>
          查看未达标企业
        </Button>
      </div>

      <UnqualifiedDrawer
        visible={drawerVisible}
        enterprises={unqualified}
        onClose={() => setDrawerVisible(false)}
      />
    </div>
  );
}
