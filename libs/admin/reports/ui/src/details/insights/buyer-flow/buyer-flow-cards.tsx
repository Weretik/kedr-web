import { formatBuyers, formatWholeDollars, periodFor } from '@admin/reports/model';

import { ChoiceCard, ChoiceCardGrid } from '../../../components/cards/choice-card';

import type { BuyerFlow, BuyerFlowGroup, SalesPeriod } from '@admin/reports/model';

interface BuyerFlowCardsProps {
  data: BuyerFlow;
  period: SalesPeriod;
  group: BuyerFlowGroup;
  onGroupChange: (group: BuyerFlowGroup) => void;
}

/** «Нові», «Повернулися», «Втрачені», «Постійні» (R-20); the chosen card fills the table. */
export function BuyerFlowCards({ data, group, onGroupChange, period }: BuyerFlowCardsProps) {
  const { summary } = data;
  const share = summary.regular.share;
  const card = (value: BuyerFlowGroup) => ({
    chip: formatBuyers(summary[value].count),
    onSelect: () => onGroupChange(value),
    selected: group === value,
  });

  return (
    <ChoiceCardGrid>
      <ChoiceCard
        {...card('new')}
        label="Нові"
        note={`вперше купили ${periodFor(period)}`}
        tone="good"
        value={formatWholeDollars(summary.new.turnover, true)}
      />
      <ChoiceCard
        {...card('returned')}
        label="Повернулися"
        note={`не брали ${data.lostAfter}+ міс.`}
        tone="good"
        value={formatWholeDollars(summary.returned.turnover, true)}
      />
      <ChoiceCard
        {...card('lost')}
        label="Втрачені"
        note="брали за рік до зупинки"
        tone="bad"
        value={formatWholeDollars(-summary.lost.turnover, true)}
      />
      <ChoiceCard
        {...card('regular')}
        label="Постійні"
        note={formatWholeDollars(summary.regular.turnover)}
        value={share === null ? '—' : `${share.toLocaleString('uk-UA')} % обороту`}
      />
    </ChoiceCardGrid>
  );
}
