import { Box } from '@mui/material';
import { SparkLineChart } from '@mui/x-charts/SparkLineChart';

import { useChartColors } from './chart-colors';

interface SalesSparklineProps {
  /** The chosen measure in each month of the shown year, oldest first. */
  values: readonly number[];
  /** Which product the line is for, read out instead of the drawing. */
  label: string;
}

/** A small line of sales over the months, to see growth or decline at a glance (R-11). */
export function SalesSparkline({ label, values }: SalesSparklineProps) {
  const colors = useChartColors();
  if (values.length < 2) return null;

  return (
    <Box aria-label={label} role="img" sx={{ height: 32, width: 120 }}>
      <SparkLineChart
        color={colors.main}
        curve="linear"
        data={[...values]}
        height={32}
        showHighlight
        showTooltip
        width={120}
      />
    </Box>
  );
}
