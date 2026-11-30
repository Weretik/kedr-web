import type { ProductsListSort } from './products-list-query';

/** «Без фото» and «На сайті без фото»: search, category, stock and the «Статус» flags (no price). */
export interface MissingPhotoQuery {
  searchTerm?: string;
  hasStock?: boolean;
  inStock?: boolean;
  isSale?: boolean;
  isNew?: boolean;
  /** Set by «На сайті без фото»: only products published on the site. */
  exportToSite?: boolean;
  categoryId?: number;
  sort: ProductsListSort;
  page: number;
  pageSize: number;
}
