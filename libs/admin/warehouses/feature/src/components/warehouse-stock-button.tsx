import { useGetProductWarehouseStocksQuery } from '@admin/warehouses/data-access';
import { formatQuantity } from '@admin/warehouses/model';
import { StockLineList } from '@admin/warehouses/ui';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import { Button, Popover, Typography } from '@mui/material';
import { useId, useState } from 'react';

import { WarehouseStockContent } from './warehouse-stock-content';

/** The body asks the server only while the popover is open. */
function WarehouseStockPopoverBody({ productId }: { productId: number }) {
  const query = useGetProductWarehouseStocksQuery([productId]);
  return (
    <WarehouseStockContent query={query}>
      {(warehouses) => <StockLineList warehouses={warehouses} />}
    </WarehouseStockContent>
  );
}

interface WarehouseStockButtonProps {
  productId: number;
  productName: string;
  /** The total stock the list already shows. */
  stock: number;
}

/** The total stock in the product list; a click shows in which warehouses it is. */
export function WarehouseStockButton({ productId, productName, stock }: WarehouseStockButtonProps) {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const titleId = useId();
  return (
    <>
      <Button
        aria-expanded={Boolean(anchor)}
        aria-haspopup="dialog"
        aria-label={`Залишок ${formatQuantity(stock)}, по складах: ${productName}`}
        color="inherit"
        endIcon={<KeyboardArrowDownIcon />}
        onClick={(event) => setAnchor(event.currentTarget)}
        size="small"
        sx={{ fontVariantNumeric: 'tabular-nums', fontWeight: 700, minWidth: 0 }}
      >
        {formatQuantity(stock)}
      </Button>
      <Popover
        anchorEl={anchor}
        anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
        onClose={() => setAnchor(null)}
        open={Boolean(anchor)}
        slotProps={{
          paper: {
            'aria-labelledby': titleId,
            role: 'dialog',
            sx: { maxWidth: '90vw', mt: 0.5, p: 2, width: 300 },
          },
        }}
        transformOrigin={{ horizontal: 'right', vertical: 'top' }}
      >
        <Typography id={titleId} sx={{ mb: 0.5 }} variant="subtitle2">
          Залишок по складах
        </Typography>
        <WarehouseStockPopoverBody productId={productId} />
      </Popover>
    </>
  );
}
