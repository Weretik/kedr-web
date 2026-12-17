import { changeStockYear, periodMonthOptions, stockPlate } from '@admin/reports/model';
import { Stack } from '@mui/material';

import { MonthSelect } from './month-select';
import { PeriodPlate } from './period-plate';
import { YearSelect } from './year-select';

import type { PeriodMonthOption } from '@admin/reports/model';
import type { ReactNode } from 'react';

interface StockMonthBarProps {
  /** The stored movement months, oldest first. */
  months: readonly PeriodMonthOption[];
  month: string;
  onChange: (month: string) => void;
  /** Filters that follow the month: group, search. */
  children?: ReactNode;
}

/**
 * The month of a «Склад» page (spec admin/reports/003 R-26): «Місяць» + «Рік», a running month
 * «(неповний)», and the plate «На кінець листопада 2026 · грудень ще не повний».
 */
export function StockMonthBar({ children, month, months, onChange }: StockMonthBarProps) {
  const year = Number(month.slice(0, 4));

  return (
    <Stack
      direction={{ xs: 'column', md: 'row' }}
      spacing={1.5}
      sx={{ alignItems: { md: 'center' }, flexWrap: 'wrap', rowGap: 1.5 }}
      useFlexGap
    >
      <MonthSelect
        label="Місяць"
        onChange={onChange}
        options={periodMonthOptions(months, year).to}
        value={month}
      />
      <YearSelect
        months={months}
        onChange={(next) => onChange(changeStockYear(months, month, next))}
        value={year}
      />
      {children}
      <PeriodPlate text={stockPlate(month, months)} />
    </Stack>
  );
}
