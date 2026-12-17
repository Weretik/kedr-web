import { Alert, Button } from '@mui/material';

interface NoMonthsAlertProps {
  noMonths: boolean;
  monthsError: boolean;
  onRetry: () => void;
}

/** Nothing stored yet, or the list of months failed. */
export function NoMonthsAlert({ monthsError, noMonths, onRetry }: NoMonthsAlertProps) {
  if (monthsError)
    return (
      <Alert action={<Button onClick={onRetry}>Повторити</Button>} severity="error">
        Не вдалося завантажити список місяців.
      </Alert>
    );
  if (!noMonths) return null;
  return (
    <Alert severity="info">
      Ще немає жодного місяця. Завантажте звіт 1С у «Завантаження продажів».
    </Alert>
  );
}
