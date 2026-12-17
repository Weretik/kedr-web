import { PeriodBar } from '@admin/reports/ui';
import { Stack, TextField, ToggleButton, ToggleButtonGroup } from '@mui/material';

import type { useSalesAbc } from '../../hooks/insights/use-sales-abc';
import type { AbcSubject, SalesPeriod } from '@admin/reports/model';

interface AbcFiltersProps {
  view: ReturnType<typeof useSalesAbc>;
  period: SalesPeriod;
  hasLastYear?: boolean;
}

/** The period bar, then «Товари | Покупці» and the search (concept 2-abc, R-18, R-21). */
export function AbcFilters({ hasLastYear, period, view }: AbcFiltersProps) {
  return (
    <Stack spacing={2}>
      <PeriodBar
        hasLastYear={hasLastYear}
        months={view.months}
        onChange={view.setPeriod}
        period={period}
      />
      <Stack
        direction={{ xs: 'column', md: 'row' }}
        spacing={2}
        sx={{ alignItems: { md: 'center' } }}
      >
        <ToggleButtonGroup
          aria-label="Товари або покупці"
          exclusive
          onChange={(_event, value: AbcSubject | null) => value && view.setSubject(value)}
          size="small"
          value={view.subject}
        >
          <ToggleButton value="products">Товари</ToggleButton>
          <ToggleButton value="buyers">Покупці</ToggleButton>
        </ToggleButtonGroup>
        <TextField
          label="Пошук"
          onChange={(event) => view.setSearch(event.target.value)}
          placeholder={
            view.subject === 'products' ? 'Назва або код товару' : 'Назва або код покупця'
          }
          size="small"
          sx={{ flex: 1 }}
          value={view.search}
        />
      </Stack>
    </Stack>
  );
}
