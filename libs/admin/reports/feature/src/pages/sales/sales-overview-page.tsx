import { AdminPageHeader } from '@admin/shared/ui';
import { Stack, ToggleButton, ToggleButtonGroup } from '@mui/material';

import { OverviewMonthView } from '../../components/overview/month/overview-month-view';
import { OverviewYearView } from '../../components/overview/year/overview-year-view';
import { useReportParams } from '../../hooks/sales/use-report-params';

/** «Огляд продажів»: «За місяць» (backend 001 R-14) or «Рік до року» (`view=year`, 002 R-19). */
export function SalesOverviewPage() {
  const params = useReportParams();
  const isYear = params.value('view') === 'year';

  return (
    <Stack component="section" spacing={3}>
      <AdminPageHeader
        actions={
          <ToggleButtonGroup
            aria-label="Вигляд огляду"
            exclusive
            onChange={(_event, value: string | null) =>
              value && params.setValue('view', value === 'year' ? 'year' : '')
            }
            size="small"
            value={isYear ? 'year' : 'month'}
          >
            <ToggleButton value="month">За місяць</ToggleButton>
            <ToggleButton value="year">Рік до року</ToggleButton>
          </ToggleButtonGroup>
        }
        title="Огляд продажів"
      />
      {isYear ? <OverviewYearView /> : <OverviewMonthView />}
    </Stack>
  );
}
