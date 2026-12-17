import { AdminPageHeader } from '@admin/shared/ui';
import { Stack, ToggleButton, ToggleButtonGroup } from '@mui/material';

import { OverviewMonthView } from '../../components/overview/month/overview-month-view';
import { OverviewYearView } from '../../components/overview/year/overview-year-view';
import { useAddressValue } from '../../hooks/page-state/use-address-value';

const views = ['month', 'year'] as const;

/** «Огляд продажів»: «За місяць» (backend 001 R-14) or «Рік до року» (`view=year`, 002 R-19). */
export function SalesOverviewPage() {
  const [view, setView] = useAddressValue('view', views, 'month');

  return (
    <Stack component="section" spacing={3}>
      <AdminPageHeader
        actions={
          <ToggleButtonGroup
            aria-label="Вигляд огляду"
            exclusive
            onChange={(_event, value: (typeof views)[number] | null) => value && setView(value)}
            size="small"
            value={view}
          >
            <ToggleButton value="month">За місяць</ToggleButton>
            <ToggleButton value="year">Рік до року</ToggleButton>
          </ToggleButtonGroup>
        }
        title="Огляд продажів"
      />
      {view === 'year' ? <OverviewYearView /> : <OverviewMonthView />}
    </Stack>
  );
}
