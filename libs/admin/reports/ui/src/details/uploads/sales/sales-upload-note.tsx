import { namesWithoutCodeNote } from '@admin/reports/model';
import { Alert, Button } from '@mui/material';

import { SalesNewestUpload } from './sales-newest-upload';

import type { SalesMonth, SalesUpload } from '@admin/reports/model';

interface SalesUploadNoteProps {
  upload: SalesUpload | null;
  months: readonly SalesMonth[];
  matchingHref: string;
  nameLinksHref: string;
}

/**
 * The newest sales file (waiting, refused with a reason, or what it stored) and the names of the
 * stored months without a pair (spec admin/reports/003 R-36), as «Рух товарів» shows its file.
 */
export function SalesUploadNote({
  matchingHref,
  months,
  nameLinksHref,
  upload,
}: SalesUploadNoteProps) {
  const names = namesWithoutCodeNote(months);
  return (
    <>
      <SalesNewestUpload nameLinksHref={nameLinksHref} upload={upload} />
      {names ? (
        <Alert
          action={
            <Button color="inherit" href={matchingHref} size="small" variant="outlined">
              Відкрити «Зіставлення» →
            </Button>
          }
          severity="warning"
        >
          {names}
        </Alert>
      ) : null}
    </>
  );
}
