import { maxPriceAdjustment, parsePriceAdjustment, priceAdjustmentTone } from '@admin/orders/model';
import { currencySymbol } from '@admin/shared/money';
import { InputAdornment, TextField } from '@mui/material';
import { useState } from 'react';

import type { Currency } from '@admin/shared/money';

interface Props {
  productId: string;
  value: number;
  /** The line's currency: the amount is typed in it. Null while the line has no price. */
  currency: Currency | null;
  disabled?: boolean;
  /** A problem with the resulting price, shown under the field like a typing error. */
  issue?: string | null;
  /** Field width; a card gives it the whole cell. */
  width?: number | string;
  onChange: (value: number) => void;
}

const toText = (value: number) =>
  value ? `${value > 0 ? '+' : ''}${value}`.replace('.', ',') : '';

/**
 * "Знижка/Націнка" per unit in the line's currency («₴» or «$» in the field, «за шт.» in the column): a minus sign
 * makes a discount (red), a plus or a bare number a markup (green). Keeps what the manager types
 * until it is a valid amount.
 */
export function PriceAdjustmentField({
  productId,
  value,
  currency,
  disabled,
  issue,
  width = 104,
  onChange,
}: Props) {
  const [text, setText] = useState(() => toText(value));
  const [error, setError] = useState('');
  const [shownValue, setShownValue] = useState(value);
  if (shownValue !== value) {
    // Follow outside changes (another tab, a reload) without fighting the manager's typing.
    setShownValue(value);
    const parsed = parsePriceAdjustment(text);
    if (!('value' in parsed && parsed.value === value)) setText(toText(value));
  }
  const tone = priceAdjustmentTone(value);
  const message = error || issue || '';
  const toneColor =
    tone === 'discount' ? 'error.main' : tone === 'markup' ? 'success.main' : undefined;
  return (
    <TextField
      disabled={disabled}
      error={Boolean(message)}
      helperText={message || undefined}
      onBlur={() => {
        if (!error) setText(toText(value));
      }}
      onChange={(event) => {
        const next = event.target.value;
        setText(next);
        const parsed = parsePriceAdjustment(next, currency);
        if ('error' in parsed) {
          setError(parsed.error);
          return;
        }
        setError('');
        if (parsed.value !== value) onChange(parsed.value);
      }}
      placeholder="0"
      size="small"
      slotProps={{
        input: {
          endAdornment: (
            <InputAdornment position="end">
              {currency ? currencySymbol(currency) : ''}
            </InputAdornment>
          ),
        },
        htmlInput: {
          'aria-label': `Знижка або націнка за штуку, товар ${productId}`,
          inputMode: 'decimal',
          maxLength: String(maxPriceAdjustment).length + 4,
          style: { textAlign: 'right' },
        },
      }}
      sx={{
        width,
        '& .MuiOutlinedInput-root': { pr: 1 },
        // The border follows the sign too, so a discount never looks "fine" in green on focus.
        '& .MuiOutlinedInput-root .MuiOutlinedInput-notchedOutline, & .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline':
          toneColor ? { borderColor: message ? 'error.main' : toneColor } : {},
        '& .MuiInputBase-input': {
          color: toneColor,
          fontVariantNumeric: 'tabular-nums',
          fontWeight: tone === 'none' ? undefined : 600,
        },
      }}
      value={text}
    />
  );
}
