import {
  formatAmount,
  formatAxisNumber,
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

const currencyTitle = (currency: string) => (currency === 'UAH' ? 'грн' : currency);

/**
 * Turnover by month, one chart per currency, so hryvnias and dollars are never added (R-11); a
 * currency without turnover gets no chart. Axis labels are short, the tooltip shows the amount.
 */
export function MonthTurnoverChart({ months, totals }: MonthTurnoverChartProps) {
  const colors = useChartColors();
  const series = turnoverByCurrency(months, totals);
  if (series.length === 0) return null;
  const labels = months.map(formatShortMonth);

  return (
    <Stack direction={{ xs: 'column', lg: 'row' }} spacing={2}>
      {series.map(({ currency, values }) => (
        <Stack
          aria-label={`Оборот по місяцях, ${currencyTitle(currency)}`}
          key={currency}
          role="figure"
          sx={{ flex: 1, minWidth: 0 }}
        >
          <Typography variant="subtitle2">Оборот, {currencyTitle(currency)}</Typography>
          <BarChart
            height={240}
            hideLegend
            series={[
              {
                color: colors.main,
                data: values,
                label: `Оборот, ${currencyTitle(currency)}`,
                valueFormatter: (value) => (value === null ? '' : formatAmount(value, currency)),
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
