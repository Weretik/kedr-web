import { priceAdjustmentTone } from '@admin/orders/model';
import { formatMoney } from '@admin/shared/money';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutlineOutlined';
import { alpha, IconButton, TableCell, TableRow, Tooltip, Typography } from '@mui/material';

import { OrderLineQuantity } from './order-line-quantity';
import { PriceAdjustmentField } from './price-adjustment-field';

import type { LinePricing } from '@admin/orders/model';

interface Props {
  line: LinePricing;
  disabled?: boolean;
  onQuantity: (quantity: number) => void;
  onAdjustment: (value: number) => void;
  onRemove: () => void;
}
const numeric = { fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap' } as const;

export function OrderLineRow({ line, disabled, onQuantity, onAdjustment, onRemove }: Props) {
  const tone = priceAdjustmentTone(line.priceAdjustment);
  const money = (value: number | null) =>
    value === null || line.currency === null ? '—' : formatMoney(value, line.currency);
  const problem = Boolean(line.issue) || line.noPrice;
  return (
    <TableRow
      sx={
        problem
          ? (theme) => ({
              bgcolor: theme.vars
                ? `rgba(${theme.vars.palette.error.mainChannel} / 0.06)`
                : alpha(theme.palette.error.main, 0.06),
            })
          : undefined
      }
    >
      <TableCell>{line.productName}</TableCell>
      <TableCell align="right" sx={numeric}>
        {line.stock ?? '—'}
      </TableCell>
      <TableCell>
        <OrderLineQuantity
          disabled={disabled}
          onQuantity={onQuantity}
          productId={line.productId}
          quantity={line.quantity}
          stock={line.stock}
        />
      </TableCell>
      <TableCell align="right" sx={numeric}>
        {line.noPrice ? (
          <Typography color="error.main" component="span" variant="body2">
            Немає ціни
          </Typography>
        ) : (
          money(line.baseUnitPrice)
        )}
        {tone !== 'none' && line.unitPrice !== null && (
          <Typography
            color={tone === 'discount' ? 'error.main' : 'success.main'}
            component="div"
            sx={numeric}
            variant="caption"
          >
            {money(line.unitPrice)} за шт.
          </Typography>
        )}
      </TableCell>
      <TableCell align="right">
        <PriceAdjustmentField
          currency={line.currency}
          disabled={disabled}
          issue={line.issue}
          onChange={onAdjustment}
          productId={line.productId}
          value={line.priceAdjustment}
        />
      </TableCell>
      <TableCell align="right" sx={numeric}>
        {money(line.lineAmount)}
      </TableCell>
      <TableCell align="right">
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
