import { CanEdit } from '@admin/shared/access';
import { SectionCard } from '@admin/shared/ui';
import { Alert, Button, Stack, TextField } from '@mui/material';

import { CheckoutBlockerNote } from './checkout-blocker-note';
import { DeliveryDateField } from './delivery-date-field';
import { CurrencyTotals } from '../../components/currency-totals';

import type { CurrencyTotalItem } from '../../components/currency-totals';

interface Props {
  /** One entry per currency in the set, hryvnias first. */
  totals: readonly CurrencyTotalItem[];
  /** The amounts are an estimate until the server quote confirms them. */
  preliminary: boolean;
  /** Hryvnia and dollar lines together: the checkout becomes two orders. */
  split: boolean;
  comment: string;
  commentMaxLength: number;
  /** Why the order cannot be sent now; null when it can. */
  blocker: string | null;
  /** The server is recalculating the amounts. */
  calculating: boolean;
  submitting: boolean;
  savingDraft: boolean;
  onCommentChange: (value: string) => void;
  /** `YYYY-MM-DD` or ''; `invalid` while the typed date cannot be sent. */
  onDeliveryDateChange: (date: string, invalid: boolean) => void;
  onSubmit: () => void;
  onSaveDraft: () => void;
}

/**
 * «Підсумок» of the checkout: a total per currency (never added together), the note about two
 * orders, the delivery date, the comment, why the order cannot be sent, and the actions, all next to each other.
 */
export function CheckoutSummary({
  totals,
  preliminary,
  split,
  comment,
  commentMaxLength,
  blocker,
  calculating,
  submitting,
  savingDraft,
  onCommentChange,
  onDeliveryDateChange,
  onSubmit,
  onSaveDraft,
}: Props) {
  const locked = blocker !== null || submitting;
  return (
    <SectionCard title="Підсумок">
      {totals.length > 0 && <CurrencyTotals preliminary={preliminary} totals={totals} />}
      {split && (
        <Alert severity="info">
          2 замовлення в 1С — окремо у гривнях і в доларах. Суми не додаються.
        </Alert>
      )}
      <DeliveryDateField disabled={submitting} onChange={onDeliveryDateChange} />
      <TextField
        fullWidth
        label={split ? 'Коментар до замовлень' : 'Коментар до замовлення'}
        minRows={2}
        multiline
        onChange={(event) => onCommentChange(event.target.value)}
        slotProps={{ htmlInput: { maxLength: commentMaxLength } }}
        value={comment}
      />
      {blocker && <CheckoutBlockerNote calculating={calculating} reason={blocker} />}
      <CanEdit>
        <Stack spacing={1}>
          <Button disabled={locked} fullWidth onClick={onSubmit} variant="contained">
            {submitting ? 'Відправляємо…' : split ? 'Оформити 2 замовлення' : 'Оформити замовлення'}
          </Button>
          <Button
            disabled={locked || savingDraft}
            fullWidth
            onClick={onSaveDraft}
            variant="outlined"
          >
            Зберегти як чернетку
          </Button>
        </Stack>
      </CanEdit>
    </SectionCard>
  );
}
