import type { StatItem } from '../types';

/** 能力卡完成率与新鲜度指标卡（订单：能力卡完成率与新鲜度指标卡）。 */
export function StatCards({ stats }: { stats: StatItem[] }) {
  return (
    <div className="cp-stat-grid" data-testid="stat-cards">
      {stats.map((s) => (
        <div className="cp-stat-card" data-testid="stat-card" key={s.label}>
          <div className="cp-stat-value">{s.value}</div>
          <div className="cp-stat-label">{s.label}</div>
          {s.trend ? (
            <div className={`cp-stat-trend cp-stat-trend--${s.trend.direction}`}>
              {s.trend.direction === 'up' ? '▲' : '▼'} {s.trend.text}
            </div>
          ) : null}
        </div>
      ))}
    </div>
  );
}
