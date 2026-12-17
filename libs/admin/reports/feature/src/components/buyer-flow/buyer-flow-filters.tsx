import { PeriodBar } from '@admin/reports/ui';
import { MenuItem, Stack, TextField } from '@mui/material';

import { lostAfterOptions } from '../../hooks/insights/use-buyer-flow';

import type { useBuyerFlow } from '../../hooks/insights/use-buyer-flow';
import type { SalesPeriod } from '@admin/reports/model';

interface BuyerFlowFiltersProps {
  view: ReturnType<typeof useBuyerFlow>;
  period: SalesPeriod;
  hasLastYear?: boolean;
}

/** The period bar and «Втрачений, якщо не бере» N місяців (R-20). */
export function BuyerFlowFilters({ hasLastYear, period, view }: BuyerFlowFiltersProps) {
  return (
    <Stack spacing={2}>
      <PeriodBar
        hasLastYear={hasLastYear}
        months={view.months}
        onChange={view.setPeriod}
        period={period}
      />
      <TextField
        label="Втрачений, якщо не бере"
        onChange={(event) => view.setLostAfter(Number(event.target.value))}
        select
        size="small"
        sx={{ maxWidth: 240 }}
        value={view.lostAfter}
      >
        {lostAfterOptions.map((months) => (
          <MenuItem key={months} value={months}>
            {months} міс.
          </MenuItem>
        ))}
      </TextField>
    </Stack>
  );
}
