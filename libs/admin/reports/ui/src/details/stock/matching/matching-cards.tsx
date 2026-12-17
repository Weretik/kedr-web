import { ChoiceCard } from '../../../components/cards/choice-card';
import { ChoiceCardGrid } from '../../../components/cards/choice-card-grid';

import type { StockCodeLinks } from '@admin/reports/model';

const names = new Intl.NumberFormat('uk-UA');

/** «Назви без пари», «Є схожа назва», «Вже зіставлено» (spec admin/reports/003 R-37). */
export function MatchingCards({ report }: { report: StockCodeLinks }) {
  return (
    <ChoiceCardGrid columns={3} label="Зіставлення">
      <ChoiceCard
        attention={report.unmatched > 0}
        label="Назви без пари"
        note="є в продажах, немає в русі товарів"
        tone="bad"
        value={names.format(report.unmatched)}
      />
      <ChoiceCard
        label="Є схожа назва"
        note="збіг 90 % і більше — перевірте різницю"
        tone="warn"
        value={names.format(report.similar)}
      />
      <ChoiceCard
        label="Вже зіставлено"
        note="нові місяці перевіряються самі"
        value={names.format(report.linked)}
      />
    </ChoiceCardGrid>
  );
}
