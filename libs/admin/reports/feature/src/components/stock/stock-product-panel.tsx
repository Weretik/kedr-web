import { ProductStockView } from '@admin/reports/ui';
import { AdminEditPanel } from '@admin/shared/ui';
import { Alert, Button, Link, Skeleton } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';

import { reportErrorMessage } from '../../errors/report-error-message';
import { useStockProduct } from '../../hooks/stock-data/use-stock-product';

interface StockProductPanelProps {
  /** The 1C code of the product; null closes the panel. */
  code: string | null;
  month: string | null;
  onClose: () => void;
}

/** The right panel «Склад» of a product from a «Склад» list (spec admin/reports/003 R-34). */
export function StockProductPanel({ code, month, onClose }: StockProductPanelProps) {
  const query = useStockProduct(code, month);
  const product = query.data && query.data.code === code ? query.data : null;
  return (
    <AdminEditPanel
      onClose={onClose}
      open={code !== null}
      subtitle={code ? `Код ${code}` : undefined}
      title={product?.name ?? 'Товар'}
    >
      {query.isError ? (
        <Alert action={<Button onClick={() => query.refetch()}>Повторити</Button>} severity="error">
          {reportErrorMessage(query.error, 'Цього коду немає в русі товарів.')}
        </Alert>
      ) : product ? (
        <ProductStockView
          action={
            <Link
              component={RouterLink}
              to={`/catalog?searchTerm=${encodeURIComponent(product.code)}`}
            >
              Картка товару
            </Link>
          }
          product={product}
        />
      ) : (
        <Skeleton height={420} variant="rounded" />
      )}
    </AdminEditPanel>
  );
}
