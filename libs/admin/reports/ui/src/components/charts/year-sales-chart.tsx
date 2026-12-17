import {
  formatAxisNumber,
  formatDollars,
  formatQuantity,
  meanAndMedian,
} from '@admin/reports/model';
import { BarChart } from '@mui/x-charts/BarChart';
import { ChartsReferenceLine } from '@mui/x-charts/ChartsReferenceLine';

import { useChartColors } from './chart-colors';
import { breathe } from '../motion/report-motion';

import type { DeviationMeasure, YearCompareData } from '@admin/reports/model';

interface YearSalesChartProps {
  data: YearCompareData;
  year: number;
  measure: DeviationMeasure;
}

/** Whole months only: the running month goes to its own pale series in the same bar slot. */
const split = (values: readonly number[], running: number, keepRunning: boolean) =>
  values.map((value, index) => ((index === running) === keepRunning ? value : null));

/**
 * «Продажі по місяцях» (concept approved 2026-12-16): this year's months in green next to the same
 * months last year in grey; the running month is pale and breathes, it is not whole yet. Dollars or pieces only.
 * The year's whole months get the dashed yellow average and the dotted blue median (owner
 * 2026-12-17); the axis stays at zero, a cut bar would lie.
 */
export function YearSalesChart({ data, measure, year }: YearSalesChartProps) {
  const colors = useChartColors();
  const format = (value: number | null) =>
    value === null
      ? ''
      : measure === 'turnover'
        ? formatDollars(value)
        : `${formatQuantity(value)} шт.`;
  const stats = meanAndMedian(data.current.filter((_, index) => index !== data.running));
  const series = [
    ...(data.hasLastYear
      ? [
          {
            color: colors.muted,
            data: data.lastYear,
            label: String(year - 1),
            valueFormatter: format,
          },
        ]
      : []),
    {
      color: colors.main,
      data: split(data.current, data.running, false),
      label: String(year),
      stack: 'current',
      valueFormatter: format,
    },
    ...(data.running >= 0
      ? [
          {
            color: `color-mix(in srgb, ${colors.main} 45%, transparent)`,
            data: split(data.current, data.running, true),
            id: 'running',
            label: 'ще не повний',
            stack: 'current',
            valueFormatter: format,
          },
        ]
      : []),
  ];

  return (
    <BarChart
      aria-label={measure === 'turnover' ? 'Оборот по місяцях, $' : 'Кількість по місяцях, шт.'}
      height={260}
      series={series}
      sx={{
        '& .MuiBarElement-series-running': { animation: `${breathe} 2.4s ease-in-out infinite` },
      }}
      xAxis={[{ data: data.labels, height: 32, scaleType: 'band' }]}
      yAxis={[{ min: 0, valueFormatter: formatAxisNumber, width: 64 }]}
    >
      {stats ? (
        <>
          <ChartsReferenceLine
            label={`середнє ${format(stats.mean)}`}
            labelAlign="end"
            labelStyle={{ fill: colors.usual, fontWeight: 700 }}
            lineStyle={{ stroke: colors.usual, strokeDasharray: '6 4', strokeWidth: 2 }}
            y={stats.mean}
          />
          <ChartsReferenceLine
            label={`медіана ${format(stats.median)}`}
            labelAlign="start"
            labelStyle={{ fill: colors.median, fontWeight: 700 }}
            lineStyle={{ stroke: colors.median, strokeDasharray: '2 4', strokeWidth: 2.5 }}
            y={stats.median}
          />
        </>
      ) : null}
    </BarChart>
  );
}
