import {
  formatAxisNumber,
  formatDollars,
  formatShortMonth,
  turnoverByCurrency,
} from '@admin/reports/model';
import { Stack, Typography } from '@mui/material';
import { BarChart } from '@mui/x-charts/BarChart';

import { useChartColors } from './chart-colors';

import type { MonthSales } from '@admin/reports/model';

interface MonthTurnoverChartProps {
  /** Every stored month, oldest first. */
  months: readonly string[];
  /** Every product the filters keep, summed by month. */
  totals: readonly MonthSales[];
}

/**
 * Dollar turnover by month (owner 2026-12-16: no hryvnia chart in «Звіти»); no chart without dollar
 * sales. Axis labels are short, the tooltip shows the amount.
 */
export function MonthTurnoverChart({ months, totals }: MonthTurnoverChartProps) {
  const colors = useChartColors();
  const series = turnoverByCurrency(months, totals).filter((item) => item.currency === 'USD');
  if (series.length === 0) return null;
  const labels = months.map(formatShortMonth);

  return (
    <Stack spacing={2}>
      {series.map(({ currency, values }) => (
        <Stack
          aria-label={'Оборот по місяцях, $'}
          key={currency}
          role="figure"
          sx={{ flex: 1, minWidth: 0 }}
        >
          <Typography variant="subtitle2">Оборот, $</Typography>
          <BarChart
            height={240}
            hideLegend
            series={[
              {
                color: colors.main,
                data: values,
                label: 'Оборот, $',
                valueFormatter: (value) => (value === null ? '' : formatDollars(value)),
              },
            ]}
            xAxis={[{ data: labels, height: 32, scaleType: 'band' }]}
            yAxis={[{ valueFormatter: formatAxisNumber, width: 64 }]}
          />
        </Stack>
      ))}
    </Stack>
  );
}
