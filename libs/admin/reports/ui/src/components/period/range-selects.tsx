import { periodMonthOptions } from '@admin/reports/model';

import { MonthSelect } from './month-select';

import type { PeriodMonthOption } from '@admin/reports/model';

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
