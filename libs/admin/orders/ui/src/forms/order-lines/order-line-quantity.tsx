import { stockShortage } from '@admin/orders/model';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import { IconButton, Stack, TextField, Typography } from '@mui/material';

interface Props {
  productId: string;
  quantity: number;
  stock: number | null;
  disabled?: boolean;
  onQuantity: (quantity: number) => void;
}

/** −/+ and the quantity field; only a quantity above the stock gets a note («Є 18 шт., у замовленні 24»). */
export function OrderLineQuantity({ productId, quantity, stock, disabled, onQuantity }: Props) {
  const shortage = stockShortage(stock, quantity);
  return (
    <Stack spacing={0.25}>
      <Stack direction="row" spacing={0.5} sx={{ alignItems: 'center' }}>
        <IconButton
          aria-label={`Зменшити кількість товару ${productId}`}
          disabled={disabled || quantity <= 1}
          onClick={() => onQuantity(quantity - 1)}
          size="small"
        >
          <RemoveIcon fontSize="small" />
        </IconButton>
        <TextField
          aria-label={`Кількість товару ${productId}`}
          disabled={disabled}
          error={Boolean(shortage)}
          slotProps={{ htmlInput: { min: 1, max: 1000000 } }}
          onChange={(event) => onQuantity(Number(event.target.value))}
          size="small"
          sx={{ width: 82 }}
          type="number"
          value={quantity}
        />
        <IconButton
          aria-label={`Збільшити кількість товару ${productId}`}
          disabled={disabled || quantity >= 1_000_000}
          onClick={() => onQuantity(quantity + 1)}
          size="small"
        >
          <AddIcon fontSize="small" />
        </IconButton>
      </Stack>
      {shortage && (
        <Typography color="error.main" variant="caption">
          {shortage}
        </Typography>
      )}
    </Stack>
  );
}
