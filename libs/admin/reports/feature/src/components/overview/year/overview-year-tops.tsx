import { periodShort } from '@admin/reports/model';
import { DifferenceBars } from '@admin/reports/ui';
import { SectionCard } from '@admin/shared/ui';
import { Box } from '@mui/material';

import type { SalesPeriod, YearOverYear } from '@admin/reports/model';

interface OverviewYearTopsProps {
  data: YearOverYear;
  period: SalesPeriod;
}

/** «Найбільше виросли, $» and «Найбільше впали, $» side by side, 8 rows each (R-19). */
export function OverviewYearTops({ data, period }: OverviewYearTopsProps) {
  const base = { ...period, year: period.year - 1 };
  const subtitle = `${periodShort(period)} проти ${periodShort(base)}`;
  const emptyText = data.period.hasLastYear
    ? 'Таких немає.'
    : 'Завантажте минулий рік, щоб порівняти.';

  return (
    <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr', lg: '1fr 1fr' } }}>
      <SectionCard eyebrow={subtitle} title="Найбільше виросли, $">
        <DifferenceBars emptyText={emptyText} rows={data.topGrowth} tone="good" />
      </SectionCard>
      <SectionCard eyebrow={subtitle} title="Найбільше впали, $">
        <DifferenceBars emptyText={emptyText} rows={data.topDecline} tone="bad" />
      </SectionCard>
    </Box>
  );
}
