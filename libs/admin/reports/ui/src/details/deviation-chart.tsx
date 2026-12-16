import { formatAmount, formatQuantity, formatShortMonth } from '@admin/reports/model';
import { BarChart } from '@mui/x-charts/BarChart';
import { ChartsReferenceLine } from '@mui/x-charts/ChartsReferenceLine';

import type { DeviationChartData, DeviationMeasure } from '@admin/reports/model';

interface DeviationChartProps {
  data: DeviationChartData;
  measure: DeviationMeasure;
  /** The row's currency when turnover is compared. */
  currency: string | null;
}

/** Earlier months and this month as bars, with the «зазвичай» line; this month is the dark bar (R-11). */
export function DeviationChart({ currency, data, measure }: DeviationChartProps) {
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
            colors: ['#1565c0'],
            unknownColor: '#90a4ae',
          },
          data: labels,
          scaleType: 'band',
        },
      ]}
    >
      <ChartsReferenceLine
        label={`Зазвичай: ${format(data.usual)}`}
        lineStyle={{ strokeDasharray: '6 4' }}
        y={data.usual}
      />
    </BarChart>
  );
}
