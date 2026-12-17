import { PeriodBar, SearchField, SubjectToggle } from '@admin/reports/ui';

import type { useSalesAbc } from '../../hooks/insights/use-sales-abc';
import type { SalesPeriod } from '@admin/reports/model';

interface AbcFiltersProps {
  view: ReturnType<typeof useSalesAbc>;
  period: SalesPeriod;
  hasLastYear?: boolean;
}

/** One panel: the period, «Товари | Покупці» and the search (R-18, R-21). */
export function AbcFilters({ hasLastYear, period, view }: AbcFiltersProps) {
  return (
    <PeriodBar
      hasLastYear={hasLastYear}
      months={view.months}
      onChange={view.setPeriod}
      period={period}
    >
      <SubjectToggle onChange={view.setSubject} value={view.subject} />
      <SearchField onChange={view.setSearch} value={view.search} />
    </PeriodBar>
  );
}
