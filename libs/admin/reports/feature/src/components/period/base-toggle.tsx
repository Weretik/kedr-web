import { ToggleButton, ToggleButtonGroup } from '@mui/material';

import type { ComparisonBase } from '@admin/reports/model';

/** Compare with «зазвичай» (the other stored months) or with the same month a year earlier. */
export function BaseToggle({
  onChange,
  value,
}: {
  value: ComparisonBase;
  onChange: (value: ComparisonBase) => void;
}) {
  return (
    <ToggleButtonGroup
      aria-label="З чим порівнювати"
      exclusive
      onChange={(_event, next: ComparisonBase | null) => next && onChange(next)}
      size="small"
      value={value}
    >
      <ToggleButton value="usual">Зі звичайним</ToggleButton>
      <ToggleButton value="lastYear">З минулим роком</ToggleButton>
    </ToggleButtonGroup>
  );
}
