import { discrepancyMonths, formatProducts, shortMonth } from '@admin/reports/model';
import { SectionCard } from '@admin/shared/ui';

import { paleColor, softColor, useChartColors } from '../../../components/charts/chart-colors';
import { BarsLineChart } from '../../../components/stock-charts/bars-line-chart';

import type { StockDiscrepancies } from '@admin/reports/model';

/**
 * Disagreeing products over the twelve months up to the chosen one; the peak month is red and
 * blinks (spec admin/reports/003 R-33). Nothing with fewer than two months (owner 2026-12-17).
 */
export function DiscrepancyMonthChart({
  report,
  title,
}: {
  report: StockDiscrepancies;
  title: string;
}) {
  const colors = useChartColors();
  const view = discrepancyMonths(report);
  if (!view.showChart) return null;
  const peak = view.peak?.month ?? null;
  const counts = view.months.map((item) => item.count);
  const isPeak = (index: number) => view.months[index]?.month === peak;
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
        labels={view.months.map((item) => shortMonth(item.month))}
      />
    </SectionCard>
  );
}
