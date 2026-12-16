import { formatAxisNumber, formatDollars } from '@admin/reports/model';
import { ChartsReferenceLine } from '@mui/x-charts/ChartsReferenceLine';
import { LineChart } from '@mui/x-charts/LineChart';

import { useChartColors } from './chart-colors';

import type { OverviewChartData } from '@admin/reports/model';

/**
 * «Оборот по місяцях, $» (concept B, owner 2026-12-16): this year in green, last year grey, the
 * running month as a dotted tail scaled to a whole month, and the dashed «зазвичай» line.
 */
export function OverviewTurnoverChart({ data }: { data: OverviewChartData }) {
  const colors = useChartColors();
  const format = (value: number | null) => (value === null ? '' : formatDollars(value));
  const series = [
    {
      color: colors.main,
      connectNulls: false,
      curve: 'linear' as const,
      data: data.current,
      label: String(data.year),
      showMark: false,
      valueFormatter: format,
    },
    {
      color: colors.main,
      curve: 'linear' as const,
      data: data.projection,
      id: 'projection',
      label: 'на повний місяць',
      showMark: false,
      valueFormatter: format,
    },
    ...(data.hasLastYear
      ? [
          {
            color: colors.muted,
            curve: 'linear' as const,
            data: data.lastYear,
            label: String(data.year - 1),
            showMark: false,
            valueFormatter: format,
          },
        ]
      : []),
  ];

  return (
    <LineChart
      aria-label={`Оборот по місяцях ${data.year}; зазвичай ${formatDollars(data.usual)}`}
      height={280}
      series={series}
      sx={{ '& .MuiLineElement-series-projection': { strokeDasharray: '4 4' } }}
      xAxis={[{ data: data.labels, height: 32, scaleType: 'point' }]}
      yAxis={[{ min: 0, valueFormatter: formatAxisNumber, width: 64 }]}
    >
      <ChartsReferenceLine
        label={`зазвичай ${formatDollars(data.usual)}`}
        lineStyle={{ stroke: colors.reference, strokeDasharray: '6 4' }}
        y={data.usual}
      />
    </LineChart>
  );
}
