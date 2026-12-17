import { ProductStockView } from '@admin/reports/ui';
import { Alert } from '@mui/material';

import { useStockProduct } from '../../hooks/stock-data/use-stock-product';

/**
 * The block «Склад» of «Каталог → Товар» (spec admin/reports/003 R-34): the product id is its 1C
 * code. A product without movement shows nothing; another error says so in one line.
 */
export function ProductStockBlock({ productId }: { productId: number }) {
  const query = useStockProduct(String(productId));
  const error = query.error as { code?: string; status?: number } | undefined;
  if (error?.code === 'NotFound' || error?.status === 404) return null;
  if (query.isError) return <Alert severity="warning">Не вдалося завантажити склад товару.</Alert>;
  if (!query.data) return null;
  return <ProductStockView product={query.data} />;
}
