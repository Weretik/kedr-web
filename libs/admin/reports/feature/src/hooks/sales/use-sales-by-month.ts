import { useGetSalesBuyersQuery, useGetSalesByMonthQuery } from '@admin/reports/data-access';
import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';

import { useDelayedValue } from './use-delayed-value';

import type { SalesBuyer } from '@admin/reports/model';

export const salesPageSize = 50;

/** «Продажі по місяцях»: the product search (prefilled from the address), the buyer filter and the page. */
export function useSalesByMonth() {
  const [params] = useSearchParams();
  // «Усі продажі товару» in the panel «Графік» opens this page with ?product=.
  const [product, setProduct] = useState(() => params.get('product') ?? '');
  const [buyer, setBuyer] = useState<SalesBuyer | null>(null);
  const [buyerSearch, setBuyerSearch] = useState('');
  const [page, setPage] = useState(1);
  const delayedProduct = useDelayedValue(product);
  const delayedBuyerSearch = useDelayedValue(buyerSearch);

  const sales = useGetSalesByMonthQuery({
    product: delayedProduct,
    buyerKey: buyer?.key ?? '',
    page,
    pageSize: salesPageSize,
  });
  const buyers = useGetSalesBuyersQuery(delayedBuyerSearch);

  return {
    product,
    changeProduct: (value: string) => {
      setProduct(value);
      setPage(1);
    },
    buyer,
    changeBuyer: (value: SalesBuyer | null) => {
      setBuyer(value);
      setPage(1);
    },
    buyerSearch,
    setBuyerSearch,
    buyerOptions: buyers.data ?? [],
    buyersLoading: buyers.isFetching,
    page,
    setPage,
    sales,
  };
}
