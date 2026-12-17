import { StockMonthBar } from '@admin/reports/ui';
import { MenuItem, TextField } from '@mui/material';

import type { PeriodMonthOption } from '@admin/reports/model';

interface StockFiltersProps {
  months: readonly PeriodMonthOption[];
  month: string;
  onMonthChange: (month: string) => void;
  /** Without these a page has only the month («Склад: підсумок», «Оборотність»). */
  groups?: readonly string[];
  group?: string;
  onGroupChange?: (group: string) => void;
  search?: string;
  onSearchChange?: (search: string) => void;
}

/** The month, then «Група» and «Пошук товару або коду» of a «Склад» page (spec R-26). */
export function StockFilters(props: StockFiltersProps) {
  const { groups, onGroupChange, onSearchChange } = props;
  return (
    <StockMonthBar month={props.month} months={props.months} onChange={props.onMonthChange}>
      {groups && onGroupChange ? (
        <TextField
          label="Група"
          onChange={(event) => onGroupChange(event.target.value)}
          select
          size="small"
          sx={{ minWidth: 220 }}
          value={props.group ?? ''}
        >
          <MenuItem value="">Усі групи</MenuItem>
          {groups.map((group) => (
            <MenuItem key={group} value={group}>
              {group.replace(/^KEDR /, '')}
            </MenuItem>
          ))}
        </TextField>
      ) : null}
      {onSearchChange ? (
        <TextField
          label="Пошук товару або коду"
          onChange={(event) => onSearchChange(event.target.value)}
          size="small"
          sx={{ flex: 1, minWidth: 220 }}
          value={props.search ?? ''}
        />
      ) : null}
    </StockMonthBar>
  );
}
