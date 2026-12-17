import { PeriodBar, SearchField, SubjectToggle } from '@admin/reports/ui';

import type { useSalesAbc } from '../../hooks/insights/use-sales-abc';
import type { SalesPeriod } from '@admin/reports/model';
import type { ReactNode } from 'react';

interface AbcFiltersProps {
  view: ReturnType<typeof useSalesAbc>;
  period: SalesPeriod;
  hasLastYear?: boolean;
  /** The page's view switch, first in the panel. */
  lead?: ReactNode;
}

/** One panel: the view switch, the period and «Товари | Покупці»; the search under it (R-18, R-21). */
export function AbcFilters({ hasLastYear, lead, period, view }: AbcFiltersProps) {
  return (
    <PeriodBar
      hasLastYear={hasLastYear}
      lead={lead}
      months={view.months}
      onChange={view.setPeriod}
      period={period}
      search={<SearchField onChange={view.setSearch} value={view.search} />}
    >
      <SubjectToggle onChange={view.setSubject} value={view.subject} />
    </PeriodBar>
  );
}
