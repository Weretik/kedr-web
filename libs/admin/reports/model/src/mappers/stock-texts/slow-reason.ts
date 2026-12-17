import { formatCover } from '../stock-month/stock-format';
import { monthIn, shortMonthYear } from '../stock-month/stock-month-text';

import type { SlowMode, SlowRow } from '../../entities/stock-analysis/stock-slow';

/** The mark of a chip: a problem, a warning or a plain hint (spec admin/reports/003 R-27). */
export type StockTone = 'bad' | 'warn' | 'info' | 'good' | 'neutral';

export interface StockChipText {
  label: string;
  tone: StockTone;
}

const perMonth = new Intl.NumberFormat('uk-UA', { maximumFractionDigits: 1 });

/** «Причина»: where the stock came from (concept 02-slow). */
export function slowReason(row: SlowRow, mode: SlowMode): string {
  const batch = row.lastBatch;
  if (mode === 'overYear') {
    if (!batch) return 'Приходів не було — давній запас.';
    const sold = perMonth.format(batch.averageBefore ?? 0);
    return `Партія ${batch.quantity} шт у ${monthIn(batch.month)} при продажах ${sold}/міс — вистачить на ${formatCover(row.coverMonths)}.`;
  }
  const last = row.lastSale
    ? `Останній продаж — ${shortMonthYear(row.lastSale)}.`
    : 'Не продавався за 2 роки.';
  if (!batch) return `${last} Приходів не було — лишок старої партії.`;
  const sold =
    batch.averageBefore === null
      ? ', хоча продажів не було'
      : `, коли продавали ${perMonth.format(batch.averageBefore)}/міс`;
  return `${last} Прихід ${batch.quantity} шт у ${monthIn(batch.month)}${sold}.`;
}

/** «Що робити»: a sale after a year without sales, no more buying after half a year. */
export function slowActions(row: SlowRow, mode: SlowMode): StockChipText[] {
  if (mode === 'overYear') return [{ label: 'менші партії', tone: 'warn' }];
  if (row.monthsWithoutSales >= 12) return [{ label: 'розпродаж', tone: 'bad' }];
  if (row.monthsWithoutSales >= 6)
    return [
      { label: 'не закуповувати', tone: 'warn' },
      { label: 'запропонувати покупцям', tone: 'neutral' },
    ];
  return [{ label: 'запропонувати покупцям, які брали', tone: 'neutral' }];
}
