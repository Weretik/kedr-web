import { formatAxisNumber } from '@admin/reports/model';
import { BarChart } from '@mui/x-charts/BarChart';
import { ChartsReferenceLine } from '@mui/x-charts/ChartsReferenceLine';

import { useChartColors } from './chart-colors';

import type { ItemChartData } from '@admin/reports/model';

interface DeviationChartProps {
  data: ItemChartData;
  /** Pieces or dollars, as the row is measured. */
  format: (value: number) => string;
  /** The chosen month fell: its bar is red, otherwise green (concept C). */
  fell: boolean;
}

/** Every stored month as a grey bar, the chosen one colored, with the dashed «зазвичай» line. */
export function DeviationChart({ data, fell, format }: DeviationChartProps) {
  const colors = useChartColors();

  return (
    <BarChart
      aria-label={`Продажі по місяцях; зазвичай ${format(data.usual)}`}
      height={240}
      hideLegend
      series={[
        {
          data: data.values,
          valueFormatter: (value) => (value === null ? '' : format(value)),
        },
      ]}
      xAxis={[
        {
          colorMap: {
            type: 'ordinal',
            values: [data.selected],
            colors: [fell ? colors.bad : colors.main],
            unknownColor: colors.muted,
          },
          data: data.labels,
          height: 32,
          scaleType: 'band',
        },
      ]}
      yAxis={[{ valueFormatter: formatAxisNumber, width: 64 }]}
    >
      <ChartsReferenceLine
        label={`зазвичай ${format(data.usual)}`}
        lineStyle={{ stroke: colors.reference, strokeDasharray: '6 4' }}
        y={data.usual}
      />
    </BarChart>
  );
}
