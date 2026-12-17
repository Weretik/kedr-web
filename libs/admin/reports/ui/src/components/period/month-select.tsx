import { monthOptionLabel } from '@admin/reports/model';
import { MenuItem, TextField } from '@mui/material';

import type { PeriodMonthOption } from '@admin/reports/model';

interface MonthSelectProps {
  label: string;
  value: string;
  options: readonly PeriodMonthOption[];
  onChange: (month: string) => void;
}

/** A month select whose options name a running month «(неповний)». */
export function MonthSelect({ label, onChange, options, value }: MonthSelectProps) {
  const known = options.some((item) => item.month === value);
  return (
    <TextField
      label={label}
      onChange={(event) => onChange(event.target.value)}
      select
      size="small"
      sx={{ minWidth: 168 }}
      value={known ? value : ''}
    >
      {options.map((item) => (
        <MenuItem key={item.month} value={item.month}>
          {monthOptionLabel(item)}
        </MenuItem>
      ))}
    </TextField>
  );
}
