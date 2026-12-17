import { formatDollars, formatPieces, formatProducts } from '@admin/reports/model';

import { ChoiceCard } from '../../../components/cards/choice-card';
import { ChoiceCardGrid } from '../../../components/cards/choice-card-grid';

import type { SlowMinMonths, SlowMode, StockAmount, StockSlow } from '@admin/reports/model';

interface SlowCardsProps {
  report: StockSlow;
  mode: SlowMode;
  minMonths: SlowMinMonths;
  onSelect: (mode: SlowMode, minMonths: SlowMinMonths) => void;
}

interface CardDefinition {
  mode: SlowMode;
  minMonths: SlowMinMonths;
  label: string;
  amount: (report: StockSlow) => StockAmount;
  note: string;
}

const cards: CardDefinition[] = [
  {
    mode: 'noSales',
    minMonths: '3',
    label: 'Без продажів 3+ міс',
    amount: (r) => r.noSales3,
    note: 'на складі',
  },
  {
    mode: 'noSales',
    minMonths: '6',
    label: 'Без продажів 6+ міс',
    amount: (r) => r.noSales6,
    note: 'на складі',
  },
  {
    mode: 'noSales',
    minMonths: '12',
    label: 'Без продажів 12+ міс',
    amount: (r) => r.noSales12,
    note: '— кандидати на розпродаж',
  },
  {
    mode: 'overYear',
    minMonths: '3',
    label: 'Запас більше року',
    amount: (r) => r.overYear,
    note: '— продається, але повільно',
  },
];

/** The four cards of «Залежі»; the chosen one filters the table (spec admin/reports/003 R-29). */
export function SlowCards({ minMonths, mode, onSelect, report }: SlowCardsProps) {
  return (
    <ChoiceCardGrid label="Залежі">
      {cards.map((card) => {
        const amount = card.amount(report);
        const selected =
          card.mode === mode && (mode === 'overYear' || card.minMonths === minMonths);
        return (
          <ChoiceCard
            chip={formatProducts(amount.count)}
            key={card.label}
            label={card.label}
            note={`${formatPieces(amount.quantity)} ${card.note}`}
            onSelect={() => onSelect(card.mode, card.minMonths)}
            selected={selected}
            tone={card.mode === 'overYear' ? 'warn' : 'bad'}
            value={formatDollars(amount.dollars)}
          />
        );
      })}
    </ChoiceCardGrid>
  );
}
