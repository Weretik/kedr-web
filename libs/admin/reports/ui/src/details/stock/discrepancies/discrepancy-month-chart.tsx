import { formatProducts, shortMonth } from '@admin/reports/model';
import { SectionCard } from '@admin/shared/ui';

import { paleColor, softColor, useChartColors } from '../../../components/charts/chart-colors';
import { BarsLineChart } from '../../../components/stock-charts/bars-line-chart';

import type { StockDiscrepancies } from '@admin/reports/model';

/** Disagreeing products per month; the peak month is red and blinks (spec admin/reports/003 R-33). */
export function DiscrepancyMonthChart({
  report,
  title,
}: {
  report: StockDiscrepancies;
  title: string;
}) {
  const colors = useChartColors();
  const peak = report.peak?.month ?? null;
  const counts = report.byMonth.map((item) => item.count);
  const isPeak = (index: number) => report.byMonth[index]?.month === peak;
  return (
    <SectionCard title={title}>
      <BarsLineChart
        bars={[
          {
            id: 'usual',
            label: 'товарів з розбіжностями',
            color: paleColor(colors.bad),
            stack: 'count',
            data: counts.map((v, i) => (isPeak(i) ? null : v)),
          },
          {
            id: 'peak',
            label: 'товарів з розбіжностями',
            color: softColor(colors.bad),
            stack: 'count',
            data: counts.map((v, i) => (isPeak(i) ? v : null)),
          },
        ]}
        blinking={peak ? ['peak'] : []}
        format={(value) => formatProducts(value)}
        height={200}
        numbers={String}
        label={title}
        labels={report.byMonth.map((item) => shortMonth(item.month))}
      />
    </SectionCard>
  );
}
