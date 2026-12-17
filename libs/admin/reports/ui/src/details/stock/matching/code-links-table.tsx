import { formatDollars, formatPieces, nameDifference, shortMonthYear } from '@admin/reports/model';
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

import { SimilarityBar } from './similarity-bar';
import { SuggestionCell } from './suggestion-cell';
import { ReportTableContainer } from '../../../tables/reports/report-table-container';

import type { CodeLinkRow } from '@admin/reports/model';

interface CodeLinksTableProps {
  rows: readonly CodeLinkRow[];
  /** «Так, це він»: link the name to the suggested code. */
  onConfirm: (row: CodeLinkRow, code: string) => void;
  /** «Інший…»: choose a code by hand. */
  onOther: (row: CodeLinkRow) => void;
  /** «Не товар»: the name is not a product and stops looking for a code. */
  onNotProduct: (row: CodeLinkRow) => void;
  /** A link is being saved: the buttons wait (idempotency rules, pending lock). */
  pending: boolean;
}

const numberCell = { fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap' } as const;

/** Sales names without a code and the closest movement product (spec admin/reports/003 R-37). */
export function CodeLinksTable({
  onConfirm,
  onNotProduct,
  onOther,
  pending,
  rows,
}: CodeLinksTableProps) {
  if (rows.length === 0)
    return (
      <Typography color="text.secondary" variant="body2">
        Нічого не знайдено.
      </Typography>
    );
  return (
    <ReportTableContainer>
      <Table size="small">
        <TableHead>
          <TableRow>
            <TableCell>Назва в продажах</TableCell>
            <TableCell align="right">Продано</TableCell>
            <TableCell align="right">Оборот</TableCell>
            <TableCell>Найсхожіший товар з руху</TableCell>
            <TableCell>Збіг</TableCell>
            <TableCell />
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row) => {
            const best = row.suggestions[0];
            const same = best ? nameDifference(row.name, best.name).verdict === 'same' : false;
            return (
              <TableRow key={row.name}>
                <TableCell sx={{ maxWidth: 320 }}>
                  <Typography sx={{ fontWeight: 600, overflowWrap: 'anywhere' }} variant="body2">
                    {row.name.replace(' (шт.)', '')}
                  </Typography>
                  <Typography color="text.secondary" variant="caption">
                    {row.months} міс. продажів
                    {row.lastMonth ? ` · остання ${shortMonthYear(row.lastMonth)}` : ''}
                  </Typography>
                </TableCell>
                <TableCell align="right" sx={numberCell}>
                  {formatPieces(row.quantity)}
                </TableCell>
                <TableCell align="right" sx={{ ...numberCell, fontWeight: 700 }}>
                  {formatDollars(row.dollars)}
                </TableCell>
                <TableCell>
                  {best ? (
                    <SuggestionCell name={row.name} suggestion={best} />
                  ) : (
                    <Typography color="text.secondary" variant="body2">
                      схожих немає
                    </Typography>
                  )}
                </TableCell>
                <TableCell>
                  {best ? <SimilarityBar name={row.name} suggestion={best} /> : null}
                </TableCell>
                <TableCell>
                  <Stack direction="row" spacing={1}>
                    {best ? (
                      <Button
                        disabled={pending}
                        onClick={() => onConfirm(row, best.code)}
                        size="small"
                        variant={same ? 'contained' : 'outlined'}
                      >
                        Так, це він
                      </Button>
                    ) : null}
                    <Button disabled={pending} onClick={() => onOther(row)} size="small">
                      Інший…
                    </Button>
                    <Button
                      color="inherit"
                      disabled={pending}
                      onClick={() => onNotProduct(row)}
                      size="small"
                    >
                      Не товар
                    </Button>
                  </Stack>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </ReportTableContainer>
  );
}
