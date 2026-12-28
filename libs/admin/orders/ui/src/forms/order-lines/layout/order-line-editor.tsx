import { currencyGroups, priceTypeSummary } from '@admin/orders/model';
import { SectionCard } from '@admin/shared/ui';
import {
  Alert,
  Stack,
  Table,
  TableBody,
  TableContainer,
  Typography,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import { Fragment } from 'react';

import { OrderLineCard } from './order-line-card';
import { OrderLineRow } from './order-line-row';
import { orderLineColumnCount, OrderLinesTableHead } from './order-lines-table-head';
import { OrderStockNote } from './order-stock-note';
import { CurrencyGroupHeading, CurrencyGroupRow } from '../../../components/currency-group-row';

import type { LinePricing, OrderInputLine, OrderWarehouseStock } from '@admin/orders/model';

interface Props {
  lines: OrderInputLine[];
  /** Price, currency, price type, and stock of each line, in the order of `lines`. */
  pricing: LinePricing[];
  /** Stock by warehouse, shown under each product. */
  warehouseStock?: OrderWarehouseStock;
  hasCustomer?: boolean;
  /** Locks quantities, adjustments, and removal, for example while the order is being sent. */
  disabled?: boolean;
  onChange: (lines: OrderInputLine[]) => void;
}

/**
 * «Товари» of an order set, grouped by currency when there is more than one (lines without a price
 * first); each group header names its price types and its own total, currencies are never added.
 * A table from md (900 px), cards below.
 */
export function OrderLineEditor({
  lines,
  pricing,
  warehouseStock,
  hasCustomer = true,
  disabled = false,
  onChange,
}: Props) {
  const cards = useMediaQuery(useTheme().breakpoints.down('md'));
  const groups = currencyGroups(pricing);
  const grouped = groups.length > 1;
  const update = (productId: string, change: Partial<OrderInputLine>) =>
    onChange(lines.map((item) => (item.productId === productId ? { ...item, ...change } : item)));
  const actions = (line: LinePricing) => ({
    line,
    warehouses: warehouseStock?.byProduct.get(line.productId),
    disabled,
    onAdjustment: (priceAdjustment: number) => update(line.productId, { priceAdjustment }),
    onQuantity: (quantity: number) => {
      if (Number.isSafeInteger(quantity) && quantity > 0 && quantity <= 1_000_000)
        update(line.productId, { quantity });
    },
    onRemove: () => onChange(lines.filter((item) => item.productId !== line.productId)),
  });
  const heading = (group: (typeof groups)[number]) => ({
    group,
    priceTypes: priceTypeSummary(group.lines),
  });
  return (
    <SectionCard
      action={
        warehouseStock && lines.length > 0 ? <OrderStockNote stock={warehouseStock} /> : undefined
      }
      title="Товари"
    >
      {lines.length === 0 ? (
        <Alert severity="info">Товарів ще немає. Додайте їх на сторінці товарів.</Alert>
      ) : cards ? (
        <Stack spacing={1.5}>
          {groups.map((group) => (
            <Stack key={group.currency ?? 'none'} spacing={1}>
              {grouped && <CurrencyGroupHeading {...heading(group)} />}
              <Stack component="ul" spacing={1} sx={{ m: 0, p: 0 }}>
                {group.lines.map((line) => (
                  <OrderLineCard key={line.productId} {...actions(line)} />
                ))}
              </Stack>
            </Stack>
          ))}
        </Stack>
      ) : (
        <TableContainer>
          <Table
            size="small"
            sx={{
              tableLayout: 'fixed',
              // Narrow padding in the number columns leaves the width to the product name.
              '& td:not(:first-of-type), & th:not(:first-of-type)': { px: 1 },
              // The delete column: a 34 px button and 4 px on each side fit its 44 px.
              '& td:last-of-type, & th:last-of-type': { px: 0.5 },
            }}
          >
            <OrderLinesTableHead retail={!hasCustomer} />
            <TableBody>
              {groups.map((group) => (
                <Fragment key={group.currency ?? 'none'}>
                  {grouped && (
                    <CurrencyGroupRow columns={orderLineColumnCount} {...heading(group)} />
                  )}
                  {group.lines.map((line) => (
                    <OrderLineRow key={line.productId} {...actions(line)} />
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
