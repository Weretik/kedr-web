import { abcClasses } from '@admin/reports/model';
import { Box } from '@mui/material';

import { AbcClassCard } from './abc-class-card';

import type { AbcClass, AbcClassSummary, AbcSubject } from '@admin/reports/model';

interface AbcClassCardsProps {
  classes: readonly AbcClassSummary[];
  subject: AbcSubject;
  value: AbcClass;
  onChange: (value: AbcClass) => void;
}

/** A «Головні», B «Середні», C «Майже без продажів»: the chosen card filters the table. */
export function AbcClassCards({ classes, onChange, subject, value }: AbcClassCardsProps) {
  return (
    <Box
      aria-label="Класи"
      role="tablist"
      sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' } }}
    >
      {abcClasses.map((name, order) => (
        <AbcClassCard
          key={name}
          onSelect={() => onChange(name)}
          order={order}
          selected={name === value}
          subject={subject}
          summary={
            classes.find((item) => item.class === name) ?? {
              class: name,
              count: 0,
              turnover: 0,
              share: 0,
            }
          }
        />
      ))}
    </Box>
  );
}
