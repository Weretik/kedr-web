import {
  formatAxisNumber,
  formatDollars,
  formatSalesMonth,
  salesTurnoverYears,
} from '@admin/reports/model';
import { Stack, Typography } from '@mui/material';

import { paleColor, softColor, useChartColors } from '../../../components/charts/chart-colors';
import { BarsLineChart } from '../../../components/stock-charts/bars-line-chart';

import type { SalesMonth } from '@admin/reports/model';

/**
 * «Оборот по місяцях, $»: last year grey next to this year green, the running month pale and
 * breathing, soft colors and white numbers as the «Рух товарів» chart (spec admin/reports/003 R-36).
 */
export function SalesTurnoverChart({ months }: { months: readonly SalesMonth[] }) {
  const colors = useChartColors();
  const data = salesTurnoverYears(months);
  if (!data) return null;
  const caption = [
    data.hasLastYear ? `${data.year - 1} сірим, ${data.year} зеленим.` : `${data.year} зеленим.`,
    data.runningMonth ? `${formatSalesMonth(data.runningMonth)} ще не повний.` : '',
  ]
    .filter(Boolean)
    .join(' ');
  return (
    <Stack spacing={1}>
      <Typography color="text.secondary" variant="body2">
        {caption}
      </Typography>
      <BarsLineChart
        bars={[
          ...(data.hasLastYear
            ? [
                {
                  id: 'lastYear',
                  label: String(data.year - 1),
                  color: softColor(colors.reference),
                  stack: 'last',
                  data: data.lastYear,
                },
              ]
            : []),
          {
            id: 'current',
            label: String(data.year),
            color: softColor(colors.main),
            stack: 'current',
            data: data.current,
          },
          ...(data.hasRunning
            ? [
                {
                  id: 'running',
                  label: `${data.year}, ще не повний`,
                  color: paleColor(colors.main),
                  stack: 'current',
                  data: data.running,
                },
              ]
            : []),
        ]}
        breathing={data.hasRunning ? ['running'] : []}
        format={formatDollars}
        label="Оборот по місяцях, $"
        labels={data.labels}
        numbers={formatAxisNumber}
      />
    </Stack>
  );
}
