import { SectionCard } from '@admin/shared/ui';
import { siteModelDocumentSize } from '@admin/site-models/model';
import {
  Link,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material';

import type { SiteModelDocument } from '@admin/site-models/model';
import type { ReactNode } from 'react';

interface SiteModelDocumentsCardProps {
  documents: readonly SiteModelDocument[];
  /** «Редагувати документи», or nothing for a role that only views. */
  action?: ReactNode;
}

/** «Документи» of the model page, read-only, in the order of the site. */
export function SiteModelDocumentsCard({ action, documents }: SiteModelDocumentsCardProps) {
  return (
    <SectionCard action={action} title="Документи">
      {documents.length === 0 ? (
        <Typography color="text.secondary" variant="body2">
          Файлів немає. Додайте інструкцію чи інший PDF, і він з’явиться на сторінці моделі.
        </Typography>
      ) : (
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Назва українською</TableCell>
                <TableCell>Назва російською</TableCell>
                <TableCell>Файл</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {documents.map((document) => (
                <TableRow key={document.id}>
                  <TableCell>{document.titleUk}</TableCell>
                  <TableCell>{document.titleRu || 'Як українською'}</TableCell>
                  <TableCell sx={{ whiteSpace: 'nowrap' }}>
                    <Link
                      aria-label={`Відкрити «${document.titleUk}»`}
                      href={document.url}
                      rel="noopener"
                      target="_blank"
                    >
                      Відкрити
                    </Link>{' '}
                    · PDF · {siteModelDocumentSize(document.sizeBytes)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </SectionCard>
  );
}
