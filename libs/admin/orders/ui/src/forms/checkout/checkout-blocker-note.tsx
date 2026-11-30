import { Alert, CircularProgress } from '@mui/material';

interface Props {
  reason: string;
  /** The reason is a running calculation, not a problem: shown as progress. */
  calculating: boolean;
}

/** Why «Оформити» is locked, right next to it; a running calculation is shown as progress. */
export function CheckoutBlockerNote({ reason, calculating }: Props) {
  return calculating ? (
    <Alert icon={<CircularProgress size={18} />} severity="info">
      {reason}
    </Alert>
  ) : (
    <Alert severity="warning">{`Оформлення недоступне: ${reason}`}</Alert>
  );
}
