import {
  formatCover,
  formatDays,
  formatDollars,
  formatGroups,
  longestGroup,
} from '@admin/reports/model';

import { ChoiceCard } from '../../../components/cards/choice-card';
import { ChoiceCardGrid } from '../../../components/cards/choice-card-grid';

import type { StockTurnover } from '@admin/reports/model';

/** «Весь склад», «Групи довше 3 місяців», «Найдовша група» (spec admin/reports/003 R-32). */
export function TurnoverCards({ report }: { report: StockTurnover }) {
  const longest = longestGroup(report.groups);
  return (
    <ChoiceCardGrid columns={3} label="Оборотність">
      <ChoiceCard
        label="Весь склад"
        note={`${formatDollars(report.store.stockDollars)} на складі при продажах ${formatDollars(report.store.salesPerMonth)} на місяць`}
        value={formatDays(report.store.days)}
      />
      {report.longGroups.count > 0 ? (
        <ChoiceCard
          chip={formatGroups(report.longGroups.count)}
          label="Групи довше 3 місяців"
          note="на складі в групах, де товару більше ніж на 3 міс продажів"
          tone="bad"
          value={formatDollars(report.longGroups.dollars)}
        />
      ) : null}
      {longest ? (
        <ChoiceCard
          chip={formatCover(longest.coverMonths)}
          label="Найдовша група"
          note={`${formatDollars(longest.stockDollars)} на складі, продаємо на ${formatDollars(longest.salesPerMonth)} за місяць`}
          value={longest.group.replace(/^KEDR /, '')}
        />
      ) : null}
    </ChoiceCardGrid>
  );
}
