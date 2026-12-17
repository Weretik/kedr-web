import {
  changePeriodKind,
  changePeriodMonth,
  changePeriodRange,
  changePeriodYear,
} from '@admin/reports/model';
import { Stack, ToggleButton, ToggleButtonGroup } from '@mui/material';

import { MonthOfYearSelect, RangeSelects, YearSelect } from './period-fields';
import { PeriodPlate } from './period-plate';

import type { PeriodKind, PeriodMonthOption, SalesPeriod } from '@admin/reports/model';

interface PeriodBarProps {
  /** The stored months (`useGetSalesMonthsQuery`), oldest first. */
  months: readonly PeriodMonthOption[];
  period: SalesPeriod;
  onChange: (period: SalesPeriod) => void;
  /** From the answer's `period.hasLastYear`; the plate says when last year is missing. */
  hasLastYear?: boolean;
}

/**
 * One period bar on every period page (spec admin/reports/002 R-18): «За місяць | За рік», then
 * «Місяць» + «Рік» or «Рік» + «Від»–«До», and the green plate saying what is compared.
 */
export function PeriodBar({ hasLastYear, months, onChange, period }: PeriodBarProps) {
  const year = (value: number) => onChange(changePeriodYear(period, value, months));

  return (
    <Stack
      direction={{ xs: 'column', md: 'row' }}
      spacing={1.5}
      sx={{ alignItems: { md: 'center' }, flexWrap: 'wrap', rowGap: 1.5 }}
      useFlexGap
    >
      <ToggleButtonGroup
        aria-label="Період"
        exclusive
        onChange={(_event, value: PeriodKind | null) =>
          value && onChange(changePeriodKind(period, value, months))
        }
        size="small"
        value={period.kind}
      >
        <ToggleButton value="month">За місяць</ToggleButton>
        <ToggleButton value="year">За рік</ToggleButton>
      </ToggleButtonGroup>
      {period.kind === 'month' ? (
        <>
          <MonthOfYearSelect
            months={months}
            onChange={(month) => onChange(changePeriodMonth(period, month))}
            value={period.to}
            year={period.year}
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
      <PeriodPlate hasLastYear={hasLastYear} period={period} />
    </Stack>
  );
}
