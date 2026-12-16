import { MenuItem, TextField } from '@mui/material';

import type { ComparisonBase } from '@admin/reports/model';

/** Compare with «зазвичай» (the other stored months) or with the same month a year earlier. */
export function BaseSelect({
  onChange,
  value,
}: {
  value: ComparisonBase;
  onChange: (value: ComparisonBase) => void;
}) {
  return (
    <TextField
      label="Порівнювати з"
      onChange={(event) => onChange(event.target.value as ComparisonBase)}
      select
      size="small"
      sx={{ minWidth: 200 }}
      value={value}
    >
      <MenuItem value="usual">Звичайним місяцем</MenuItem>
      <MenuItem value="lastYear">Минулим роком</MenuItem>
    </TextField>
  );
}
