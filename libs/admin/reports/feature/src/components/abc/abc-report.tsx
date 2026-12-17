import { abcRowCount, abcTableTitle, periodFor } from '@admin/reports/model';
import { AbcClassCards, AbcTable, Appear, ConcentrationCard, ParetoChart } from '@admin/reports/ui';
import { SectionCard } from '@admin/shared/ui';
import { Box, Stack, Typography } from '@mui/material';

import { InsightPagination } from '../insights/insight-pagination';

import type { useSalesAbc } from '../../hooks/insights/use-sales-abc';
import type { SalesAbc, SalesPeriod } from '@admin/reports/model';

interface AbcReportProps {
  view: ReturnType<typeof useSalesAbc>;
  report: SalesAbc;
  period: SalesPeriod;
  fetching: boolean;
}

/**
 * «Хто робить оборот» on top (with the buyers' dependence), then the table card: the class cards
 * right above the rows they filter (owner 2026-12-17: above the chart they looked like its switch).
 */
export function AbcReport({ fetching, period, report, view }: AbcReportProps) {
  const searching = view.search.trim() !== '';
  const count = abcRowCount(report, view.chosen, searching);

  return (
    <Stack spacing={3} sx={{ opacity: fetching ? 0.6 : 1, transition: 'opacity 200ms' }}>
      <Appear key={`${period.from}|${period.to}|${report.subject}`}>
        <Box
          sx={{
            display: 'grid',
            gap: 3,
            gridTemplateColumns: { xs: '1fr', lg: report.concentration ? '3fr 2fr' : '1fr' },
          }}
        >
          <SectionCard title={`Хто робить оборот ${periodFor(period)}`}>
            <ParetoChart
              chosen={view.chosen}
              classes={report.classes}
              points={report.pareto}
              subject={report.subject}
            />
          </SectionCard>
          {report.concentration ? (
            <SectionCard title="Залежність від великих покупців">
              <ConcentrationCard value={report.concentration} />
            </SectionCard>
          ) : null}
        </Box>
      </Appear>
      <Appear order={1}>
        <SectionCard title={abcTableTitle(view.chosen, count, report.subject, period)}>
          <Typography color="textSecondary" sx={{ fontWeight: 700 }} variant="body2">
            Показати в таблиці клас:
          </Typography>
          <AbcClassCards
            classes={report.classes}
            onChange={view.setChosen}
            subject={report.subject}
            value={view.chosen}
          />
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
