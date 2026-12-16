import { formatSalesMonth } from '@admin/reports/model';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import { IconButton, MenuItem, Stack, TextField } from '@mui/material';

import type { SalesMonth } from '@admin/reports/model';

interface MonthPickerProps {
  months: readonly SalesMonth[];
  month: string;
  onChange: (value: string) => void;
}

/** The stored months, newest first, with arrows to the previous and the next one. */
export function MonthPicker({ month, months, onChange }: MonthPickerProps) {
  const index = months.findIndex((item) => item.month === month);
  const previous = index > 0 ? months[index - 1] : undefined;
  const next = index >= 0 && index < months.length - 1 ? months[index + 1] : undefined;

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
        label="Місяць"
        onChange={(event) => onChange(event.target.value)}
        select
        size="small"
        sx={{ minWidth: 200 }}
        value={index >= 0 ? month : ''}
      >
        {[...months].reverse().map((item) => (
          <MenuItem key={item.month} value={item.month}>
            {formatSalesMonth(item.month)}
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
