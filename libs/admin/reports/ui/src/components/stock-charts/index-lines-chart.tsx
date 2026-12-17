import { LineChart } from '@mui/x-charts/LineChart';

import { useChartColors } from '../charts/chart-colors';

interface IndexLinesChartProps {
  labels: string[];
  stock: number[];
  sales: number[];
}

/** «Склад і продажі з початку року»: January = 100 %, the stock red, the sales green (R-28). */
export function IndexLinesChart({ labels, sales, stock }: IndexLinesChartProps) {
  const colors = useChartColors();
  const percent = (value: number | null) => (value === null ? '' : `${value} %`);
  return (
    <LineChart
      aria-label="Склад і продажі з початку року, січень = 100 %"
      height={260}
      series={[
        {
          color: colors.bad,
          curve: 'linear',
          data: stock,
          id: 'stock',
          label: 'гроші в складі',
          valueFormatter: percent,
        },
        {
          color: colors.main,
          curve: 'linear',
          data: sales,
          id: 'sales',
          label: 'оборот',
          valueFormatter: percent,
        },
      ]}
      xAxis={[{ data: labels, height: 32, scaleType: 'point' }]}
      yAxis={[{ valueFormatter: (value: number) => `${value} %`, width: 56 }]}
    />
  );
}
