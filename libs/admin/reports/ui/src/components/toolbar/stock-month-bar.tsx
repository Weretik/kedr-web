import { changeStockYear, periodMonthOptions, stockPlate } from '@admin/reports/model';

import { ReportToolbar } from './report-toolbar';
import { MonthSelect } from '../period/month-select';
import { PeriodPlate } from '../period/period-plate';
import { YearSelect } from '../period/year-select';

import type { PeriodMonthOption } from '@admin/reports/model';
import type { ReactNode } from 'react';

interface StockMonthBarProps {
  /** The stored movement months, oldest first. */
  months: readonly PeriodMonthOption[];
  month: string;
  onChange: (month: string) => void;
  /** The page's own controls after the month, in the panel order: group or mode → search → «Ще». */
  children?: ReactNode;
}

/**
 * The panel of a «Склад» page (spec admin/reports/003 R-26): «Місяць» + «Рік», a running month
 * «(неповний)», the page's controls, and the plate «На кінець листопада 2026 · грудень ще не
 * повний» — the same `ReportToolbar` as the «Аналіз» pages (owner 2026-12-17).
 */
export function StockMonthBar({ children, month, months, onChange }: StockMonthBarProps) {
  const year = Number(month.slice(0, 4));

  return (
    <ReportToolbar plate={<PeriodPlate text={stockPlate(month, months)} />}>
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
