import { ProductPricesCard } from '@admin/price-types/feature';
import { WarehouseStockCard } from '@admin/warehouses/feature';
import { Box } from '@mui/material';

/** App slot of the product card: where the product is, and beside it every price of it. */
export function ProductStockAndPrices({ productId }: { productId: number }) {
  return (
    <Box
      sx={{
        display: 'grid',
        gap: 3,
        gridTemplateColumns: { xs: 'minmax(0, 1fr)', lg: 'minmax(0, 2fr) minmax(0, 3fr)' },
      }}
    >
      <WarehouseStockCard productId={productId} />
      <ProductPricesCard productId={productId} />
    </Box>
  );
}
