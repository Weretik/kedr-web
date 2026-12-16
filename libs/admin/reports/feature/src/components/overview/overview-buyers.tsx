import { LostBuyersList, NewBuyersList } from '@admin/reports/ui';
import { SectionCard } from '@admin/shared/ui';
import { Box } from '@mui/material';

import type { SalesOverview } from '@admin/reports/model';

/** «Перестали брати» and «Нові цього місяця» side by side. */
export function OverviewBuyers({ overview }: { overview: SalesOverview }) {
  return (
    <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr', lg: '1fr 1fr' } }}>
      <SectionCard title={`Перестали брати: ${overview.lostBuyersTotal}`}>
        <LostBuyersList
          buyers={overview.lostBuyers}
          months={overview.comparedMonths}
          total={overview.lostBuyersTotal}
        />
      </SectionCard>
      <SectionCard title={`Нові цього місяця: ${overview.newBuyersTotal}`}>
        <NewBuyersList buyers={overview.newBuyers} total={overview.newBuyersTotal} />
      </SectionCard>
    </Box>
  );
}
