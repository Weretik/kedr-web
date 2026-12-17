import { Stack, TextField, ToggleButton, ToggleButtonGroup, Typography } from '@mui/material';

import type { SeasonView } from '../../hooks/insights/use-seasonality';

interface SeasonFiltersProps {
  /** «Дані: 2025 + 2026»: always every whole month, no period bar (spec R-22). */
  dataYears: string;
  view: SeasonView;
  onViewChange: (value: SeasonView) => void;
  search: string;
  onSearchChange: (value: string) => void;
}

/** «Сезонні | Усі товари» and the product search (concept 4-season). */
export function SeasonFilters(props: SeasonFiltersProps) {
  return (
    <Stack
      direction={{ xs: 'column', md: 'row' }}
      spacing={2}
      sx={{ alignItems: { md: 'center' } }}
    >
      {props.dataYears ? (
        <Typography color="textSecondary" sx={{ whiteSpace: 'nowrap' }} variant="body2">
          Дані: {props.dataYears}
        </Typography>
      ) : null}
      <ToggleButtonGroup
        aria-label="Які товари"
        exclusive
        onChange={(_event, value: SeasonView | null) => value && props.onViewChange(value)}
        size="small"
        value={props.view}
      >
        <ToggleButton value="seasonal">Сезонні</ToggleButton>
        <ToggleButton value="all">Усі товари</ToggleButton>
      </ToggleButtonGroup>
      <TextField
        label="Пошук"
        onChange={(event) => props.onSearchChange(event.target.value)}
        placeholder="Назва або код товару"
        size="small"
        sx={{ flex: 1 }}
        value={props.search}
      />
    </Stack>
  );
}
