import {
  formatDollars,
  formatPercent,
  formatSignedDollars,
  formatSubjectCount,
  periodShort,
} from '@admin/reports/model';

import { ChoiceCard } from '../../../components/cards/choice-card';
import { ChoiceCardGrid } from '../../../components/cards/choice-card-grid';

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
  const base = { ...period, year: period.year - 1 };

  return (
    <ChoiceCardGrid>
      <ChoiceCard
        chip={percent === null ? undefined : formatPercent(percent)}
        label={`Оборот ${periodShort(period)}`}
        note={
          turnover.base === null
            ? 'минулого року ще немає'
            : `${periodShort(base)}: ${formatDollars(turnover.base)}`
        }
        onSelect={() => onGroupChange('all')}
        selected={group === 'all'}
        value={formatDollars(turnover.current)}
      />
      <ChoiceCard
        chip={count(summary.growth.count)}
        label="Виросли"
        onSelect={() => onGroupChange('growth')}
        selected={group === 'growth'}
        tone="good"
        value={formatSignedDollars(summary.growth.difference)}
      />
      <ChoiceCard
        chip={count(summary.decline.count)}
        label="Впали"
        onSelect={() => onGroupChange('decline')}
        selected={group === 'decline'}
        tone="bad"
        value={formatSignedDollars(summary.decline.difference)}
      />
      <ChoiceCard
        chip={count(summary.new.count)}
        label="Нові цього року"
        onSelect={() => onGroupChange('new')}
        selected={group === 'new'}
        value={formatSignedDollars(summary.new.difference)}
      />
    </ChoiceCardGrid>
  );
}
