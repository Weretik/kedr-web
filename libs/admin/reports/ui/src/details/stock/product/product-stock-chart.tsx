import { formatPieces, shortMonthYear } from '@admin/reports/model';

import { paleColor, softColor, useChartColors } from '../../../components/charts/chart-colors';
import { BarsLineChart } from '../../../components/stock-charts/bars-line-chart';

import type { StockProduct } from '@admin/reports/model';

/**
 * Sold per month over 24 months (the older year pale), the end stock as a line on its own scale
 * and the last incoming batch as a mark (spec admin/reports/003 R-34).
 */
export function ProductStockChart({ product, label }: { product: StockProduct; label: string }) {
  const colors = useChartColors();
  const labels = product.months.map((item) => shortMonthYear(item.month));
  const recent = product.months.length - 12;
  const sold = product.months.map((item) => item.sold);
  const batch = product.lastBatch;
  const batchLabel = batch ? shortMonthYear(batch.month) : null;
  return (
    <BarsLineChart
      bars={[
        {
          id: 'before',
          label: 'продано, рік тому',
          color: paleColor(colors.main),
          stack: 'sold',
          data: sold.map((v, i) => (i < recent ? v : null)),
        },
        {
          id: 'recent',
          label: 'продано',
          color: softColor(colors.main),
          stack: 'sold',
          data: sold.map((v, i) => (i < recent ? null : v)),
        },
      ]}
      format={formatPieces}
      height={240}
      label={label}
      labels={labels}
      numbers={String}
      line={{
        color: colors.line,
        data: product.months.map((item) => item.endStock),
        format: formatPieces,
        label: 'залишок на кінець місяця',
      }}
      marks={
        batch && batchLabel && labels.includes(batchLabel)
          ? [{ at: batchLabel, color: colors.line, text: `+${formatPieces(batch.quantity)}` }]
          : []
      }
    />
  );
}
