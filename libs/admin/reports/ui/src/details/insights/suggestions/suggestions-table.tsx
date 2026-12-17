import { formatDollars } from '@admin/reports/model';
import { Stack, Table, TableBody, TableCell, TableHead, TableRow, Typography } from '@mui/material';

import { ProductNameCell } from '../../../tables/cells/product-name-cell';
import { ReportTableContainer } from '../../../tables/reports/report-table-container';
import { ShareBar } from '../abc-charts/share-bar';

import type { BuyerSuggestion } from '@admin/reports/model';

interface SuggestionsTableProps {
  rows: readonly BuyerSuggestion[];
}

/** «Беруть схожі, а він ні»: the product, how many similar buyers take it and their usual month. */
export function SuggestionsTable({ rows }: SuggestionsTableProps) {
  if (rows.length === 0)
    return (
      <Typography color="text.secondary" variant="body2">
        Схожі покупці не беруть нічого нового для нього.
      </Typography>
    );

  return (
    <ReportTableContainer>
      <Table size="small" stickyHeader>
        <TableHead>
          <TableRow>
            <TableCell>Товар</TableCell>
            <TableCell>Беруть схожі</TableCell>
            <TableCell align="right">Зазвичай на місяць</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row) => (
            <TableRow key={row.key}>
              <TableCell>
                <ProductNameCell code={row.code} minWidth={160} name={row.name} />
              </TableCell>
              <TableCell>
                <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                  <ShareBar percent={(row.takenBy / (row.similarTotal || 1)) * 100} width={96} />
                  <Typography sx={{ whiteSpace: 'nowrap' }} variant="body2">
                    {row.takenBy} з {row.similarTotal}
                  </Typography>
                </Stack>
              </TableCell>
              <TableCell
                align="right"
                sx={{ fontVariantNumeric: 'tabular-nums', fontWeight: 700, whiteSpace: 'nowrap' }}
              >
                {formatDollars(row.usualPerMonth)}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </ReportTableContainer>
  );
}
