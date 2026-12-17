import { formatAxisNumber } from '@admin/reports/model';
import { BarChart } from '@mui/x-charts/BarChart';
import { ChartsReferenceLine } from '@mui/x-charts/ChartsReferenceLine';

import { useChartColors } from './chart-colors';

import type { ItemChartData } from '@admin/reports/model';

interface DeviationChartProps {
  data: ItemChartData;
  /** Pieces or dollars, as the row is measured. */
  format: (value: number) => string;
}

/**
 * Every stored month as a grey bar, the lowest red and the highest green of the whole months, the
 * running month pale (owner 2026-12-17), the chosen month darker grey, every month labeled, and the dashed «зазвичай» line.
 */
export function DeviationChart({ data, format }: DeviationChartProps) {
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
            // The first match wins: a chosen month that is also the lowest stays red.
            values: [data.running, data.lowest, data.highest, data.selected],
            colors: [
              `color-mix(in srgb, ${colors.main} 35%, transparent)`,
              colors.bad,
              colors.main,
              colors.reference,
            ],
            unknownColor: colors.muted,
          },
          data: data.labels,
          height: data.manyYears ? 48 : 32,
          scaleType: 'band',
          tickLabelInterval: () => true,
          tickLabelStyle: data.manyYears
            ? { angle: -45, textAnchor: 'end', fontSize: 11 }
            : undefined,
        },
      ]}
      yAxis={[{ valueFormatter: formatAxisNumber, width: 64 }]}
    >
      <ChartsReferenceLine
        label={`зазвичай ${format(data.usual)}`}
        lineStyle={{ stroke: colors.usual, strokeDasharray: '6 4', strokeWidth: 2 }}
        y={data.usual}
      />
    </BarChart>
  );
}
