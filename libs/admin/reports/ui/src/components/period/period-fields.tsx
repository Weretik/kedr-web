import { monthOptionLabel, periodMonthOptions, periodYears } from '@admin/reports/model';
import { MenuItem, TextField } from '@mui/material';

import type { PeriodMonthOption } from '@admin/reports/model';

interface MonthSelectProps {
  label: string;
  value: string;
  options: readonly PeriodMonthOption[];
  onChange: (month: string) => void;
}

function MonthSelect({ label, onChange, options, value }: MonthSelectProps) {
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

interface YearSelectProps {
  months: readonly PeriodMonthOption[];
  value: number;
  onChange: (year: number) => void;
}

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

interface RangeSelectsProps {
  months: readonly PeriodMonthOption[];
  year: number;
  from: string;
  to: string;
  onChange: (from: string, to: string) => void;
}

/** «Місяці» of a year: from (every month since January) and to (the stored months). */
export function RangeSelects({ from, months, onChange, to, year }: RangeSelectsProps) {
  const options = periodMonthOptions(months, year);
  return (
    <>
      <MonthSelect
        label="Від"
        onChange={(month) => onChange(month, to)}
        options={options.from}
        value={from}
      />
      <MonthSelect
        label="До"
        onChange={(month) => onChange(from, month)}
        options={options.to}
        value={to}
      />
    </>
  );
}

interface MonthOfYearSelectProps {
  months: readonly PeriodMonthOption[];
  year: number;
  value: string;
  onChange: (month: string) => void;
}

export function MonthOfYearSelect({ months, onChange, value, year }: MonthOfYearSelectProps) {
  return (
    <MonthSelect
      label="Місяць"
      onChange={onChange}
      options={periodMonthOptions(months, year).to}
      value={value}
    />
  );
}
