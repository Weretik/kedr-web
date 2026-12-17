import {
  formatAxisNumber,
  formatChange,
  formatDollars,
  lastChange,
  shortMonth,
} from '@admin/reports/model';
import { SectionCard } from '@admin/shared/ui';
import { Typography } from '@mui/material';

import { ToneChip } from '../../../components/cards/tone-chip';
import { paleColor, softColor, useChartColors } from '../../../components/charts/chart-colors';
import { BarsLineChart } from '../../../components/stock-charts/bars-line-chart';

import type { StockSlow } from '@admin/reports/model';

/**
 * «Залежі по місяцях»: slow money at the end of each month, the chosen month red, the yellow
 * «зазвичай» line; the chip says how the last month changed (spec admin/reports/003 R-29).
 */
export function SlowTrendChart({ report, title }: { report: StockSlow; title: string }) {
  const colors = useChartColors();
  const values = report.trend.map((item) => item.dollars);
  const last = values.length - 1;
  const change = lastChange(values);
  const chip =
    change.change !== null && change.change > 0
      ? `${shortMonth(report.month)} ${formatChange(change.change)}${change.highest ? ' · найбільше за рік' : ''}`
      : null;
  return (
    <SectionCard action={chip ? <ToneChip label={chip} tone="bad" /> : undefined} title={title}>
      <Typography color="text.secondary" variant="body2">
        Товари без продажів 3 місяці поспіль на кінець місяця, $.
      </Typography>
      <BarsLineChart
        bars={[
          {
            id: 'earlier',
            label: 'залежі',
            color: paleColor(colors.bad),
            stack: 'slow',
            data: values.map((v, i) => (i === last ? null : v)),
          },
          {
            id: 'chosen',
            label: 'залежі',
            color: softColor(colors.bad),
            stack: 'slow',
            data: values.map((v, i) => (i === last ? v : null)),
          },
        ]}
        format={formatDollars}
        height={220}
        numbers={formatAxisNumber}
        label={title}
        labels={report.trend.map((item) => `${shortMonth(item.month)} · ${item.count}`)}
        reference={
          report.usualDollars === null
            ? undefined
            : {
                color: colors.usual,
                text: `зазвичай ${formatDollars(report.usualDollars)}`,
                value: report.usualDollars,
              }
        }
      />
    </SectionCard>
  );
}
