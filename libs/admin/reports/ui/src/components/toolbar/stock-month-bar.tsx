import { changeStockYear, periodMonthOptions, stockNote } from '@admin/reports/model';

import { ReportToolbar } from './report-toolbar';
import { MonthSelect } from '../period/month-select';
import { YearSelect } from '../period/year-select';

import type { PeriodMonthOption } from '@admin/reports/model';
import type { ReactNode } from 'react';

interface StockMonthBarProps {
  /** The stored movement months, oldest first. */
  months: readonly PeriodMonthOption[];
  month: string;
  onChange: (month: string) => void;
  /** The page's own settings after the month: group, mode. */
  children?: ReactNode;
  /** The search box, shown on its own row under the panel. */
  search?: ReactNode;
}

/**
 * The panel of a «Склад» page (spec admin/reports/003 R-26): «Місяць» + «Рік» and the page's
 * settings; a note only for a running month (owner 2026-12-17: no plate repeating the month).
 */
export function StockMonthBar({ children, month, months, onChange, search }: StockMonthBarProps) {
  const year = Number(month.slice(0, 4));

  return (
    <ReportToolbar note={stockNote(month, months)} search={search}>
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
    </ReportToolbar>
  );
}
