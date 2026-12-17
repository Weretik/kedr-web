import { Alert, Button, Skeleton } from '@mui/material';

import { reportErrorMessage } from '../../errors/report-error-message';

interface InsightRequestStateProps {
  isError: boolean;
  error: unknown;
  /** What a 404 means on this page. */
  notFound: string;
  onRetry: () => void;
}

/** The error with «Повторити», or the skeleton while the first answer loads. */
export function InsightRequestState({
  error,
  isError,
  notFound,
  onRetry,
}: InsightRequestStateProps) {
  if (isError)
    return (
      <Alert action={<Button onClick={onRetry}>Повторити</Button>} severity="error">
        {reportErrorMessage(error, notFound)}
      </Alert>
    );
  return <Skeleton height={420} variant="rounded" />;
}
