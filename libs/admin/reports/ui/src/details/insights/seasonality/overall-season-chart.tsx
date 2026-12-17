import { overallBars } from '@admin/reports/model';
import { BarChart } from '@mui/x-charts/BarChart';
import { ChartsReferenceLine } from '@mui/x-charts/ChartsReferenceLine';

import { useChartColors } from '../../../components/charts/chart-colors';

import type { OverallBar } from '@admin/reports/model';
import type { BarItem } from '@mui/x-charts/BarChart';

const levels: OverallBar['level'][] = ['strong', 'above', 'below'];

/**
 * «Загальний сезон» (concept 4-season): each month's turnover against the average month; green
 * from +10 %, pale green above the average, grey below, the dashed average line at 100.
 */
export function OverallSeasonChart({ overall }: { overall: readonly number[] }) {
  const colors = useChartColors();
  const bars = overallBars(overall);
  const color = {
    strong: colors.main,
    above: `color-mix(in srgb, ${colors.main} 40%, transparent)`,
    below: colors.muted,
  };

  return (
    <BarChart
      aria-label="Загальний сезон: оборот місяця проти середнього"
      height={260}
      hideLegend
      series={levels.map((level) => ({
        barLabel: (item: BarItem) => bars[item.dataIndex]?.text ?? '',
        barLabelPlacement: 'outside' as const,
        color: color[level],
        data: bars.map((bar) => (bar.level === level ? 100 + bar.percent : null)),
        id: level,
        stack: 'month',
        valueFormatter: (_value, { dataIndex }) => bars[dataIndex]?.text ?? '',
      }))}
      xAxis={[{ data: bars.map((bar) => bar.label), height: 32, scaleType: 'band' }]}
      yAxis={[{ min: 0, position: 'none' }]}
    >
      <ChartsReferenceLine
        label="середній місяць"
        labelAlign="start"
        lineStyle={{ stroke: colors.reference, strokeDasharray: '6 4' }}
        y={100}
      />
    </BarChart>
  );
}
