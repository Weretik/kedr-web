import { stockShortage } from '@admin/orders/model';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import { IconButton, Stack, TextField, Typography } from '@mui/material';

import { lineErrorsId } from './order-line-errors';

interface Props {
  productId: string;
  quantity: number;
  stock: number | null;
  disabled?: boolean;
  onQuantity: (quantity: number) => void;
}

/**
 * Compact −/+ and the quantity field with the stock under it («є 14»), red when the quantity is
 * above it; the full message is one of the line's errors.
 */
export function OrderLineQuantity({ productId, quantity, stock, disabled, onQuantity }: Props) {
  const shortage = stockShortage(stock, quantity);
  return (
    <Stack spacing={0.25}>
      <Stack direction="row" sx={{ alignItems: 'center' }}>
        <IconButton
          aria-label={`Зменшити кількість товару ${productId}`}
          disabled={disabled || quantity <= 1}
          onClick={() => onQuantity(quantity - 1)}
          size="small"
          sx={{ p: 0.25 }}
        >
          <RemoveIcon fontSize="small" />
        </IconButton>
        <TextField
          aria-label={`Кількість товару ${productId}`}
          disabled={disabled}
          error={Boolean(shortage)}
          slotProps={{
            htmlInput: {
              min: 1,
              max: 1000000,
              'aria-describedby': shortage ? lineErrorsId(productId) : undefined,
              style: { textAlign: 'center' },
            },
          }}
          onChange={(event) => onQuantity(Number(event.target.value))}
          size="small"
          sx={{
            width: 52,
            // No browser spinners: the −/+ buttons and the keyboard arrows do the same.
            '& input': { MozAppearance: 'textfield', px: 0.5 },
            '& input::-webkit-outer-spin-button, & input::-webkit-inner-spin-button': {
              WebkitAppearance: 'none',
              margin: 0,
            },
          }}
          type="number"
          value={quantity}
        />
        <IconButton
          aria-label={`Збільшити кількість товару ${productId}`}
          disabled={disabled || quantity >= 1_000_000}
          onClick={() => onQuantity(quantity + 1)}
          size="small"
          sx={{ p: 0.25 }}
        >
          <AddIcon fontSize="small" />
        </IconButton>
      </Stack>
      {stock !== null && (
        <Typography
          color={shortage ? 'error.main' : 'text.secondary'}
          sx={{ pl: 3, fontWeight: shortage ? 700 : undefined }}
          variant="caption"
        >
          є {stock}
        </Typography>
      )}
    </Stack>
  );
}
