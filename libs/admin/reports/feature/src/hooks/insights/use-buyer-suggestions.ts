import { useGetBuyerSuggestionsQuery, useGetSalesBuyersQuery } from '@admin/reports/data-access';
import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';

import { useDelayedValue } from '../page-state/use-delayed-value';

import type { SalesBuyer } from '@admin/reports/model';

/**
 * «Що запропонувати» (spec R-23): the buyer key in the address (`buyer`), the buyer search; nothing
 * is asked until a buyer is chosen.
 */
export function useBuyerSuggestions() {
  const [params, setParams] = useSearchParams();
  const key = params.get('buyer') ?? '';
  const [search, setSearch] = useState('');
  const delayedSearch = useDelayedValue(search);
  const buyers = useGetSalesBuyersQuery(delayedSearch);
  const report = useGetBuyerSuggestionsQuery(key, { skip: !key });
  const options = buyers.data ?? [];
  // A link from another page brings only the key: the answer or the list gives the name.
  const name =
    (report.data?.key === key ? report.data.name : undefined) ??
    options.find((option) => option.key === key)?.name ??
    key;
  const buyer: SalesBuyer | null = key ? { key, name } : null;

  return {
    buyer,
    setBuyer: (value: SalesBuyer | null) =>
      setParams(
        (current) => {
          const values = new URLSearchParams(current);
          if (value) values.set('buyer', value.key);
          else values.delete('buyer');
          return values;
        },
        { replace: true },
      ),
    search,
    setSearch,
    options,
    buyersLoading: buyers.isFetching,
    report,
    /** The answer of the chosen buyer only, never the previous one while the next loads. */
    current: key && report.data?.key === key ? report.data : undefined,
  };
}
