import { formatAxisNumber, formatDollars } from '@admin/reports/model';
import { ChartsReferenceLine } from '@mui/x-charts/ChartsReferenceLine';
import { LineChart } from '@mui/x-charts/LineChart';

import { useChartColors } from './chart-colors';
import { LivePoint } from '../motion/live-point';
import { flowDash } from '../motion/report-motion';

import type { OverviewChartData } from '@admin/reports/model';

/**
 * «Оборот по місяцях, $» (concept B, owner 2026-12-16): this year in green, last year grey, the
 * running month as a flowing dotted tail scaled to a whole month with a pulsing point (owner
 * 2026-12-17), and the dashed «зазвичай» line.
 */
export function OverviewTurnoverChart({ data }: { data: OverviewChartData }) {
  const colors = useChartColors();
  let running = -1;
  data.projection.forEach((value, index) => {
    if (value !== null) running = index;
  });
  const runningValue = running >= 0 ? data.projection[running] : null;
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
      sx={{
        // x-charts 9 marks each line with data-series=<id>.
        '& path[data-series="projection"]': {
          animation: `${flowDash} 1.2s linear infinite`,
          strokeDasharray: '4 4',
        },
      }}
      xAxis={[{ data: data.labels, height: 32, scaleType: 'point' }]}
      yAxis={[{ min: 0, valueFormatter: formatAxisNumber, width: 64 }]}
    >
      <ChartsReferenceLine
        label={`зазвичай ${formatDollars(data.usual)}`}
        lineStyle={{ stroke: colors.reference, strokeDasharray: '6 4' }}
        y={data.usual}
      />
      {runningValue !== null && runningValue !== undefined ? (
        <LivePoint color={colors.main} label={data.labels[running] ?? ''} value={runningValue} />
      ) : null}
    </LineChart>
  );
}
