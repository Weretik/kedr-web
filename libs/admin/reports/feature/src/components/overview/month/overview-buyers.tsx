import { monthPeriod, periodLink } from '@admin/reports/model';
import { LostBuyersList, NewBuyersList } from '@admin/reports/ui';
import { SectionCard } from '@admin/shared/ui';
import { Box, Button } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';

import { reportsPaths } from '../../../reports.paths';

import type { SalesOverview } from '@admin/reports/model';

/** «Усі →» to «Нові й втрачені» for the same month (spec 002 R-18, R-19). */
function AllLink({ group, month }: { group: 'lost' | 'new'; month: string }) {
  return (
    <Button
      component={RouterLink}
      size="small"
      to={periodLink(reportsPaths.buyerFlow, monthPeriod(month), { group })}
      variant="outlined"
    >
      Усі →
    </Button>
  );
}

/** «Перестали брати» and «Нові цього місяця» side by side. */
export function OverviewBuyers({ overview }: { overview: SalesOverview }) {
  return (
    <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr', lg: '1fr 1fr' } }}>
      <SectionCard
        action={<AllLink group="lost" month={overview.month} />}
        title={`Перестали брати: ${overview.lostBuyersTotal}`}
      >
        <LostBuyersList
          buyers={overview.lostBuyers}
          months={overview.comparedMonths}
          total={overview.lostBuyersTotal}
        />
      </SectionCard>
      <SectionCard
        action={<AllLink group="new" month={overview.month} />}
        title={`Нові цього місяця: ${overview.newBuyersTotal}`}
      >
        <NewBuyersList buyers={overview.newBuyers} total={overview.newBuyersTotal} />
      </SectionCard>
    </Box>
  );
}
