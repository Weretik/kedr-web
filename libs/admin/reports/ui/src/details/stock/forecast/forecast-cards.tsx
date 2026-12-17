import {
  formatChange,
  formatDollars,
  formatMonthTitle,
  formatPieces,
  formatProducts,
  monthOfAfter,
  stockForMonth,
} from '@admin/reports/model';

import { ChoiceCard } from '../../../components/cards/choice-card';
import { ChoiceCardGrid } from '../../../components/cards/choice-card-grid';

import type { StockForecast } from '@admin/reports/model';

/** «Взяти до …», the season of the buy month, «Не рахуємо» (spec admin/reports/003 R-31). */
export function ForecastCards({ report }: { report: StockForecast }) {
  const next = monthOfAfter(report.month);
  const nextNotes = report.nextIndexes
    .map((index, offset) => {
      const month = offset === 0 ? next : monthOfAfter(next);
      return `${formatMonthTitle(month).toLowerCase()} ${formatChange(index - 1)}`;
    })
    .join(', ');
  const skipped = report.skipped.toOrder + report.skipped.slow;
  return (
    <ChoiceCardGrid columns={3} label="Що закупити">
      <ChoiceCard
        chip={formatProducts(report.buy.count)}
        label={`Взяти ${stockForMonth(report.month)}`}
        note={`≈ ${formatDollars(report.buy.dollars)} за ціною продажу`}
        selected
        tone="good"
        value={formatPieces(report.buy.quantity)}
      />
      <ChoiceCard
        chip="сезонність"
        label={`${formatMonthTitle(report.month)} проти звичайного`}
        note={nextNotes}
        value={formatChange(report.seasonIndex - 1)}
      />
      <ChoiceCard
        chip={`${report.skipped.toOrder} + ${report.skipped.slow}`}
        label="Не рахуємо"
        note={`${report.skipped.toOrder} під замовлення і ${report.skipped.slow} залежів — їх закупка не потрібна`}
        value={formatProducts(skipped)}
      />
    </ChoiceCardGrid>
  );
}
