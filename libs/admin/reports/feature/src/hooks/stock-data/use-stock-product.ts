import { useGetStockProductQuery } from '@admin/reports/data-access';

/**
 * The block «Склад» of one product (spec admin/reports/003 R-34): at the end of the chosen month,
 * or of the newest stored month when the page has none (the product card).
 */
export function useStockProduct(code: string | null, month?: string | null) {
  const query = useGetStockProductQuery(
    { code: code ?? '', ...(month ? { month } : {}) },
    { skip: !code },
  );
  return query;
}
