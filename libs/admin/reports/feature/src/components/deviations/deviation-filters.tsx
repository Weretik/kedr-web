import { InputAdornment, MenuItem, Stack, TextField } from '@mui/material';

import { BaseSelect } from '../period/base-select';
import { MonthPicker } from '../period/month-picker';

import type { ComparisonBase, DeviationMeasure, SalesMonth } from '@admin/reports/model';

interface DeviationFiltersProps {
  months: readonly SalesMonth[];
  month: string;
  onMonthChange: (value: string) => void;
  base: ComparisonBase;
  onBaseChange: (value: ComparisonBase) => void;
  threshold: string;
  onThresholdChange: (value: string) => void;
  thresholdIssue: string | null;
  measure: DeviationMeasure;
  onMeasureChange: (value: DeviationMeasure) => void;
}

/** One row of same-sized fields: month, base, «Показувати» and the threshold (owner 2026-12-17). */
export function DeviationFilters(props: DeviationFiltersProps) {
  return (
    <Stack
      direction={{ xs: 'column', md: 'row' }}
      spacing={2}
      sx={{ alignItems: { md: 'flex-start' }, flexWrap: 'wrap', rowGap: 2 }}
    >
      <MonthPicker month={props.month} months={props.months} onChange={props.onMonthChange} />
      <BaseSelect onChange={props.onBaseChange} value={props.base} />
      <TextField
        label="Показувати"
        onChange={(event) => props.onMeasureChange(event.target.value as DeviationMeasure)}
        select
        size="small"
        sx={{ minWidth: 160 }}
        value={props.measure}
      >
        <MenuItem value="turnover">Оборот, $</MenuItem>
        <MenuItem value="quantity">Кількість, шт.</MenuItem>
      </TextField>
      <TextField
        error={props.thresholdIssue !== null}
        helperText={props.thresholdIssue ?? undefined}
        label="Поріг"
        onChange={(event) => props.onThresholdChange(event.target.value)}
        size="small"
        slotProps={{
          htmlInput: { inputMode: 'numeric' },
          input: { endAdornment: <InputAdornment position="end">%</InputAdornment> },
        }}
        sx={{ width: 120 }}
        value={props.threshold}
      />
    </Stack>
  );
}
