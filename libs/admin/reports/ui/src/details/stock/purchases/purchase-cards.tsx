import { formatDollars, formatPieces, formatProducts } from '@admin/reports/model';

import { ChoiceCard } from '../../../components/cards/choice-card';
import { ChoiceCardGrid } from '../../../components/cards/choice-card-grid';

import type { PurchaseKind, StockAmount } from '@admin/reports/model';

interface PurchaseCardsProps {
  totals: { over: StockAmount; under: StockAmount; toOrder: StockAmount };
  kind: PurchaseKind;
  onSelect: (kind: PurchaseKind) => void;
}

/** «Перекупили», «Не докупили», «Під замовлення»: the chosen card is the tab (spec admin/reports/003 R-30). */
export function PurchaseCards({ kind, onSelect, totals }: PurchaseCardsProps) {
  return (
    <ChoiceCardGrid columns={3} label="Закупки">
      <ChoiceCard
        chip={formatProducts(totals.over.count)}
        label="Перекупили"
        note="зайвий запас після приходу (понад 3 міс)"
        onSelect={() => onSelect('over')}
        selected={kind === 'over'}
        tone="warn"
        value={formatDollars(totals.over.dollars)}
      />
      <ChoiceCard
        attention={kind !== 'under' && totals.under.count > 0}
        chip={formatProducts(totals.under.count)}
        label="Не докупили"
        note={`недопродали ≈ ${formatDollars(totals.under.dollars)}: на складі був нуль`}
        onSelect={() => onSelect('under')}
        selected={kind === 'under'}
        tone="bad"
        value={`≈ ${formatPieces(totals.under.quantity)}`}
      />
      <ChoiceCard
        chip={formatProducts(totals.toOrder.count)}
        label="Під замовлення"
        note="прихід = розхід, на складі не лежать. Це не нестача"
        onSelect={() => onSelect('toOrder')}
        selected={kind === 'toOrder'}
        tone="info"
        value={formatDollars(totals.toOrder.dollars)}
      />
    </ChoiceCardGrid>
  );
}
