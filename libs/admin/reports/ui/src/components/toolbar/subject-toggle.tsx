import { ToggleButton, ToggleButtonGroup } from '@mui/material';

import type { DeviationSubject } from '@admin/reports/model';

interface SubjectToggleProps {
  value: DeviationSubject;
  onChange: (value: DeviationSubject) => void;
}

/** «Товари | Покупці» in the report panel. */
export function SubjectToggle({ onChange, value }: SubjectToggleProps) {
  return (
    <ToggleButtonGroup
      aria-label="Товари або покупці"
      exclusive
      onChange={(_event, next: DeviationSubject | null) => next && onChange(next)}
      size="small"
      value={value}
    >
      <ToggleButton value="products">Товари</ToggleButton>
      <ToggleButton value="buyers">Покупці</ToggleButton>
    </ToggleButtonGroup>
  );
}
