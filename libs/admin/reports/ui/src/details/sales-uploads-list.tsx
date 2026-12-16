import { describeUploadStatus, formatUploadedAt, isUploadPending } from '@admin/reports/model';
import {
  CircularProgress,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material';

import type { SalesUpload } from '@admin/reports/model';

interface SalesUploadsListProps {
  uploads: readonly SalesUpload[];
}

/**
 * The last uploaded files, newest first (KedrStore reports/001 R-13). A waiting file shows a
 * spinner and a refused one its reason; a stored file only says what it stored.
 */
export function SalesUploadsList({ uploads }: SalesUploadsListProps) {
  if (uploads.length === 0)
    return (
      <Typography color="text.secondary" variant="body2">
        Ще не завантажено жодного файлу.
      </Typography>
    );

  return (
    <TableContainer>
      <Table size="small" sx={{ minWidth: 560 }}>
        <TableHead>
          <TableRow>
            <TableCell>Файл</TableCell>
            <TableCell>Отримано</TableCell>
            <TableCell>Стан</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {uploads.map((upload) => (
            <TableRow key={upload.id}>
              <TableCell sx={{ overflowWrap: 'anywhere' }}>
                {upload.fileName}
                {upload.source === 'key' ? (
                  <Typography color="text.secondary" component="div" variant="caption">
                    зі скрипта
                  </Typography>
                ) : null}
              </TableCell>
              <TableCell sx={{ whiteSpace: 'nowrap' }}>
                {formatUploadedAt(upload.receivedAt)}
              </TableCell>
              <TableCell>
                <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                  {isUploadPending(upload) ? <CircularProgress aria-hidden size={14} /> : null}
                  <Typography
                    color={upload.status === 'failed' ? 'error' : 'text.primary'}
                    variant="body2"
                  >
                    {describeUploadStatus(upload)}
                  </Typography>
                </Stack>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
