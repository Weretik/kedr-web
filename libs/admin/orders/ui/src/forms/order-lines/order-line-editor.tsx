import { currencyGroups } from '@admin/orders/model';
import { SectionCard } from '@admin/shared/ui';
import {
  Alert,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material';
import { Fragment } from 'react';

import { OrderLineRow } from './order-line-row';
import { CurrencyGroupRow } from '../../components/currency-group-row';

import type { LinePricing, OrderInputLine } from '@admin/orders/model';

interface Props {
  lines: OrderInputLine[];
  /** Price, currency, and stock of each line, in the order of `lines`. */
  pricing: LinePricing[];
  hasCustomer?: boolean;
  /** Locks quantities, adjustments, and removal, for example while the order is being sent. */
  disabled?: boolean;
  onChange: (lines: OrderInputLine[]) => void;
}

const columnCount = 7;

/**
 * «Товари» of an order set: one table, grouped by currency when there is more than one (lines
 * without a price first). Each group header carries its own total; currencies are never added.
 */
export function OrderLineEditor({
  lines,
  pricing,
  hasCustomer = true,
  disabled = false,
  onChange,
}: Props) {
  const groups = currencyGroups(pricing);
  const grouped = groups.length > 1;
  const update = (productId: string, change: Partial<OrderInputLine>) =>
    onChange(lines.map((item) => (item.productId === productId ? { ...item, ...change } : item)));
  const setQuantity = (productId: string, quantity: number) => {
    if (Number.isSafeInteger(quantity) && quantity > 0 && quantity <= 1_000_000)
      update(productId, { quantity });
  };
  return (
    <SectionCard title="Товари">
      {lines.length === 0 ? (
        <Alert severity="info">Товарів ще немає. Додайте їх на сторінці товарів.</Alert>
      ) : (
        <TableContainer>
          <Table size="small" sx={{ minWidth: 820 }}>
            <TableHead>
              <TableRow>
                <TableCell>Товар</TableCell>
                <TableCell align="right">Залишок</TableCell>
                <TableCell>Кількість</TableCell>
                <TableCell align="right">
                  {hasCustomer ? 'Ціна клієнта' : 'Ціна (роздріб)'}
                </TableCell>
                <TableCell align="right">Знижка/Націнка за шт.</TableCell>
                <TableCell align="right">Сума</TableCell>
                <TableCell align="right">Дія</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {groups.map((group) => (
                <Fragment key={group.currency ?? 'none'}>
                  {grouped && <CurrencyGroupRow columns={columnCount} group={group} />}
                  {group.lines.map((line) => (
                    <OrderLineRow
                      disabled={disabled}
                      key={line.productId}
                      line={line}
                      onAdjustment={(priceAdjustment) =>
                        update(line.productId, { priceAdjustment })
                      }
                      onQuantity={(quantity) => setQuantity(line.productId, quantity)}
                      onRemove={() =>
                        onChange(lines.filter((item) => item.productId !== line.productId))
                      }
                    />
                  ))}
                </Fragment>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
      {lines.length > 0 && !hasCustomer && (
        <Typography color="text.secondary" variant="body2">
          Показано роздрібні ціни в гривнях. Оберіть клієнта, щоб побачити його ціни.
        </Typography>
      )}
    </SectionCard>
  );
}
