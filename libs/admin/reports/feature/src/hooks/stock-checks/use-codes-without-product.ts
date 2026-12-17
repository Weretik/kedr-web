import { useGetCodesWithoutProductQuery } from '@admin/reports/data-access';

import { useInsightPaging } from '../page-state/use-insight-paging';

/** «Коди без товару» of «Зіставлення» (spec admin/reports/003 R-37): newest first, searchable. */
export function useCodesWithoutProduct(skip = false) {
  const paging = useInsightPaging();
  const query = useGetCodesWithoutProductQuery(
    { search: paging.delayedSearch, page: paging.page, pageSize: paging.pageSize },
    { skip },
  );
  return { ...paging, query };
}
