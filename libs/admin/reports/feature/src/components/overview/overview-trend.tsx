import { overviewChartData, overviewSummary } from '@admin/reports/model';
import { OverviewSummaryList, OverviewTurnoverChart } from '@admin/reports/ui';
import { SectionCard } from '@admin/shared/ui';
import { Box } from '@mui/material';

import type { SalesOverview } from '@admin/reports/model';

/** «Оборот по місяцях, $» with «Головне за місяць» beside it (concept B, owner 2026-12-16). */
export function OverviewTrend({ overview }: { overview: SalesOverview }) {
  return (
    <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr', lg: '3fr 2fr' } }}>
      <SectionCard title="Оборот по місяцях, $">
        <OverviewTurnoverChart data={overviewChartData(overview)} />
      </SectionCard>
      <SectionCard title="Головне за місяць">
        <OverviewSummaryList lines={overviewSummary(overview)} />
      </SectionCard>
    </Box>
  );
}
