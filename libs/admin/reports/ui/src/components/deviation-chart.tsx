import {
  formatAmount,
  formatAxisNumber,
  formatQuantity,
  formatShortMonth,
} from '@admin/reports/model';
import { BarChart } from '@mui/x-charts/BarChart';
import { ChartsReferenceLine } from '@mui/x-charts/ChartsReferenceLine';

import { useChartColors } from './chart-colors';

import type { DeviationChartData, DeviationMeasure } from '@admin/reports/model';

interface DeviationChartProps {
  data: DeviationChartData;
  measure: DeviationMeasure;
  /** The row's currency when turnover is compared. */
  currency: string | null;
}

/** Earlier months and this month as bars, with the «зазвичай» line; this month is the green bar, earlier ones grey (R-11). */
export function DeviationChart({ currency, data, measure }: DeviationChartProps) {
  const colors = useChartColors();
  const format = (value: number) =>
    measure === 'turnover' && currency ? formatAmount(value, currency) : formatQuantity(value);
  const labels = data.months.map(formatShortMonth);
  const current = labels[labels.length - 1] ?? '';

  return (
    <BarChart
      aria-label={`Продажі по місяцях; зазвичай ${format(data.usual)}`}
      height={260}
      hideLegend
      series={[
        {
          data: data.values,
          label: measure === 'turnover' ? 'Оборот' : 'Штук',
          valueFormatter: (value) => (value === null ? '' : format(value)),
        },
      ]}
      xAxis={[
        {
          colorMap: {
            type: 'ordinal',
            values: [current],
            colors: [colors.main],
            unknownColor: colors.muted,
          },
          data: labels,
          height: 32,
          scaleType: 'band',
        },
      ]}
      yAxis={[{ valueFormatter: formatAxisNumber, width: 64 }]}
    >
      <ChartsReferenceLine
        label={`Зазвичай: ${format(data.usual)}`}
        lineStyle={{ stroke: colors.reference, strokeDasharray: '6 4' }}
        y={data.usual}
      />
    </BarChart>
  );
}
