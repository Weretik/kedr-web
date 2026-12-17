import { periodYears } from '@admin/reports/model';
import { MenuItem, TextField } from '@mui/material';

import type { PeriodMonthOption } from '@admin/reports/model';

interface YearSelectProps {
  months: readonly PeriodMonthOption[];
  value: number;
  onChange: (year: number) => void;
}

/** «Рік»: the years with stored months, newest first. */
export function YearSelect({ months, onChange, value }: YearSelectProps) {
  return (
    <TextField
      label="Рік"
      onChange={(event) => onChange(Number(event.target.value))}
      select
      size="small"
      sx={{ minWidth: 112 }}
      value={value}
    >
      {periodYears(months).map((year) => (
        <MenuItem key={year} value={year}>
          {year}
        </MenuItem>
      ))}
    </TextField>
  );
}
