import { formatSubjectCount, periodFor, yearOverYearGroupLabels } from '@admin/reports/model';
import { Appear, YearOverYearTable } from '@admin/reports/ui';
import { SectionCard } from '@admin/shared/ui';
import { Stack, Typography } from '@mui/material';

import { InsightPagination } from '../../insights/insight-pagination';

import type { useYearOverYear } from '../../../hooks/overview/use-year-over-year';
import type { SalesPeriod, YearOverYear, YearOverYearRow } from '@admin/reports/model';

interface OverviewYearRowsProps {
  view: ReturnType<typeof useYearOverYear>;
  data: YearOverYear;
  period: SalesPeriod;
  onShowChart: (row: YearOverYearRow) => void;
}

/** «Виросли за 2026: 214 товарів»: the rows and the pages; «Товари | Покупці» and the search are in the panel (R-19). */
export function OverviewYearRows({ data, onShowChart, period, view }: OverviewYearRowsProps) {
  const title = `${yearOverYearGroupLabels[view.group]} ${periodFor(period)}: ${formatSubjectCount(data.total, view.subject)}`;

  return (
    <SectionCard title={title}>
      <Stack spacing={2}>
        {data.rows.length === 0 ? (
          <Typography color="text.secondary" variant="body2">
            Нічого не знайдено.
          </Typography>
        ) : (
          <Appear key={`${view.group}-${view.subject}-${view.page}-${data.rows[0]?.key}`}>
            <YearOverYearTable
              onShowChart={onShowChart}
              rows={data.rows}
              subject={view.subject}
              year={period.year}
            />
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
