import { formatSubjectCount, periodFor, yearOverYearGroupLabels } from '@admin/reports/model';
import { Appear, YearOverYearTable } from '@admin/reports/ui';
import { SectionCard } from '@admin/shared/ui';
import { Stack, TextField, ToggleButton, ToggleButtonGroup, Typography } from '@mui/material';

import { InsightPagination } from '../../insights/insight-pagination';

import type { useYearOverYear } from '../../../hooks/overview/use-year-over-year';
import type {
  DeviationSubject,
  SalesPeriod,
  YearOverYear,
  YearOverYearRow,
} from '@admin/reports/model';

interface OverviewYearRowsProps {
  view: ReturnType<typeof useYearOverYear>;
  data: YearOverYear;
  period: SalesPeriod;
  onShowChart: (row: YearOverYearRow) => void;
}

/** «Виросли за 2026: 214 товарів»: «Товари | Покупці», search, the rows and the pages (R-19). */
export function OverviewYearRows({ data, onShowChart, period, view }: OverviewYearRowsProps) {
  const title = `${yearOverYearGroupLabels[view.group]} ${periodFor(period)}: ${formatSubjectCount(data.total, view.subject)}`;

  return (
    <SectionCard
      action={
        <ToggleButtonGroup
          aria-label="Товари або покупці"
          exclusive
          onChange={(_event, value: DeviationSubject | null) => value && view.setSubject(value)}
          size="small"
          value={view.subject}
        >
          <ToggleButton value="products">Товари</ToggleButton>
          <ToggleButton value="buyers">Покупці</ToggleButton>
        </ToggleButtonGroup>
      }
      title={title}
    >
      <Stack spacing={2}>
        <TextField
          label={view.subject === 'products' ? 'Пошук товару' : 'Пошук покупця'}
          onChange={(event) => view.setSearch(event.target.value)}
          size="small"
          value={view.search}
        />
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
