import { formatQuantity, formatSalesMonth, shortMonth } from '@admin/reports/model';
import { Alert, AlertTitle, Box, Collapse, TableCell, TableRow, Typography } from '@mui/material';
import { useState } from 'react';

import { ToneChip } from '../../../components/cards/tone-chip';

import type { StockMonth } from '@admin/reports/model';

const numberCell = { fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap' } as const;

/** One month of «Рух товарів»; a month with negative rows opens their examples (R-36). */
export function StockMonthRow({ month, previous }: { month: StockMonth; previous: string | null }) {
  const [open, setOpen] = useState(false);
  const canOpen = month.negativeExamples.length > 0;
  return (
    <>
      <TableRow
        hover={canOpen}
        onClick={canOpen ? () => setOpen((value) => !value) : undefined}
        sx={{ cursor: canOpen ? 'pointer' : undefined }}
      >
        <TableCell sx={{ fontWeight: 600, whiteSpace: 'nowrap' }}>
          {formatSalesMonth(month.month)}
          {month.isPartial ? (
            <Typography color="warning.main" component="div" variant="caption">
              неповний, по {month.periodTo.slice(8, 10)}.{month.periodTo.slice(5, 7)}
            </Typography>
          ) : null}
        </TableCell>
        <TableCell align="right" sx={numberCell}>
          {formatQuantity(month.codes)}
        </TableCell>
        <TableCell align="right" sx={numberCell}>
          {formatQuantity(month.incoming)}
        </TableCell>
        <TableCell align="right" sx={numberCell}>
          {formatQuantity(month.outgoing)}
        </TableCell>
        <TableCell align="right" sx={numberCell}>
          {formatQuantity(month.endStock)}
        </TableCell>
        <TableCell align="right" sx={numberCell}>
          {month.newCodes ? formatQuantity(month.newCodes) : '—'}
        </TableCell>
        <TableCell>
          {month.negativeRows ? (
            <ToneChip
              blink={month.negativeRows > 10}
              label={`${month.negativeRows} рядків`}
              tone="bad"
            />
          ) : (
            '—'
          )}
        </TableCell>
        <TableCell>
          {month.startMismatches && previous ? (
            <ToneChip
              blink
              label={`${month.startMismatches} не збігається з кінцем ${shortMonth(previous)}`}
              tone="bad"
            />
          ) : null}
        </TableCell>
      </TableRow>
      {canOpen ? (
        <TableRow>
          <TableCell colSpan={8} sx={{ borderBottom: open ? undefined : 0, py: 0 }}>
            <Collapse in={open} unmountOnExit>
              <Alert severity="error" sx={{ my: 1 }}>
                <AlertTitle>
                  {month.negativeRows} рядків з від’ємним приходом або розходом
                </AlertTitle>
                Найчастіше це повернення постачальнику або виправлення документа.
                <Box component="ul" sx={{ m: 0, mt: 1, pl: 2 }}>
                  {month.negativeExamples.map((row) => (
                    <li key={row.code}>
                      {row.name} — прихід {row.incoming}, розхід {row.outgoing}
                    </li>
                  ))}
                </Box>
              </Alert>
            </Collapse>
          </TableCell>
        </TableRow>
      ) : null}
    </>
  );
}
