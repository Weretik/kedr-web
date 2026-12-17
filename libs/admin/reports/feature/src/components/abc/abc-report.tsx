import { abcTableTitle, insightPageSizes } from '@admin/reports/model';
import { AbcClassCards, AbcTable, Appear, ConcentrationCard, ParetoChart } from '@admin/reports/ui';
import { SectionCard } from '@admin/shared/ui';
import { Box, TablePagination } from '@mui/material';

import type { AbcClass, AbcRow, SalesAbc } from '@admin/reports/model';

interface AbcReportProps {
  report: SalesAbc;
  chosen: AbcClass;
  onChoose: (value: AbcClass) => void;
  /** «за січ–лис 2026»: the period of the block titles. */
  periodLabel: string;
  fetching: boolean;
  searching: boolean;
  page: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
  onShowChart: (row: AbcRow) => void;
}

/** The class cards, «Хто робить оборот» (with the buyers' dependence) and the chosen class. */
export function AbcReport(props: AbcReportProps) {
  const { report } = props;
  const count = props.searching
    ? report.total
    : (report.classes.find((item) => item.class === props.chosen)?.count ?? report.total);
  const fading = { opacity: props.fetching ? 0.6 : 1, transition: 'opacity 200ms' };

  return (
    <>
      <AbcClassCards
        classes={report.classes}
        onChange={props.onChoose}
        subject={report.subject}
        value={props.chosen}
      />
      <Appear order={1}>
        <Box
          sx={{
            display: 'grid',
            gap: 3,
            gridTemplateColumns: { xs: '1fr', lg: report.concentration ? '3fr 2fr' : '1fr' },
          }}
        >
          <SectionCard title={`Хто робить оборот · ${props.periodLabel}`}>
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
        <SectionCard sx={fading} title={abcTableTitle(props.chosen, count, report.subject)}>
          <Appear key={`${props.chosen}|${report.subject}|${report.page}|${report.items[0]?.key}`}>
            <AbcTable
              emptyText={props.searching ? 'Нічого не знайдено.' : 'У цьому класі нікого немає.'}
              onShowChart={props.onShowChart}
              rows={report.items}
              subject={report.subject}
            />
          </Appear>
          <TablePagination
            component="div"
            count={report.total}
            onPageChange={(_event, page) => props.onPageChange(page + 1)}
            onRowsPerPageChange={(event) => props.onPageSizeChange(Number(event.target.value))}
            page={props.page - 1}
            rowsPerPage={report.pageSize}
            rowsPerPageOptions={[...insightPageSizes]}
          />
        </SectionCard>
      </Appear>
    </>
  );
}
