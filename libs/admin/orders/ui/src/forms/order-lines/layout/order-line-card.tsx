import { lineErrors } from '@admin/orders/model';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutlineOutlined';
import { Box, IconButton, Paper, Stack, Typography } from '@mui/material';
import { useState } from 'react';

import { problemBackground } from './order-line-row';
import { lineErrorsId, OrderLineErrors } from '../fields/order-line-errors';
import { OrderLineProduct } from '../fields/order-line-product';
import { OrderLineQuantity } from '../fields/order-line-quantity';
import { lineMoney, OrderLineUnitPrice } from '../fields/order-line-unit-price';
import { OrderLineWarehouses } from '../fields/order-line-warehouses';
import { PriceAdjustmentField } from '../fields/price-adjustment-field';

import type { OrderLineActions } from './order-line-row';
import type { ReactNode } from 'react';

function Cell({ label, children }: { label: string; children: ReactNode }) {
  return (
    <Stack spacing={0.5} sx={{ minWidth: 0 }}>
      <Typography color="text.secondary" variant="caption">
        {label}
      </Typography>
      <Box sx={{ fontVariantNumeric: 'tabular-nums' }}>{children}</Box>
    </Stack>
  );
}

/**
 * Variant B for narrow screens: the name over the whole card, then labelled numbers that wrap into
 * two columns on a phone.
 */
export function OrderLineCard({
  line,
  warehouses = [],
  disabled,
  onQuantity,
  onAdjustment,
  onRemove,
}: OrderLineActions) {
  const [typingError, setTypingError] = useState('');
  const errors = lineErrors(line, typingError);
  const problem = errors.length > 0 || line.noPrice;
  return (
    <Paper
      component="li"
      sx={(theme) => ({
        borderColor: problem ? 'error.main' : 'divider',
        bgcolor: problem ? problemBackground(theme) : undefined,
        listStyle: 'none',
        p: 1.5,
      })}
      variant="outlined"
    >
      <Stack direction="row" spacing={1} sx={{ alignItems: 'flex-start' }}>
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <OrderLineProduct line={line} />
          <OrderLineWarehouses warehouses={warehouses} />
        </Box>
        <IconButton
          aria-label={`Видалити товар ${line.productId}`}
          disabled={disabled}
          onClick={onRemove}
          size="small"
        >
          <DeleteOutlineIcon fontSize="small" />
        </IconButton>
      </Stack>
      <Box
        sx={{
          display: 'grid',
          gap: 1.5,
          gridTemplateColumns: 'repeat(auto-fill, minmax(132px, 1fr))',
          mt: 1.5,
        }}
      >
        <Cell label="Кількість">
          <OrderLineQuantity
            disabled={disabled}
            onQuantity={onQuantity}
            productId={line.productId}
            quantity={line.quantity}
            stock={line.stock}
          />
        </Cell>
        <Cell label="± за шт.">
          <PriceAdjustmentField
            currency={line.currency}
            disabled={disabled}
            errorsId={lineErrorsId(line.productId)}
            invalid={Boolean(line.issue)}
            onTypingError={setTypingError}
            onChange={onAdjustment}
            productId={line.productId}
            value={line.priceAdjustment}
            width="100%"
          />
        </Cell>
        <Cell label={line.retail ? 'Ціна (роздріб)' : 'Ціна, шт.'}>
          <OrderLineUnitPrice line={line} />
        </Cell>
        <Cell label="Сума">
          <Box component="span" sx={{ fontWeight: 700, whiteSpace: 'nowrap' }}>
            {lineMoney(line, line.lineAmount)}
          </Box>
        </Cell>
      </Box>
      {errors.length > 0 && (
        <Box sx={{ mt: 1.5 }}>
          <OrderLineErrors errors={errors} productId={line.productId} />
        </Box>
      )}
    </Paper>
  );
}
