import { formatMonthTitle, monthInYear, storedYears } from '@admin/reports/model';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import { IconButton, MenuItem, Stack, TextField } from '@mui/material';

import type { SalesMonth } from '@admin/reports/model';

interface MonthPickerProps {
  months: readonly SalesMonth[];
  month: string;
  onChange: (value: string) => void;
}

/**
 * The year apart from the month (owner 2026-12-17): the month list holds only that year's months,
 * the running one marked «неповний»; the arrows step through every stored month.
 */
export function MonthPicker({ month, months, onChange }: MonthPickerProps) {
  const index = months.findIndex((item) => item.month === month);
  const previous = index > 0 ? months[index - 1] : undefined;
  const next = index >= 0 && index < months.length - 1 ? months[index + 1] : undefined;
  const years = storedYears(months.map((item) => item.month));
  const year = index >= 0 ? Number(month.slice(0, 4)) : '';
  const ofYear = months.filter((item) => item.month.startsWith(`${year}-`)).reverse();

  return (
    <Stack direction="row" spacing={0.5} sx={{ alignItems: 'center' }}>
      <IconButton
        aria-label="Попередній місяць"
        disabled={!previous}
        onClick={() => previous && onChange(previous.month)}
      >
        <ChevronLeftIcon />
      </IconButton>
      <TextField
        label="Рік"
        onChange={(event) => onChange(monthInYear(months, Number(event.target.value), month))}
        select
        size="small"
        sx={{ minWidth: 96 }}
        value={year}
      >
        {years.map((item) => (
          <MenuItem key={item} value={item}>
            {item}
          </MenuItem>
        ))}
      </TextField>
      <TextField
        label="Місяць"
        onChange={(event) => onChange(event.target.value)}
        select
        size="small"
        sx={{ minWidth: 170 }}
        value={index >= 0 ? month : ''}
      >
        {ofYear.map((item) => (
          <MenuItem key={item.month} value={item.month}>
            {formatMonthTitle(item.month)}
            {item.isWholeMonth ? '' : ' (неповний)'}
          </MenuItem>
        ))}
      </TextField>
      <IconButton
        aria-label="Наступний місяць"
        disabled={!next}
        onClick={() => next && onChange(next.month)}
      >
        <ChevronRightIcon />
      </IconButton>
    </Stack>
  );
}
