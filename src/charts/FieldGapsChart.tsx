/** ECharts thin wrapper (知识卡 §1: TDesign 无官方图表库；echarts 6 本地打包无外发). */
import { useEffect, useRef } from 'react';
import * as echarts from 'echarts';
import type { FieldGap } from '../types';

export interface FieldGapsChartProps {
  gaps: FieldGap[];
  /** jsdom 测试时禁用真实 canvas */
  disabled?: boolean;
}

/** 缺失最多的 5 个字段——横向条形图（bar，yAxis 类目倒序使最大值在顶）。 */
export function FieldGapsChart({ gaps, disabled }: FieldGapsChartProps) {
  const elRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<echarts.ECharts | null>(null);

  useEffect(() => {
    if (disabled || !elRef.current) return;
    const chart = echarts.init(elRef.current);
    chartRef.current = chart;
    const ro = new ResizeObserver(() => chart.resize());
    ro.observe(elRef.current);
    return () => {
      ro.disconnect();
      chart.dispose();
      chartRef.current = null;
    };
  }, [disabled]);

  useEffect(() => {
    if (disabled || !chartRef.current) return;
    const ordered = [...gaps].sort((a, b) => a.missingCount - b.missingCount);
    chartRef.current.setOption({
      grid: { left: 96, right: 32, top: 8, bottom: 24 },
      xAxis: { type: 'value', minInterval: 1 },
      yAxis: {
        type: 'category',
        data: ordered.map((g) => g.fieldLabel),
        axisLabel: { color: '#26303e' },
      },
      series: [{
        type: 'bar',
        data: ordered.map((g) => g.missingCount),
        barMaxWidth: 18,
        itemStyle: { color: '#3d5cd6', borderRadius: [0, 6, 6, 0] },
        label: { show: true, position: 'right', color: '#55617a' },
      }],
    });
  }, [gaps, disabled]);

  if (disabled) {
    return <div data-testid="field-gaps-chart-placeholder" className="cp-chart" />;
  }
  return <div ref={elRef} className="cp-chart" data-testid="field-gaps-chart" />;
}
