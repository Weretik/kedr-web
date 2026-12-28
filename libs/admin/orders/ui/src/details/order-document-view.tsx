import { DetailField, DetailFieldList, SectionCard } from '@admin/shared/ui';
import { Alert, Box, Divider, Stack } from '@mui/material';

import { DocumentLinesTable } from './document-lines-table';
import { LinkedOrderLinks } from './linked-order-links';
import { CurrencyTotals } from '../components/currency-totals';

import type { CurrencyTotal, LinkedOrder, PricedLine } from '@admin/orders/model';
import type { ReactNode } from 'react';

interface Props {
  customerName: string;
  counterpartyId: string;
  reference: string;
  date: string;
  /** Delivery day of an order, `YYYY-MM-DD`. */
  deliveryDate?: string | null;
  note?: string | null;
  lines: PricedLine[];
  /** Totals per currency, hryvnias first; empty when pricing is unavailable. */
  totals: readonly CurrencyTotal[];
  pricingUnavailable?: boolean;
  /** Link to the site order this order was made from. */
  siteOrder?: ReactNode;
  /** The other orders of the same checkout. */
  linkedOrders?: readonly LinkedOrder[];
}
const dateFormat = new Intl.DateTimeFormat('uk-UA', { dateStyle: 'medium', timeStyle: 'short' });
const dayFormat = new Intl.DateTimeFormat('uk-UA', { dateStyle: 'medium' });

export function OrderDocumentView({
  customerName,
  counterpartyId,
  reference,
  date,
  deliveryDate,
  note,
  lines,
  totals,
  pricingUnavailable,
  siteOrder,
  linkedOrders = [],
}: Props) {
  const lineCount = (currency: string) => lines.filter((line) => line.currency === currency).length;
  return (
    <Stack spacing={3}>
      {pricingUnavailable && (
        <Alert severity="warning">
          Актуальна ціна або товар недоступні. Чернетку можна виправити чи видалити; оформлення
          потребує нового розрахунку.
        </Alert>
      )}
      <Box
        sx={{
          display: 'grid',
          gap: 3,
          gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'repeat(2, minmax(0, 1fr))' },
        }}
      >
        <SectionCard eyebrow="Клієнт" title={customerName}>
          <DetailFieldList>
            <DetailField label="ID клієнта" value={counterpartyId} />
          </DetailFieldList>
        </SectionCard>
        <SectionCard eyebrow="Документ" title={reference}>
          <DetailFieldList columns={2}>
            <DetailField label="Дата" value={dateFormat.format(new Date(date))} />
            {deliveryDate && (
              <DetailField
                label="Дата доставки"
                value={dayFormat.format(new Date(`${deliveryDate}T00:00:00`))}
              />
            )}
            {siteOrder && <DetailField label="Замовлення з сайту" value={siteOrder} />}
            {linkedOrders.length > 0 && (
              <DetailField
                label="Парне замовлення"
                value={<LinkedOrderLinks orders={linkedOrders} />}
              />
            )}
            {note && (
              <Box sx={{ gridColumn: '1 / -1' }}>
                <DetailField label="Примітка" value={note} />
              </Box>
            )}
          </DetailFieldList>
        </SectionCard>
      </Box>
      <SectionCard title="Товари">
        <DocumentLinesTable lines={lines} />
        <Divider />
        <Box sx={{ alignSelf: 'flex-end', minWidth: { xs: '100%', sm: 320 } }}>
          {totals.length === 0 ? (
            <Alert severity="info">Сума недоступна.</Alert>
          ) : (
            <CurrencyTotals
              totals={totals.map((total) => ({
                ...total,
                lineCount: totals.length > 1 ? lineCount(total.currency) : undefined,
              }))}
            />
          )}
        </Box>
      </SectionCard>
    </Stack>
  );
}
