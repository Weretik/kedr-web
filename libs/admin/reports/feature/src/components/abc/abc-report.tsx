import { abcTableTitle, periodFor } from '@admin/reports/model';
import { AbcClassCards, AbcTable, Appear, ConcentrationCard, ParetoChart } from '@admin/reports/ui';
import { SectionCard } from '@admin/shared/ui';
import { Box, Stack } from '@mui/material';

import { InsightPagination } from '../insights/insight-pagination';

import type { useSalesAbc } from '../../hooks/insights/use-sales-abc';
import type { SalesAbc, SalesPeriod } from '@admin/reports/model';

interface AbcReportProps {
  view: ReturnType<typeof useSalesAbc>;
  report: SalesAbc;
  period: SalesPeriod;
  fetching: boolean;
}

/** The class cards, «Хто робить оборот» (with the buyers' dependence) and the chosen class. */
export function AbcReport({ fetching, period, report, view }: AbcReportProps) {
  const searching = view.search.trim() !== '';
  const count = searching
    ? report.total
    : (report.classes.find((item) => item.class === view.chosen)?.count ?? report.total);

  return (
    <Stack spacing={3} sx={{ opacity: fetching ? 0.6 : 1, transition: 'opacity 200ms' }}>
      <Appear key={`${period.from}|${period.to}|${report.subject}`}>
        <AbcClassCards
          classes={report.classes}
          onChange={view.setChosen}
          subject={report.subject}
          value={view.chosen}
        />
      </Appear>
      <Appear order={1}>
        <Box
          sx={{
            display: 'grid',
            gap: 3,
            gridTemplateColumns: { xs: '1fr', lg: report.concentration ? '3fr 2fr' : '1fr' },
          }}
        >
          <SectionCard title={`Хто робить оборот ${periodFor(period)}`}>
            <ParetoChart classes={report.classes} points={report.pareto} subject={report.subject} />
          </SectionCard>
          {report.concentration ? (
            <SectionCard title="Залежність від великих покупців">
              <ConcentrationCard value={report.concentration} />
            </SectionCard>
          ) : null}
        </Box>
      </Appear>
      <Appear order={2}>
        <SectionCard title={abcTableTitle(view.chosen, count, report.subject, period)}>
          <Appear key={`${view.chosen}|${report.subject}|${report.page}|${report.items[0]?.key}`}>
            <AbcTable
              emptyText={searching ? 'Нічого не знайдено.' : 'У цьому класі нікого немає.'}
              onShowChart={view.showChart}
              rows={report.items}
              subject={report.subject}
            />
          </Appear>
          <InsightPagination
            onPageChange={view.setPage}
            onPageSizeChange={view.setPageSize}
            page={view.page}
            pageSize={view.pageSize}
            total={report.total}
          />
        </SectionCard>
      </Appear>
    </Stack>
  );
}
