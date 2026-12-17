import { heatCell, seasonMonthLabels } from '@admin/reports/model';
import { Box } from '@mui/material';

import { useChartColors } from '../../../components/charts/chart-colors';

import type { ChartColors } from '../../../components/charts/chart-colors';
import type { HeatLevel } from '@admin/reports/model';

/** Square colors from the chart colors: green a strong month, pale above usual, grey weak. */
export const heatFill = (level: HeatLevel, colors: ChartColors) =>
  level === 'strong' ? colors.main : level === 'above' ? colors.pale : colors.track;

/** Twelve small squares, January → December: the year of one product at a glance. */
export function SeasonStrip({ index }: { index: readonly number[] }) {
  const colors = useChartColors();

  return (
    <Box sx={{ display: 'flex', gap: '2px' }}>
      {index.map((value, month) => {
        const cell = heatCell(value);
        const label = seasonMonthLabels[month] ?? '';
        return (
          <Box
            aria-label={`${label}: ${cell.level === 'strong' ? 'сильний' : cell.level === 'above' ? 'вище звичайного' : 'слабкий'}`}
            key={label}
            role="img"
            sx={{ bgcolor: heatFill(cell.level, colors), borderRadius: 0.5, height: 12, width: 12 }}
          />
        );
      })}
    </Box>
  );
}
