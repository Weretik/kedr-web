import {
  discrepancyMonths,
  formatDollars,
  formatMonthTitle,
  formatPieces,
  formatProducts,
} from '@admin/reports/model';

import { ChoiceCard } from '../../../components/cards/choice-card';
import { ChoiceCardGrid } from '../../../components/cards/choice-card-grid';

import type { DiscrepancyDirection, StockDiscrepancies } from '@admin/reports/model';

interface DiscrepancyCardsProps {
  report: StockDiscrepancies;
  direction: DiscrepancyDirection;
  onSelect: (direction: DiscrepancyDirection) => void;
}

/**
 * «Розхід більший», «Продано більше» and the peak month (spec admin/reports/003 R-33); the peak
 * only when the window has two months or more to compare (owner 2026-12-17).
 */
export function DiscrepancyCards({ direction, onSelect, report }: DiscrepancyCardsProps) {
  const { peak } = discrepancyMonths(report);
  return (
    <ChoiceCardGrid columns={3} label="Розбіжності">
      <ChoiceCard
        chip={formatProducts(report.more.count)}
        label="Розхід більший за продаж"
        note={`${formatPieces(report.more.quantity)} пішло зі складу без продажу`}
        onSelect={() => onSelect('more')}
        selected={direction === 'more'}
        tone="bad"
        value={formatDollars(report.more.dollars)}
      />
      <ChoiceCard
        chip={formatProducts(report.less.count)}
        label="Продано більше, ніж розхід"
        note={`${formatPieces(report.less.quantity)} продано без розходу`}
        onSelect={() => onSelect('less')}
        selected={direction === 'less'}
        tone="info"
        value={formatDollars(report.less.dollars)}
      />
      {peak ? (
        <ChoiceCard
          attention
          chip={formatProducts(peak.count)}
          label="Найбільше розбіжностей"
          note={`${Math.round(peak.share)} % усіх розбіжностей періоду`}
          tone="bad"
          value={formatMonthTitle(peak.month)}
        />
      ) : null}
    </ChoiceCardGrid>
  );
}
