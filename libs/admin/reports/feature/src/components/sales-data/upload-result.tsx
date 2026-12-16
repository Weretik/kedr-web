import { describeUploadedMonth } from '@admin/reports/model';
import { Alert, Link, Stack, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';

import { reportsPaths } from '../../reports.paths';

import type { SalesUploadResult } from '@admin/reports/model';

/** What the upload stored, a line per month; names left without a link are the only thing that asks for action. */
export function UploadResult({ result }: { result: SalesUploadResult }) {
  const unlinked = result.unlinkedProducts + result.unlinkedBuyers;
  const attention = unlinked > 0 || result.skippedRows > 0;

  return (
    <Alert severity={attention ? 'warning' : 'success'}>
      <Stack spacing={0.5}>
        {result.months.map((month) => (
          <Typography key={month.month} variant="body2">
            {describeUploadedMonth(month)}
          </Typography>
        ))}
        <Typography variant="body2">
          Усього: рядків {result.lines}, покупців {result.buyers}, товарів {result.products}.
          {unlinked > 0 ? (
            <>
              {' '}
              Не звʼязано: товарів {result.unlinkedProducts}, покупців {result.unlinkedBuyers}.{' '}
              <Link component={RouterLink} to={reportsPaths.nameLinks}>
                Звʼязати назви
              </Link>
            </>
          ) : null}
        </Typography>
        {result.skippedRows > 0 ? (
          <>
            <Typography variant="body2">
              Пропущено рядків, які не вдалося прочитати: {result.skippedRows}.
            </Typography>
            {result.skippedExamples.map((example) => (
              <Typography key={example} variant="caption">
                {example}
              </Typography>
            ))}
          </>
        ) : null}
      </Stack>
    </Alert>
  );
}
