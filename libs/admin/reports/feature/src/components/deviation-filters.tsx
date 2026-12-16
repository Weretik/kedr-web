import { formatSalesMonth } from '@admin/reports/model';
import { MenuItem, Stack, TextField, ToggleButton, ToggleButtonGroup } from '@mui/material';

import type { DeviationMeasure, SalesMonth } from '@admin/reports/model';

interface DeviationFiltersProps {
  months: readonly SalesMonth[];
  month: string;
  onMonthChange: (value: string) => void;
  threshold: string;
  onThresholdChange: (value: string) => void;
  thresholdIssue: string | null;
  measure: DeviationMeasure;
  onMeasureChange: (value: DeviationMeasure) => void;
}

/** Month, threshold in percent and «Кількість / Оборот» (spec reports/001 R-6). */
export function DeviationFilters({
  measure,
  month,
  months,
  onMeasureChange,
  onMonthChange,
  onThresholdChange,
  threshold,
  thresholdIssue,
}: DeviationFiltersProps) {
  return (
    <Stack
      direction={{ xs: 'column', md: 'row' }}
      spacing={2}
      sx={{ alignItems: { md: 'flex-start' } }}
    >
      <TextField
        label="Місяць"
        onChange={(event) => onMonthChange(event.target.value)}
        select
        sx={{ minWidth: 220 }}
        value={month}
      >
        {[...months].reverse().map((item) => (
          <MenuItem key={item.month} value={item.month}>
            {formatSalesMonth(item.month)}
          </MenuItem>
        ))}
      </TextField>
      <TextField
        error={thresholdIssue !== null}
        helperText={thresholdIssue ?? 'Відхилення від звичайного, з якого товар показується'}
        label="Поріг, %"
        onChange={(event) => onThresholdChange(event.target.value)}
        slotProps={{ htmlInput: { inputMode: 'numeric' } }}
        sx={{ maxWidth: 260 }}
        value={threshold}
      />
      <ToggleButtonGroup
        aria-label="Що порівнювати"
        exclusive
        onChange={(_event, value: DeviationMeasure | null) => value && onMeasureChange(value)}
        sx={{ minHeight: 56 }}
        value={measure}
      >
        <ToggleButton value="quantity">Кількість</ToggleButton>
        <ToggleButton value="turnover">Оборот</ToggleButton>
      </ToggleButtonGroup>
    </Stack>
  );
}
