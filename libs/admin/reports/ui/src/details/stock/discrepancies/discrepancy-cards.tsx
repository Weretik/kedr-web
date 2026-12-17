import {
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

/** «Розхід більший», «Продано більше» and the peak month (spec admin/reports/003 R-33). */
export function DiscrepancyCards({ direction, onSelect, report }: DiscrepancyCardsProps) {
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
      {report.peak ? (
        <ChoiceCard
          attention
          chip={formatProducts(report.peak.count)}
          label="Найбільше розбіжностей"
          note={`${Math.round(report.peak.share)} % усіх розбіжностей періоду`}
          tone="bad"
          value={formatMonthTitle(report.peak.month)}
        />
      ) : null}
    </ChoiceCardGrid>
  );
}
