import { formatAxisNumber, formatQuantity, shortMonth } from '@admin/reports/model';

import { paleColor, softColor, useChartColors } from '../../../components/charts/chart-colors';
import { BarsLineChart } from '../../../components/stock-charts/bars-line-chart';

import type { StockMonth } from '@admin/reports/model';

/**
 * Incoming and outgoing pieces per month, the sum of every product; the running month is pale and
 * breathes (spec admin/reports/003 R-36). The end stock is in the month table.
 */
export function StockMovesChart({
  label,
  months,
}: {
  label: string;
  months: readonly StockMonth[];
}) {
  const colors = useChartColors();
  const whole = (pick: (m: StockMonth) => number) =>
    months.map((m) => (m.isPartial ? null : pick(m)));
  const running = (pick: (m: StockMonth) => number) =>
    months.map((m) => (m.isPartial ? pick(m) : null));
  const anyRunning = months.some((m) => m.isPartial);
  return (
    <BarsLineChart
      bars={[
        {
          id: 'incoming',
          label: 'прихід',
          color: colors.pale,
          stack: 'in',
          data: whole((m) => m.incoming),
        },
        {
          id: 'incomingRunning',
          label: 'прихід',
          color: paleColor(colors.pale),
          stack: 'in',
          data: running((m) => m.incoming),
        },
        {
          id: 'outgoing',
          label: 'розхід',
          color: softColor(colors.main),
          stack: 'out',
          data: whole((m) => m.outgoing),
        },
        {
          id: 'outgoingRunning',
          label: 'розхід',
          color: paleColor(colors.main),
          stack: 'out',
          data: running((m) => m.outgoing),
        },
      ]}
      breathing={anyRunning ? ['incomingRunning', 'outgoingRunning'] : []}
      format={formatQuantity}
      label={label}
      numbers={formatAxisNumber}
      labels={months.map((m) => shortMonth(m.month))}
    />
  );
}
