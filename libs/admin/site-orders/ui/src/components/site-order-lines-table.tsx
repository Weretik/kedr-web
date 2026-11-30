import { formatMoney } from '@admin/shared/money';
import { SectionCard } from '@admin/shared/ui';
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableContainer,
  TableHead,
  TableRow,
} from '@mui/material';

import type { SiteOrderLine } from '@admin/site-orders/model';

/** What was ordered: code, name, price, quantity, sum, and the total under the lines. */
export function SiteOrderLinesTable({
  items,
  total,
}: {
  items: readonly SiteOrderLine[];
  total: number;
}) {
  return (
    <SectionCard title="Товари">
      <TableContainer>
        <Table aria-label="Товари замовлення" size="small" sx={{ minWidth: 560 }}>
          <TableHead>
            <TableRow>
              <TableCell>Код</TableCell>
              <TableCell>Назва</TableCell>
              <TableCell align="right">Ціна</TableCell>
              <TableCell align="right">Кількість</TableCell>
              <TableCell align="right">Сума</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {items.map((line, index) => (
              <TableRow key={`${line.productId}-${index}`}>
                <TableCell>{line.productId}</TableCell>
                <TableCell sx={{ overflowWrap: 'anywhere' }}>{line.title}</TableCell>
                <TableCell align="right">{formatMoney(line.unitPrice, 'UAH')}</TableCell>
                <TableCell align="right">{line.quantity}</TableCell>
                <TableCell align="right">{formatMoney(line.amount, 'UAH')}</TableCell>
              </TableRow>
            ))}
          </TableBody>
          <TableFooter>
            <TableRow>
              <TableCell colSpan={4} sx={{ fontWeight: 700 }}>
                Разом
              </TableCell>
              <TableCell align="right" sx={{ fontWeight: 700 }}>
                {formatMoney(total, 'UAH')}
              </TableCell>
            </TableRow>
          </TableFooter>
        </Table>
      </TableContainer>
    </SectionCard>
  );
}
