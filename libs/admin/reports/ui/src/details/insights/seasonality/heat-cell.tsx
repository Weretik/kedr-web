import { heatCell } from '@admin/reports/model';
import { Box } from '@mui/material';

import { useChartColors } from '../../../components/charts/chart-colors';

import type { ChartColors } from '../../../components/charts/chart-colors';
import type { HeatLevel } from '@admin/reports/model';

/** Cell colors from the chart colors, shared with the legend. */
export const heatFill = (level: HeatLevel, colors: ChartColors) =>
  level === 'strong' ? colors.main : level === 'above' ? colors.pale : colors.track;

/** A month of a product: strong green with «+N %», pale green above the mean, light grey weak. */
export function HeatCell({ index, month }: { index: number; month: string }) {
  const cell = heatCell(index);
  const colors = useChartColors();
  return (
    <Box
      aria-label={`${month}: ${cell.text || (cell.level === 'above' ? 'вище середнього' : 'слабкий')}`}
      role="img"
      sx={{
        alignItems: 'center',
        bgcolor: heatFill(cell.level, colors),
        borderRadius: 1,
        color: 'primary.contrastText',
        display: 'flex',
        fontSize: 11,
        fontWeight: 700,
        height: 28,
        justifyContent: 'center',
        minWidth: 40,
        whiteSpace: 'nowrap',
      }}
    >
      {cell.text.replace(' ', '')}
    </Box>
  );
}
