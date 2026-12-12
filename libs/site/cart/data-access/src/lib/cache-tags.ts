/** Catalog cache tags the calculator reads share with the catalog pages; a catalog import revalidates them all. */
export const CALCULATOR_CACHE_TAGS = {
  all: 'catalog',
  products: 'catalog:products',
} as const;
