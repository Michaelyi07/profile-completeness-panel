import { Progress } from 'tdesign-react';

export interface ProgressWithTargetProps {
  /** 0-100 */
  overall: number;
  /** 订单原文目标线（95） */
  target: number;
}

/**
 * 整体完整度进度条 + 95% 目标线（订单原文：标出 95% 目标线与差距）。
 * TDesign Progress 无目标线 prop（知识卡 §3）：外层 relative 容器 +
 * 绝对定位 marker，left 按目标百分比定位；差距在 label 位标注。
 */
export function ProgressWithTarget({ overall, target }: ProgressWithTargetProps) {
  const gap = Math.max(0, target - overall);
  return (
    <div className="cp-progress-wrap" data-testid="progress-with-target">
      <div className="cp-progress-relative">
        <Progress
          percentage={overall}
          theme="plump"
          strokeWidth={12}
          label={<span className="cp-progress-label">当前 {overall}%</span>}
        />
        <div
          className="cp-target-marker"
          data-testid="target-marker"
          style={{ left: `${target}%` }}
        >
          <span className="cp-target-line" />
          <span className="cp-target-text">目标 {target}%</span>
        </div>
      </div>
      <div className="cp-gap-note" data-testid="target-gap">
        {gap > 0 ? `距目标还差 ${gap} 个百分点` : '已达到目标线'}
      </div>
    </div>
  );
}
