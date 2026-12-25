import { Alert, Button } from '@mui/material';

interface NoMonthsAlertProps {
  noMonths: boolean;
  monthsError: boolean;
  onRetry: () => void;
  /** What to load when nothing is stored: the sales report by default. */
  emptyText?: string;
}

/** Nothing stored yet, or the list of months failed. */
export function NoMonthsAlert({
  emptyText = 'Ще немає жодного місяця. Завантажте звіт 1С у «Дані → Завантаження».',
  monthsError,
  noMonths,
  onRetry,
}: NoMonthsAlertProps) {
  if (monthsError)
    return (
      <Alert action={<Button onClick={onRetry}>Повторити</Button>} severity="error">
        Не вдалося завантажити список місяців.
      </Alert>
    );
  if (!noMonths) return null;
  return <Alert severity="info">{emptyText}</Alert>;
}
