import { periodParamNames } from '@admin/reports/model';
import { AdminPageHeader } from '@admin/shared/ui';
import { Stack } from '@mui/material';
import { useSearchParams } from 'react-router-dom';

import { OverviewMonthView } from '../../components/overview/month/overview-month-view';
import { OverviewYearView } from '../../components/overview/year/overview-year-view';

import type { PeriodKind } from '@admin/reports/model';

/**
 * «Огляд продажів»: «За місяць» (backend 001 R-14) or «За рік» = year to year (`view=year`,
 * 002 R-19). One «За місяць | За рік» in the page panel switches the two views (owner
 * 2026-12-17: the separate «Рік до року» switch repeated it).
 */
export function SalesOverviewPage() {
  const [params, setParams] = useSearchParams();
  const view: PeriodKind = params.get('view') === 'year' ? 'year' : 'month';
  const changeView = (kind: PeriodKind) =>
    setParams(
      (current) => {
        const address = new URLSearchParams(current);
        periodParamNames.forEach((name) => address.delete(name));
        if (kind === 'year') address.set('view', 'year');
        else address.delete('view');
        return address;
      },
      { replace: true },
    );

  return (
    <Stack component="section" spacing={3}>
      <AdminPageHeader title="Огляд продажів" />
      {view === 'year' ? (
        <OverviewYearView onKindChange={changeView} />
      ) : (
        <OverviewMonthView onKindChange={changeView} />
      )}
    </Stack>
  );
}
