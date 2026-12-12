import type { components } from '@shared/api-contracts';

/** Provider-owned wire types of the public product list stay private to this data-access library. */
export type ApiProductListRow = components['schemas']['ProductListRowDto'];
export type ApiProductPage = Pick<
  components['schemas']['PagedResultOfListOfProductListRowDto'],
  'pagedInfo' | 'value'
>;
