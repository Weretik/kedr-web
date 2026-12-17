import { Stack, ToggleButton, ToggleButtonGroup, Typography } from '@mui/material';

import { OverviewMonthView } from '../../components/overview/month/overview-month-view';
import { OverviewYearView } from '../../components/overview/year/overview-year-view';
import { useAddressValue } from '../../hooks/page-state/use-address-value';

const views = ['month', 'year'] as const;

/**
 * «Огляд продажів»: «За місяць» (backend 001 R-14) or «Рік до року» (`view=year`, 002 R-19).
 * The switch stands right after the title (owner 2026-12-17: far right it was not seen).
 */
export function SalesOverviewPage() {
  const [view, setView] = useAddressValue('view', views, 'month');

  return (
    <Stack component="section" spacing={3}>
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={{ xs: 1.5, sm: 3 }}
        sx={{ alignItems: { sm: 'center' } }}
      >
        <Typography component="h1" variant="h4">
          Огляд продажів
        </Typography>
        <ToggleButtonGroup
          aria-label="Вигляд огляду"
          exclusive
          onChange={(_event, value: (typeof views)[number] | null) => value && setView(value)}
          value={view}
        >
          <ToggleButton value="month">За місяць</ToggleButton>
          <ToggleButton value="year">Рік до року</ToggleButton>
        </ToggleButtonGroup>
      </Stack>
      {view === 'year' ? <OverviewYearView /> : <OverviewMonthView />}
    </Stack>
  );
}
