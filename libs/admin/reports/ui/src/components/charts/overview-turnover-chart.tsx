import {
  formatAxisNumber,
  formatDollars,
  formatMonthTitle,
  lineAxisRange,
} from '@admin/reports/model';
import { Stack } from '@mui/material';
import { ChartsReferenceLine } from '@mui/x-charts/ChartsReferenceLine';
import { LineChart } from '@mui/x-charts/LineChart';

import { useChartColors } from './chart-colors';
import { ChartLegend } from './chart-legend';
import { LivePoint } from '../motion/live-point';
import { flowDash } from '../motion/report-motion';

import type { OverviewChartData } from '@admin/reports/model';

/**
 * «Оборот по місяцях, $» (concept B, owner 2026-12-16): this year in green, last year grey, the
 * running month as a flowing dotted tail scaled to a whole month with a pulsing point (owner
 * 2026-12-17), the dotted blue median («зазвичай») and the dashed yellow average; the y axis fits
 * the values so the swings show (owner 2026-12-17). The legend is drawn apart so each line looks as on the
 * chart and «зазвичай» carries its number (owner 2026-12-17: the labels were incomplete).
 */
export function OverviewTurnoverChart({ data }: { data: OverviewChartData }) {
  const colors = useChartColors();
  let running = -1;
  data.projection.forEach((value, index) => {
    if (value !== null) running = index;
  });
  const runningValue = running >= 0 ? data.projection[running] : null;
  const format = (value: number | null) => (value === null ? null : formatDollars(value));
  const monthTitle = (index: number) =>
    formatMonthTitle(`${data.year}-${String(index + 1).padStart(2, '0')}-01`);
  const projectionLabel =
    running >= 0 ? `${monthTitle(running).toLowerCase()} на повний місяць` : '';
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
      label: projectionLabel,
      showMark: false,
      // Only the running month: the joint with the month before repeats the solid line.
      valueFormatter: (value: number | null, { dataIndex }: { dataIndex: number }) =>
        dataIndex === running ? format(value) : null,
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

  const legend = [
    { color: colors.main, label: String(data.year) },
    ...(running >= 0 ? [{ color: colors.main, dashed: true, label: projectionLabel }] : []),
    ...(data.hasLastYear ? [{ color: colors.muted, label: String(data.year - 1) }] : []),
    { color: colors.median, dotted: true, label: `медіана ${formatDollars(data.usual)}` },
    { color: colors.usual, dashed: true, label: `середнє ${formatDollars(data.mean)}` },
  ];
  const range = lineAxisRange([
    ...data.current,
    ...data.projection,
    ...(data.hasLastYear ? data.lastYear : []),
    data.usual,
    data.mean,
  ]);

  return (
    <Stack spacing={1}>
      <ChartLegend items={legend} />
      <LineChart
        aria-label={`Оборот по місяцях ${data.year}; медіана ${formatDollars(data.usual)}; середнє ${formatDollars(data.mean)}`}
        height={280}
        hideLegend
        series={series}
        sx={{
          // x-charts 9 marks each line with data-series=<id>.
          '& path[data-series="projection"]': {
            animation: `${flowDash} 1.2s linear infinite`,
            strokeDasharray: '4 4',
          },
        }}
        xAxis={[
          {
            data: data.labels,
            height: 32,
            scaleType: 'point',
            // The tooltip names the month in full: «Березень 2026».
            valueFormatter: (label: string, context: { location: string }) =>
              context.location === 'tooltip'
                ? `${monthTitle(data.labels.indexOf(label))} ${data.year}`
                : label,
          },
        ]}
        yAxis={[{ ...(range ?? { min: 0 }), valueFormatter: formatAxisNumber, width: 64 }]}
      >
        <ChartsReferenceLine
          lineStyle={{ stroke: colors.usual, strokeDasharray: '6 4', strokeWidth: 2 }}
          y={data.mean}
        />
        <ChartsReferenceLine
          lineStyle={{ stroke: colors.median, strokeDasharray: '2 4', strokeWidth: 2.5 }}
          y={data.usual}
        />
        {runningValue !== null && runningValue !== undefined ? (
          <LivePoint color={colors.main} label={data.labels[running] ?? ''} value={runningValue} />
        ) : null}
      </LineChart>
    </Stack>
  );
}
