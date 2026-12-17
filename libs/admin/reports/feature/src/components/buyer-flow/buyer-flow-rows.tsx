import { buyerFlowGroupLabels, formatBuyers, periodFor } from '@admin/reports/model';
import { Appear, BuyerFlowTable } from '@admin/reports/ui';
import { SectionCard } from '@admin/shared/ui';
import { Stack, TextField, Typography } from '@mui/material';

import { InsightPagination } from '../insights/insight-pagination';

import type { useBuyerFlow } from '../../hooks/insights/use-buyer-flow';
import type { BuyerFlow, BuyerFlowRow, SalesPeriod } from '@admin/reports/model';

interface BuyerFlowRowsProps {
  view: ReturnType<typeof useBuyerFlow>;
  data: BuyerFlow;
  period: SalesPeriod;
  onShowChart: (row: BuyerFlowRow) => void;
}

/** «Втрачені за листопад: 27 покупців»: search, the buyers and the pages (R-20). */
export function BuyerFlowRows({ data, onShowChart, period, view }: BuyerFlowRowsProps) {
  return (
    <SectionCard
      title={`${buyerFlowGroupLabels[view.group]} ${periodFor(period)}: ${formatBuyers(data.total)}`}
    >
      <Stack spacing={2}>
        <TextField
          label="Пошук покупця"
          onChange={(event) => view.setSearch(event.target.value)}
          size="small"
          value={view.search}
        />
        {data.rows.length === 0 ? (
          <Typography color="text.secondary" variant="body2">
            Нікого не знайдено.
          </Typography>
        ) : (
          <Appear key={`${view.group}-${view.page}-${data.rows[0]?.key}`}>
            <BuyerFlowTable group={view.group} onShowChart={onShowChart} rows={data.rows} />
          </Appear>
        )}
        <InsightPagination
          onPageChange={view.setPage}
          onPageSizeChange={view.setPageSize}
          page={view.page}
          pageSize={view.pageSize}
          total={data.total}
        />
      </Stack>
    </SectionCard>
  );
}
