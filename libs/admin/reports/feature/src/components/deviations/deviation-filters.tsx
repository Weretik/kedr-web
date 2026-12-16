import { Stack, TextField, ToggleButton, ToggleButtonGroup } from '@mui/material';

import { BaseToggle } from '../period/base-toggle';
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

/** Month, base, «Оборот / Кількість» and the threshold in percent, in one line. */
export function DeviationFilters(props: DeviationFiltersProps) {
  return (
    <Stack
      direction={{ xs: 'column', md: 'row' }}
      spacing={2}
      sx={{ alignItems: { md: 'center' }, flexWrap: 'wrap', rowGap: 2 }}
    >
      <MonthPicker month={props.month} months={props.months} onChange={props.onMonthChange} />
      <BaseToggle onChange={props.onBaseChange} value={props.base} />
      <ToggleButtonGroup
        aria-label="Що порівнювати"
        exclusive
        onChange={(_event, value: DeviationMeasure | null) => value && props.onMeasureChange(value)}
        size="small"
        value={props.measure}
      >
        <ToggleButton value="turnover">Оборот, $</ToggleButton>
        <ToggleButton value="quantity">Кількість</ToggleButton>
      </ToggleButtonGroup>
      <TextField
        error={props.thresholdIssue !== null}
        helperText={props.thresholdIssue ?? undefined}
        label="Поріг, %"
        onChange={(event) => props.onThresholdChange(event.target.value)}
        size="small"
        slotProps={{ htmlInput: { inputMode: 'numeric' } }}
        sx={{ width: 120 }}
        value={props.threshold}
      />
    </Stack>
  );
}
