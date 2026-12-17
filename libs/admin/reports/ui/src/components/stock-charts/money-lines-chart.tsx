import { formatDollars, formatDollarsAxis } from '@admin/reports/model';
import { LineChart } from '@mui/x-charts/LineChart';

import { useChartColors } from '../charts/chart-colors';

interface MoneyLinesChartProps {
  labels: string[];
  stock: number[];
  sales: number[];
}

/** «Склад і продажі»: money in stock red, monthly turnover green, both in dollars (R-28). */
export function MoneyLinesChart({ labels, sales, stock }: MoneyLinesChartProps) {
  const colors = useChartColors();
  const dollars = (value: number | null) => (value === null ? '' : formatDollars(value));
  return (
    <LineChart
      aria-label="Склад і продажі, долари"
      height={260}
      // The card shows its own ChartLegend; the built-in one would repeat it.
      hideLegend
      series={[
        {
          color: colors.bad,
          curve: 'linear',
          data: stock,
          id: 'stock',
          label: 'гроші в складі',
          valueFormatter: dollars,
        },
        {
          color: colors.main,
          curve: 'linear',
          data: sales,
          id: 'sales',
          label: 'оборот за місяць',
          valueFormatter: dollars,
        },
      ]}
      xAxis={[{ data: labels, height: 32, scaleType: 'point' }]}
      yAxis={[{ valueFormatter: formatDollarsAxis, width: 72 }]}
    />
  );
}
