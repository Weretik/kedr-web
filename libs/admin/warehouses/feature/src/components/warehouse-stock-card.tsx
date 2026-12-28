import { OneCSyncNote, SectionCard } from '@admin/shared/ui';
import { useGetProductWarehouseStocksQuery } from '@admin/warehouses/data-access';
import { StockBars } from '@admin/warehouses/ui';

import { WarehouseStockContent } from './warehouse-stock-content';

/** «Залишок по складах» of the product card: only the warehouses that hold the product. */
export function WarehouseStockCard({ productId }: { productId: number }) {
  const query = useGetProductWarehouseStocksQuery([productId]);
  return (
    <SectionCard
      action={query.data?.syncedAt ? <OneCSyncNote syncedAt={query.data.syncedAt} /> : undefined}
      title="Залишок по складах"
    >
      <WarehouseStockContent query={query}>
        {(warehouses) => <StockBars warehouses={warehouses} />}
      </WarehouseStockContent>
    </SectionCard>
  );
}
