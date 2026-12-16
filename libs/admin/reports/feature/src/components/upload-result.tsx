import { formatReportPeriod, formatSalesMonth } from '@admin/reports/model';
import { Alert, Link } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';

import { reportsPaths } from '../reports.paths';

import type { SalesUploadResult } from '@admin/reports/model';

/** What the upload stored; names left without a link are the only thing that asks for action. */
export function UploadResult({ result }: { result: SalesUploadResult }) {
  const unlinked = result.unlinkedProducts + result.unlinkedBuyers;

  return (
    <Alert severity={unlinked > 0 ? 'warning' : 'success'}>
      {formatSalesMonth(result.month)} ({formatReportPeriod(result.periodFrom, result.periodTo)}){' '}
      {result.replaced ? 'замінено' : 'завантажено'}: рядків {result.lines}, покупців{' '}
      {result.buyers}, товарів {result.products}.
      {unlinked > 0 ? (
        <>
          {' '}
          Не звʼязано: товарів {result.unlinkedProducts}, покупців {result.unlinkedBuyers}.{' '}
          <Link component={RouterLink} to={reportsPaths.nameLinks}>
            Звʼязати назви
          </Link>
        </>
      ) : null}
    </Alert>
  );
}
