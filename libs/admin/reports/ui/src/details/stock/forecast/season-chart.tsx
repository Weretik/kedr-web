import { formatAxisNumber, seasonChartData } from '@admin/reports/model';
import { SectionCard } from '@admin/shared/ui';
import { Typography } from '@mui/material';

import { paleColor, softColor, useChartColors } from '../../../components/charts/chart-colors';
import { ChartLegend } from '../../../components/charts/chart-legend';
import { BarsLineChart } from '../../../components/stock-charts/bars-line-chart';

import type { StockForecast } from '@admin/reports/model';

/**
 * «Сезонність: оборот по місяцях»: last year grey, this year green, the running month pale, the
 * yellow season line; the buy month is marked «закупка», the peak «пік +N %» (R-31).
 */
export function SeasonChart({ report, title }: { report: StockForecast; title: string }) {
  const colors = useChartColors();
  const data = seasonChartData(report.sales, report.season, report.month);
  const [first, second] = data.years.length === 2 ? data.years : [undefined, data.years[0]];
  const peak = data.season[data.peakIndex] ?? 100;
  return (
    <SectionCard title={title}>
      <Typography color="text.secondary" variant="body2">
        Жовта лінія — місяць проти середнього (100 %), по двох роках.
      </Typography>
      <ChartLegend
        items={[
          ...(first ? [{ color: colors.muted, label: String(first) }] : []),
          { color: softColor(colors.main), label: String(second ?? '') },
          { color: colors.usual, label: 'сезонність, % від середнього' },
        ]}
      />
      <BarsLineChart
        bars={[
          ...(first
            ? [{ id: 'last-year', label: String(first), color: colors.muted, data: data.lastYear }]
            : []),
          {
            id: 'this-year',
            label: String(second ?? ''),
            color: softColor(colors.main),
            data: data.thisYear,
            stack: 'this',
          },
          {
            id: 'running',
            label: 'ще не повний',
            color: paleColor(colors.main),
            data: data.running,
            stack: 'this',
          },
        ]}
        breathing={['running']}
        format={(value) => `${formatAxisNumber(value)} $`}
        label={title}
        labels={data.labels}
        numbers={formatAxisNumber}
        line={{
          color: colors.usual,
          data: data.season,
          format: (value) => `${value} %`,
          label: 'сезонність',
        }}
        marks={[
          { at: data.labels[data.buyIndex] ?? '', color: colors.main, text: 'закупка' },
          ...(data.peakIndex !== data.buyIndex
            ? [
                {
                  at: data.labels[data.peakIndex] ?? '',
                  color: colors.warn,
                  text: `пік +${peak - 100} %`,
                },
              ]
            : []),
        ]}
      />
    </SectionCard>
  );
}
