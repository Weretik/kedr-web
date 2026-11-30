import { priceLine } from '@admin/orders/model';
import { useGetAllAdminProductsQuery } from '@admin/products/data-access';
import { useMemo } from 'react';

import { useCustomerPrices } from './use-customer-prices';

import type { CatalogLineInfo, OrderInputLine, OrderQuote } from '@admin/orders/model';

interface Input {
  customerId: string;
  lines: OrderInputLine[];
  quote: OrderQuote | null;
  previewQuote: OrderQuote | null;
}

/**
 * Price, currency, price type, and stock of every line: the quote first, then the customer's prices, then retail;
 * names, categories, and stock come from the catalog.
 */
export function useLinePricing({ customerId, lines, quote, previewQuote }: Input) {
  const customerPrices = useCustomerPrices(customerId, lines);
  const products = useGetAllAdminProductsQuery();
  const catalog = useMemo(
    () =>
      new Map<string, CatalogLineInfo>(
        (products.data ?? []).map((product) => [
          String(product.id),
          {
            productId: String(product.id),
            productName: product.nameUk || product.nameRu,
            unitPrice: product.price,
            stock: product.stock,
            categoryName: product.categoryName || null,
          },
        ]),
      ),
    [products.data],
  );
  const hasCustomer = Boolean(customerId);
  const pricing = useMemo(
    () =>
      lines.map((line) =>
        priceLine(line, { quote, previewQuote, customerPrices, hasCustomer, catalog }),
      ),
    [lines, quote, previewQuote, customerPrices, hasCustomer, catalog],
  );
  return { pricing, catalogFailed: products.isError };
}
