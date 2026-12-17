import { lostAfterOptions } from '@admin/reports/model';
import { PeriodBar, SearchField } from '@admin/reports/ui';
import { MenuItem, TextField } from '@mui/material';

import type { useBuyerFlow } from '../../hooks/insights/use-buyer-flow';
import type { SalesPeriod } from '@admin/reports/model';

interface BuyerFlowFiltersProps {
  view: ReturnType<typeof useBuyerFlow>;
  period: SalesPeriod;
  hasLastYear?: boolean;
}

/** One panel: the period and «Втрачений, якщо не бере» (R-20); the buyer search under it. */
export function BuyerFlowFilters({ hasLastYear, period, view }: BuyerFlowFiltersProps) {
  return (
    <PeriodBar
      hasLastYear={hasLastYear}
      months={view.months}
      onChange={view.setPeriod}
      period={period}
      search={
        <SearchField onChange={view.setSearch} placeholder="Назва покупця" value={view.search} />
      }
    >
      <TextField
        label="Втрачений, якщо не бере"
        onChange={(event) => view.setLostAfter(Number(event.target.value))}
        select
        size="small"
        value={view.lostAfter}
      >
        {lostAfterOptions.map((months) => (
          <MenuItem key={months} value={months}>
            {months} міс.
          </MenuItem>
        ))}
      </TextField>
    </PeriodBar>
  );
}
