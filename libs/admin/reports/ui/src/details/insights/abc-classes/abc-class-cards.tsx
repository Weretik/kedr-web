import {
  abcClasses,
  abcClassLabels,
  formatDollars,
  formatShare,
  formatSubjectCount,
} from '@admin/reports/model';

import { AbcClassBadge } from './abc-class-badge';
import { ChoiceCard } from '../../../components/cards/choice-card';
import { ChoiceCardGrid } from '../../../components/cards/choice-card-grid';

import type { AbcClass, AbcClassSummary, AbcSubject } from '@admin/reports/model';

interface AbcClassCardsProps {
  classes: readonly AbcClassSummary[];
  subject: AbcSubject;
  value: AbcClass;
  onChange: (value: AbcClass) => void;
}

const empty = (name: AbcClass): AbcClassSummary => ({
  class: name,
  count: 0,
  turnover: 0,
  share: 0,
});

/**
 * A «Головні», B «Середні», C «Майже без продажів»: the row count, «80 % обороту» large and the
 * dollars small; the chosen card filters the table.
 */
export function AbcClassCards({ classes, onChange, subject, value }: AbcClassCardsProps) {
  return (
    <ChoiceCardGrid columns={3} label="Класи">
      {abcClasses.map((name) => {
        const summary = classes.find((item) => item.class === name) ?? empty(name);
        return (
          <ChoiceCard
            chip={formatSubjectCount(summary.count, subject)}
            key={name}
            label={
              <>
                <AbcClassBadge value={name} />
                {abcClassLabels[name]}
              </>
            }
            note={formatDollars(summary.turnover)}
            onSelect={() => onChange(name)}
            selected={name === value}
            value={`${formatShare(Math.round(summary.share))} обороту`}
          />
        );
      })}
    </ChoiceCardGrid>
  );
}
