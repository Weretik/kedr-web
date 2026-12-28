import { lineErrors } from '@admin/orders/model';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutlineOutlined';
import { alpha, IconButton, TableCell, TableRow, Tooltip } from '@mui/material';
import { useState } from 'react';

import { orderLineColumnCount } from './order-lines-table-head';
import { lineErrorsId, OrderLineErrors } from '../fields/order-line-errors';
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

/** Variant A: the product takes the free width; numbers sit in narrow columns. */
export function OrderLineRow({
  line,
  warehouses = [],
  disabled,
  onQuantity,
  onAdjustment,
  onRemove,
}: OrderLineActions) {
  const [typingError, setTypingError] = useState('');
  const errors = lineErrors(line, typingError);
  const failed = errors.length > 0;
  const tint =
    failed || line.noPrice ? (theme: Theme) => ({ bgcolor: problemBackground(theme) }) : undefined;
  const row = (
    <TableRow
      // The messages below belong to this line, so no divider between them.
      sx={[tint ?? {}, failed && { '& > td': { borderBottom: 0 } }]}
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
          errorsId={lineErrorsId(line.productId)}
          invalid={Boolean(line.issue)}
          onTypingError={setTypingError}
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
  return (
    <>
      {row}
      {failed && (
        <TableRow sx={tint}>
          <TableCell
            colSpan={orderLineColumnCount}
            // Lines up with the product name: the table gives its last cell a narrow padding.
            sx={{ pt: 0, '&&&': { px: 2 } }}
          >
            <OrderLineErrors errors={errors} productId={line.productId} />
          </TableCell>
        </TableRow>
      )}
    </>
  );
}
