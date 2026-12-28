import { useGetStockGroupsQuery, useGetStockMonthsQuery } from '@admin/reports/data-access';
import { readStockMonth, stockMonthOptions } from '@admin/reports/model';
import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';

const today = () => new Date().toISOString().slice(0, 10);

/** What to do when no movement month is stored yet. */
export const noStockMonthsText =
  'Ще немає руху товарів. Завантажте файл у «Дані → Завантаження» → «Рух товарів».';

/**
 * The month of a «Склад» page in the address (spec admin/reports/003 R-26): `month`, else the
 * newest whole month of the current year; the list of groups for the filter. `link` keeps the
 * month when another «Склад» page opens.
 */
export function useStockMonth() {
  const months = useGetStockMonthsQuery(undefined, { refetchOnMountOrArgChange: 60 });
  const groups = useGetStockGroupsQuery();
  const [params, setParams] = useSearchParams();
  const options = useMemo(() => stockMonthOptions(months.data ?? []), [months.data]);
  const month = options.length ? readStockMonth(params.get('month'), options, today()) : null;

  const setMonth = (next: string) =>
    setParams(
      (current) => {
        const address = new URLSearchParams(current);
        address.set('month', next);
        return address;
      },
      { replace: true },
    );

  return {
    months: options,
    stockMonths: months.data ?? [],
    month,
    setMonth,
    groups: groups.data ?? [],
    monthsError: months.isError,
    refetchMonths: () => void months.refetch(),
    noMonths: !months.isLoading && !months.isError && options.length === 0,
    link: (path: string, extra: Record<string, string> = {}) =>
      `${path}?${new URLSearchParams({ ...(month ? { month } : {}), ...extra }).toString()}`,
  };
}
