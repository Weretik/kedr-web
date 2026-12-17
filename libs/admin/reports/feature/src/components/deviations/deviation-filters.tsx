import { defaultDeviationThreshold } from '@admin/reports/model';
import { MoreFilters, ReportToolbar } from '@admin/reports/ui';
import { InputAdornment, TextField, ToggleButton, ToggleButtonGroup } from '@mui/material';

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

/**
 * One panel (owner 2026-12-17): the month and «Оборот, $ | Кількість, шт.» in sight; «Порівнювати з»
 * and «Поріг» under «Ще», a green dot when they differ from the usual.
 */
export function DeviationFilters(props: DeviationFiltersProps) {
  const usualThreshold = String(defaultDeviationThreshold);

  return (
    <ReportToolbar>
      <MonthPicker month={props.month} months={props.months} onChange={props.onMonthChange} />
      <ToggleButtonGroup
        aria-label="Показувати"
        exclusive
        onChange={(_event, value: DeviationMeasure | null) => value && props.onMeasureChange(value)}
        size="small"
        value={props.measure}
      >
        <ToggleButton value="turnover">Оборот, $</ToggleButton>
        <ToggleButton value="quantity">Кількість, шт.</ToggleButton>
      </ToggleButtonGroup>
      <MoreFilters
        changed={props.base !== 'usual' || props.threshold !== usualThreshold}
        onReset={() => {
          props.onBaseChange('usual');
          props.onThresholdChange(usualThreshold);
        }}
      >
        <BaseSelect onChange={props.onBaseChange} value={props.base} />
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
          sx={{ width: 140 }}
          value={props.threshold}
        />
      </MoreFilters>
    </ReportToolbar>
  );
}
