import { useGetSalesBuyersQuery, useGetSalesByMonthQuery } from '@admin/reports/data-access';
import {
  insightDefaultPageSize,
  monthOf,
  monthsOfYear,
  storedYears,
  yearCompare,
} from '@admin/reports/model';
import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';

import { useReportParams } from './use-report-params';
import { useDelayedValue } from '../page-state/use-delayed-value';

import type { SalesBuyer } from '@admin/reports/model';

/**
 * «Продажі по місяцях»: year and measure in the address, the product search (prefilled from
 * `?product=`), the buyer filter, the page and the rows per page.
 */
export function useSalesByMonth() {
  const [params] = useSearchParams();
  const report = useReportParams();
  // «Усі продажі товару» in the panel «Графік» opens this page with ?product=.
  const [product, setProduct] = useState(() => params.get('product') ?? '');
  const [buyer, setBuyer] = useState<SalesBuyer | null>(null);
  const [buyerSearch, setBuyerSearch] = useState('');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState<number>(insightDefaultPageSize);
  const delayedProduct = useDelayedValue(product);
  const delayedBuyerSearch = useDelayedValue(buyerSearch);

  const sales = useGetSalesByMonthQuery({
    product: delayedProduct,
    buyerKey: buyer?.key ?? '',
    page,
    pageSize,
  });
  const buyers = useGetSalesBuyersQuery(delayedBuyerSearch);
  const stored = sales.data?.months ?? [];
  const years = storedYears(stored);
  const year = years.includes(Number(report.year)) ? Number(report.year) : (years[0] ?? 0);
  const restart =
    <T>(apply: (value: T) => void) =>
    (value: T) => {
      apply(value);
      setPage(1);
    };

  return {
    years,
    year,
    setYear: (value: number) => report.setYear(value === years[0] ? '' : String(value)),
    measure: report.measure,
    setMeasure: report.setMeasure,
    yearMonths: monthsOfYear(stored, year),
    chart: yearCompare(
      stored,
      sales.data?.monthTotals ?? [],
      year,
      report.measure,
      monthOf(new Date()),
    ),
    product,
    changeProduct: restart(setProduct),
    buyer,
    changeBuyer: restart(setBuyer),
    buyerSearch,
    setBuyerSearch,
    buyerOptions: buyers.data ?? [],
    buyersLoading: buyers.isFetching,
    page,
    setPage,
    pageSize,
    changePageSize: restart(setPageSize),
    sales,
  };
}
