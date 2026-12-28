import { ReportToolbar } from '@admin/reports/ui';
import {
  InputAdornment,
  TextField,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from '@mui/material';

import { BaseSelect } from '../period/base-select';
import { MonthPicker } from '../period/month-picker';

import type { ComparisonBase, DeviationMeasure, SalesMonth } from '@admin/reports/model';

const thresholdErrorId = 'deviation-threshold-error';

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
 * One panel (owner 2026-12-17: no «Ще»): the month, «Показувати», «Порівнювати з» and «Поріг»,
 * each its own field.
 */
export function DeviationFilters(props: DeviationFiltersProps) {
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
      <BaseSelect onChange={props.onBaseChange} value={props.base} />
      <TextField
        error={props.thresholdIssue !== null}
        label="Поріг"
        onChange={(event) => props.onThresholdChange(event.target.value)}
        size="small"
        slotProps={{
          htmlInput: {
            inputMode: 'numeric',
            'aria-describedby': props.thresholdIssue === null ? undefined : thresholdErrorId,
          },
          input: { endAdornment: <InputAdornment position="end">%</InputAdornment> },
        }}
        sx={{ width: 140 }}
        value={props.threshold}
      />
      {props.thresholdIssue !== null && (
        // Its own line across the panel: the narrow field would break the message word by word.
        <Typography
          color="error.main"
          id={thresholdErrorId}
          role="alert"
          sx={{ flexBasis: '100%' }}
          variant="body2"
        >
          {props.thresholdIssue}
        </Typography>
      )}
    </ReportToolbar>
  );
}
