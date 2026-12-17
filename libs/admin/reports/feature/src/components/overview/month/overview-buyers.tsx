import { monthPeriod, periodLink } from '@admin/reports/model';
import { LostBuyersList, NewBuyersList } from '@admin/reports/ui';
import { SectionCard } from '@admin/shared/ui';
import { Box } from '@mui/material';

import { reportsPaths } from '../../../reports.paths';
import { AllLink } from '../../insights/all-link';

import type { SalesOverview } from '@admin/reports/model';

const buyerFlowLink = (group: 'lost' | 'new', month: string) =>
  periodLink(reportsPaths.buyerFlow, monthPeriod(month), { group });

/** «Перестали брати» and «Нові цього місяця» side by side, each with «Усі →» to «Нові й втрачені». */
export function OverviewBuyers({ overview }: { overview: SalesOverview }) {
  return (
    <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr', lg: '1fr 1fr' } }}>
      <SectionCard
        action={<AllLink to={buyerFlowLink('lost', overview.month)} />}
        title={`Перестали брати: ${overview.lostBuyersTotal}`}
      >
        <LostBuyersList
          buyers={overview.lostBuyers}
          months={overview.comparedMonths}
          total={overview.lostBuyersTotal}
        />
      </SectionCard>
      <SectionCard
        action={<AllLink to={buyerFlowLink('new', overview.month)} />}
        title={`Нові цього місяця: ${overview.newBuyersTotal}`}
      >
        <NewBuyersList buyers={overview.newBuyers} total={overview.newBuyersTotal} />
      </SectionCard>
    </Box>
  );
}
