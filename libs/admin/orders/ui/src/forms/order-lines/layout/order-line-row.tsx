import DeleteOutlineIcon from '@mui/icons-material/DeleteOutlineOutlined';
import { alpha, IconButton, TableCell, TableRow, Tooltip } from '@mui/material';

import { OrderLineProduct } from '../fields/order-line-product';
import { OrderLineQuantity } from '../fields/order-line-quantity';
import { lineMoney, OrderLineUnitPrice } from '../fields/order-line-unit-price';
import { OrderLineWarehouses } from '../fields/order-line-warehouses';
import { PriceAdjustmentField } from '../fields/price-adjustment-field';

import type { LinePricing, LineWarehouse } from '@admin/orders/model';
import type { Theme } from '@mui/material';

export interface OrderLineActions {
  line: LinePricing;
  /** The warehouses that hold the product. */
  warehouses?: readonly LineWarehouse[];
  disabled?: boolean;
  onQuantity: (quantity: number) => void;
  onAdjustment: (value: number) => void;
  onRemove: () => void;
}

/** Light red background of a line that cannot be ordered as entered. */
export const problemBackground = (theme: Theme) =>
  theme.vars
    ? `rgba(${theme.vars.palette.error.mainChannel} / 0.06)`
    : alpha(theme.palette.error.main, 0.06);

export const isProblemLine = (line: LinePricing) => Boolean(line.issue) || line.noPrice;

/** Variant A: the product takes the free width; numbers sit in narrow columns. */
export function OrderLineRow({
  line,
  warehouses = [],
  disabled,
  onQuantity,
  onAdjustment,
  onRemove,
}: OrderLineActions) {
  return (
    <TableRow
      sx={isProblemLine(line) ? (theme) => ({ bgcolor: problemBackground(theme) }) : undefined}
    >
      <TableCell sx={{ verticalAlign: 'top' }}>
        <OrderLineProduct line={line} />
        <OrderLineWarehouses warehouses={warehouses} />
      </TableCell>
      <TableCell sx={{ verticalAlign: 'top' }}>
        <OrderLineQuantity
          disabled={disabled}
          onQuantity={onQuantity}
          productId={line.productId}
          quantity={line.quantity}
          stock={line.stock}
        />
      </TableCell>
      <TableCell align="right" sx={{ verticalAlign: 'top', pt: 2 }}>
        <OrderLineUnitPrice line={line} />
      </TableCell>
      <TableCell align="right" sx={{ verticalAlign: 'top' }}>
        <PriceAdjustmentField
          currency={line.currency}
          disabled={disabled}
          issue={line.issue}
          onChange={onAdjustment}
          productId={line.productId}
          value={line.priceAdjustment}
          width={76}
        />
      </TableCell>
      <TableCell
        align="right"
        sx={{
          fontVariantNumeric: 'tabular-nums',
          fontWeight: 600,
          pt: 2,
          verticalAlign: 'top',
          whiteSpace: 'nowrap',
        }}
      >
        {lineMoney(line, line.lineAmount)}
      </TableCell>
      <TableCell align="right" sx={{ px: 0.5, verticalAlign: 'top' }}>
        <Tooltip title="Видалити товар">
          <span>
            <IconButton
              aria-label={`Видалити товар ${line.productId}`}
              disabled={disabled}
              onClick={onRemove}
              size="small"
            >
              <DeleteOutlineIcon fontSize="small" />
            </IconButton>
          </span>
        </Tooltip>
      </TableCell>
    </TableRow>
  );
}
