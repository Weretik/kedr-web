import { ToggleButton, ToggleButtonGroup } from '@mui/material';

import type { PeriodKind } from '@admin/reports/model';

interface PeriodKindToggleProps {
  value: PeriodKind;
  onChange: (value: PeriodKind) => void;
}

/** «За місяць | За рік»: the first control of every report panel (spec 002 R-18). */
export function PeriodKindToggle({ onChange, value }: PeriodKindToggleProps) {
  return (
    <ToggleButtonGroup
      aria-label="Період"
      exclusive
      onChange={(_event, next: PeriodKind | null) => next && onChange(next)}
      size="small"
      value={value}
    >
      <ToggleButton value="month">За місяць</ToggleButton>
      <ToggleButton value="year">За рік</ToggleButton>
    </ToggleButtonGroup>
  );
}
