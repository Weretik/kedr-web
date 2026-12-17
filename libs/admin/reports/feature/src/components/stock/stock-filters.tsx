import { SearchField, StockMonthBar } from '@admin/reports/ui';

import { GroupSelect } from './group-select';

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

/** One panel of a «Склад» page (spec R-26): the month → «Група»; «Пошук» (name or code) under it. */
export function StockFilters(props: StockFiltersProps) {
  const { groups, onGroupChange, onSearchChange } = props;
  return (
    <StockMonthBar
      month={props.month}
      months={props.months}
      onChange={props.onMonthChange}
      search={
        onSearchChange ? (
          <SearchField onChange={onSearchChange} value={props.search ?? ''} />
        ) : undefined
      }
    >
      {groups && onGroupChange ? (
        <GroupSelect groups={groups} onChange={onGroupChange} value={props.group ?? ''} />
      ) : null}
    </StockMonthBar>
  );
}
