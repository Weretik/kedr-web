import {
  formatPercent,
  formatSubjectCount,
  formatWholeDollars,
  periodShort,
} from '@admin/reports/model';

import { ChoiceCard, ChoiceCardGrid } from '../../../components/cards/choice-card';

import type { SalesPeriod, YearOverYear, YearOverYearGroup } from '@admin/reports/model';

interface YearOverYearCardsProps {
  data: YearOverYear;
  period: SalesPeriod;
  group: YearOverYearGroup;
  onGroupChange: (group: YearOverYearGroup) => void;
}

/** «Оборот», «Виросли», «Впали», «Нові цього року» (R-19); the chosen card filters the table. */
export function YearOverYearCards({ data, group, onGroupChange, period }: YearOverYearCardsProps) {
  const { summary, turnover } = data;
  const count = (value: number) => formatSubjectCount(value, data.subject);
  const percent = turnover.percent;

  return (
    <ChoiceCardGrid>
      <ChoiceCard
        chip={percent === null ? undefined : formatPercent(percent)}
        label={`Оборот ${periodShort(period)}`}
        note={
          turnover.base === null
            ? 'минулого року ще немає'
            : `торік ${formatWholeDollars(turnover.base)}`
        }
        onSelect={() => onGroupChange('all')}
        selected={group === 'all'}
        value={formatWholeDollars(turnover.current)}
      />
      <ChoiceCard
        chip={count(summary.growth.count)}
        label="Виросли"
        onSelect={() => onGroupChange('growth')}
        selected={group === 'growth'}
        tone="good"
        value={formatWholeDollars(summary.growth.difference, true)}
      />
      <ChoiceCard
        chip={count(summary.decline.count)}
        label="Впали"
        onSelect={() => onGroupChange('decline')}
        selected={group === 'decline'}
        tone="bad"
        value={formatWholeDollars(summary.decline.difference, true)}
      />
      <ChoiceCard
        chip={count(summary.new.count)}
        label="Нові цього року"
        onSelect={() => onGroupChange('new')}
        selected={group === 'new'}
        value={formatWholeDollars(summary.new.difference, true)}
      />
    </ChoiceCardGrid>
  );
}
