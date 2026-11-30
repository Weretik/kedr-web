import { CurrencyTotals } from '@admin/orders/ui';
import { formatMoney } from '@admin/shared/money';
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Typography,
} from '@mui/material';

import type { CurrencyTotalItem } from '@admin/orders/ui';

interface Props {
  open: boolean;
  /** Confirmed totals per currency. */
  totals: readonly CurrencyTotalItem[];
  ready: boolean;
  submitting: boolean;
  onClose: () => void;
  onSubmit: () => void;
}

/** The last question before sending; for a mixed set it says that two orders will be created. */
export function SubmitOrderDialog({ open, totals, ready, submitting, onClose, onSubmit }: Props) {
  const split = totals.length > 1;
  const single = totals[0];
  return (
    <Dialog fullWidth maxWidth="xs" onClose={submitting ? undefined : onClose} open={open}>
      <DialogTitle>
        {split ? `Буде створено ${totals.length} замовлення` : 'Оформити замовлення'}
      </DialogTitle>
      <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 1 }}>
        {split ? (
          <>
            <Typography color="text.secondary" variant="body2">
              Окремо у гривнях і в доларах: кожне піде в 1С зі своєю сумою.
            </Typography>
            <CurrencyTotals totals={totals} />
          </>
        ) : (
          <Typography component="p" variant="h6">
            Підтверджена сума:{' '}
            {single && single.amount !== null
              ? formatMoney(single.amount, single.currency)
              : 'Очікуємо розрахунок'}
          </Typography>
        )}
      </DialogContent>
      <DialogActions>
        <Button disabled={submitting} onClick={onClose}>
          Скасувати
        </Button>
        <Button disabled={!ready || submitting} onClick={onSubmit} variant="contained">
          Відправити
        </Button>
      </DialogActions>
    </Dialog>
  );
}
