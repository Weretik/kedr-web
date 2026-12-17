import { formatDollars } from '@admin/reports/model';
import {
  Button,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material';
import { useState } from 'react';

import { ProductNameCell } from '../../../tables/product-name-cell';
import { ShareBar } from '../abc-charts/share-bar';

import type { BuyerSuggestion } from '@admin/reports/model';

interface SuggestionsTableProps {
  rows: readonly BuyerSuggestion[];
  /** Rows before «Показати всі» (concept 5-offer: 6, no inner scroll). */
  initialRows?: number;
}

/** «Беруть схожі, а він ні»: the product, how many similar buyers take it and their usual month. */
export function SuggestionsTable({ initialRows = 6, rows }: SuggestionsTableProps) {
  const [all, setAll] = useState(false);
  if (rows.length === 0)
    return (
      <Typography color="text.secondary" variant="body2">
        Схожі покупці не беруть нічого нового для нього.
      </Typography>
    );
  const shown = all ? rows : rows.slice(0, initialRows);

  return (
    <Stack spacing={1}>
      <Table size="small">
        <TableHead>
          <TableRow>
            <TableCell>Товар</TableCell>
            <TableCell>Беруть схожі</TableCell>
            <TableCell align="right">Зазвичай на місяць</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {shown.map((row) => (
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
      {rows.length > initialRows && !all ? (
        <Button onClick={() => setAll(true)} sx={{ alignSelf: 'flex-start' }} variant="outlined">
          Показати всі {rows.length}
        </Button>
      ) : null}
    </Stack>
  );
}
