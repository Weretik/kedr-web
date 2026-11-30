import { currencyGroups } from '@admin/orders/model';
import { formatMoney } from '@admin/shared/money';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import { Fragment } from 'react';

import { CurrencyGroupRow } from '../components/currency-group-row';
import { PriceAdjustmentText } from '../components/price-adjustment-text';

import type { PricedLine } from '@admin/orders/model';

const numeric = { fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap' } as const;

/** Read-only lines of an order or draft; a draft with two currencies shows a section per currency. */
export function DocumentLinesTable({ lines }: { lines: PricedLine[] }) {
  const adjusted = lines.some((line) => line.priceAdjustment);
  const groups = currencyGroups(lines);
  const columns = adjusted ? 5 : 4;
  const money = (value: number | null, line: PricedLine) =>
    value === null || line.currency === null ? '—' : formatMoney(value, line.currency);
  return (
    <TableContainer>
      <Table size="small" sx={{ minWidth: 500 }}>
        <TableHead>
          <TableRow>
            <TableCell>Товар</TableCell>
            <TableCell align="right">Кількість</TableCell>
            <TableCell align="right">Ціна</TableCell>
            {adjusted && <TableCell align="right">Знижка/Націнка за шт.</TableCell>}
            <TableCell align="right">Сума</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {groups.map((group) => (
            <Fragment key={group.currency ?? 'none'}>
              {groups.length > 1 && <CurrencyGroupRow columns={columns} group={group} />}
              {group.lines.map((line) => (
                <TableRow key={line.productId}>
                  <TableCell sx={{ fontWeight: 600 }}>
                    {line.productName ?? `ID ${line.productId}`}
                  </TableCell>
                  <TableCell align="right" sx={numeric}>
                    {line.quantity}
                  </TableCell>
                  <TableCell align="right" sx={numeric}>
                    {money(line.unitPrice, line)}
                  </TableCell>
                  {adjusted && (
                    <TableCell align="right" sx={numeric}>
                      {line.currency ? (
                        <PriceAdjustmentText
                          currency={line.currency}
                          value={line.priceAdjustment}
                        />
                      ) : (
                        '—'
                      )}
                    </TableCell>
                  )}
                  <TableCell align="right" sx={numeric}>
                    {money(line.lineAmount, line)}
                  </TableCell>
                </TableRow>
              ))}
            </Fragment>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
