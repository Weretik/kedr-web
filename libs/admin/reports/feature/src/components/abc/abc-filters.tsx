import {
  MenuItem,
  Stack,
  TextField,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from '@mui/material';

import type { AbcSubject } from '@admin/reports/model';

interface AbcFiltersProps {
  years: readonly number[];
  year: number;
  onYearChange: (value: number) => void;
  periodLabel: string;
  subject: AbcSubject;
  onSubjectChange: (value: AbcSubject) => void;
  search: string;
  onSearchChange: (value: string) => void;
}

/** One row (concept 2-abc): the period, «Товари | Покупці» and the search. */
export function AbcFilters(props: AbcFiltersProps) {
  return (
    <Stack
      direction={{ xs: 'column', md: 'row' }}
      spacing={2}
      sx={{ alignItems: { md: 'center' } }}
    >
      {/* TODO(merge): use PeriodBar instead of this year select and the plain period text. */}
      <TextField
        label="Рік"
        onChange={(event) => props.onYearChange(Number(event.target.value))}
        select
        size="small"
        sx={{ minWidth: 120 }}
        value={props.years.includes(props.year) ? props.year : ''}
      >
        {props.years.map((year) => (
          <MenuItem key={year} value={year}>
            {year}
          </MenuItem>
        ))}
      </TextField>
      <Typography color="textSecondary" sx={{ whiteSpace: 'nowrap' }} variant="body2">
        {props.periodLabel}
      </Typography>
      <ToggleButtonGroup
        aria-label="Товари або покупці"
        exclusive
        onChange={(_event, value: AbcSubject | null) => value && props.onSubjectChange(value)}
        size="small"
        value={props.subject}
      >
        <ToggleButton value="products">Товари</ToggleButton>
        <ToggleButton value="buyers">Покупці</ToggleButton>
      </ToggleButtonGroup>
      <TextField
        label="Пошук"
        onChange={(event) => props.onSearchChange(event.target.value)}
        placeholder={
          props.subject === 'products' ? 'Назва або код товару' : 'Назва або код покупця'
        }
        size="small"
        sx={{ flex: 1 }}
        value={props.search}
      />
    </Stack>
  );
}
