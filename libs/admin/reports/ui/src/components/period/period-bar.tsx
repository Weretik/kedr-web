import {
  changePeriodKind,
  changePeriodMonth,
  changePeriodRange,
  changePeriodYear,
  periodMonthOptions,
} from '@admin/reports/model';

import { MonthSelect } from './month-select';
import { PeriodKindToggle } from './period-kind-toggle';
import { PeriodPlate } from './period-plate';
import { RangeSelects } from './range-selects';
import { YearSelect } from './year-select';
import { ReportToolbar } from '../toolbar/report-toolbar';

import type { PeriodKind, PeriodMonthOption, SalesPeriod } from '@admin/reports/model';
import type { ReactNode } from 'react';

interface PeriodBarProps {
  /** The stored months (`useGetSalesMonthsQuery`), oldest first. */
  months: readonly PeriodMonthOption[];
  period: SalesPeriod;
  onChange: (period: SalesPeriod) => void;
  /** From the answer's `period.hasLastYear`; the plate says when last year is missing. */
  hasLastYear?: boolean;
  /** The page's own controls after the period: «Товари | Покупці», search, «Ще». */
  children?: ReactNode;
  /** Set where «За місяць» and «За рік» are two views of one page («Огляд продажів»). */
  onKindChange?: (kind: PeriodKind) => void;
  /** A switch between two views of the page («ABC | Товари: …»), the first control of the panel. */
  lead?: ReactNode;
}

/**
 * One period bar on every period page (spec admin/reports/002 R-18): «За місяць | За рік», then
 * «Місяць» + «Рік» or «Рік» + «Від»–«До», the page's own controls, and the green plate saying what
 * is compared — every control of the page in one panel (owner 2026-12-17).
 */
export function PeriodBar(props: PeriodBarProps) {
  const { children, hasLastYear, lead, months, onChange, period } = props;
  const year = (value: number) => onChange(changePeriodYear(period, value, months));
  const kind = (value: PeriodKind) =>
    props.onKindChange
      ? props.onKindChange(value)
      : onChange(changePeriodKind(period, value, months));

  return (
    <ReportToolbar plate={<PeriodPlate hasLastYear={hasLastYear} period={period} />}>
      {lead}
      <PeriodKindToggle onChange={kind} value={period.kind} />
      {period.kind === 'month' ? (
        <>
          <MonthSelect
            label="Місяць"
            onChange={(month) => onChange(changePeriodMonth(period, month))}
            options={periodMonthOptions(months, period.year).to}
            value={period.to}
          />
          <YearSelect months={months} onChange={year} value={period.year} />
        </>
      ) : (
        <>
          <YearSelect months={months} onChange={year} value={period.year} />
          <RangeSelects
            from={period.from}
            months={months}
            onChange={(from, to) => onChange(changePeriodRange(period, from, to))}
            to={period.to}
            year={period.year}
          />
        </>
      )}
      {children}
    </ReportToolbar>
  );
}
