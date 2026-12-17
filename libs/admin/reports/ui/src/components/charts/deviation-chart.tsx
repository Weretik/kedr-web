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
 * running month pale (owner 2026-12-17), the chosen month darker grey, every month labeled, the
 * dotted blue median («зазвичай») and the dashed yellow average (owner 2026-12-17: both).
 */
export function DeviationChart({ data, format }: DeviationChartProps) {
  const colors = useChartColors();

  return (
    <BarChart
      aria-label={`Продажі по місяцях; медіана ${format(data.usual)}; середнє ${format(data.mean)}`}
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
        label={`середнє ${format(data.mean)}`}
        labelAlign="end"
        labelStyle={{ fill: colors.usual, fontWeight: 700 }}
        lineStyle={{ stroke: colors.usual, strokeDasharray: '6 4', strokeWidth: 2 }}
        y={data.mean}
      />
      <ChartsReferenceLine
        label={`медіана ${format(data.usual)}`}
        labelAlign="start"
        labelStyle={{ fill: colors.median, fontWeight: 700 }}
        lineStyle={{ stroke: colors.median, strokeDasharray: '2 4', strokeWidth: 2.5 }}
        y={data.usual}
      />
    </BarChart>
  );
}
