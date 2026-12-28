import { priceTypeUsage } from '@admin/orders/model';
import { CurrencyTotals, OrderLineEditor } from '@admin/orders/ui';
import { CanEdit } from '@admin/shared/access';
import { PageIssues, PageLoader, SectionCard } from '@admin/shared/ui';
import { Alert, Button, Stack, TextField } from '@mui/material';
import { Link as RouterLink, useParams } from 'react-router-dom';

import { DetailHeader } from '../components/detail-header';
import { useDraftEditForm } from '../hooks/editor/use-draft-edit-form';

import type { OrderSlots } from '../orders.routes';

export function DraftEditPage({
  CustomerPicker,
  CustomerPriceTypes,
  useWarehouseStock,
}: OrderSlots) {
  const id = Number(useParams<{ draftId: string }>().draftId);
  const valid = Number.isSafeInteger(id) && id > 0;
  const {
    query,
    title,
    setTitle,
    note,
    setNote,
    customerId,
    setCustomerId,
    lines,
    setLines,
    error,
    quote,
    pricing,
    totals,
    reload,
    save,
    saving,
    pickerPath,
  } = useDraftEditForm(id, valid);
  const warehouseStock = useWarehouseStock(lines.map((line) => line.productId));
  return (
    <Stack component="section" spacing={3}>
      <DetailHeader title="Редагування чернетки" />
      {!valid || (query.error as { status?: number } | undefined)?.status === 404 ? (
        <Alert severity="info">Чернетку не знайдено.</Alert>
      ) : query.isLoading ? (
        <PageLoader label="Завантаження чернетки" />
      ) : query.isError ? (
        <Alert
          action={<Button onClick={() => void query.refetch()}>Повторити</Button>}
          severity="error"
        >
          Не вдалося завантажити чернетку.
        </Alert>
      ) : query.data ? (
        <>
          {query.data.pricingStatus === 'Unavailable' && (
            <Alert severity="warning">
              Актуальна ціна недоступна. Виправте клієнта або товари, щоб перерахувати суму.
            </Alert>
          )}
          <PageIssues
            messages={[
              !error.includes('іншій вкладці') && error,
              customerId && lines.length > 0 && !quote.loading && quote.error && quote.errorMessage,
            ]}
            revealKey={error}
            title="Чернетку не можна зберегти"
          />
          {error.includes('іншій вкладці') && (
            <Alert
              action={<Button onClick={() => void reload()}>Перезавантажити</Button>}
              severity="error"
            >
              {error}
            </Alert>
          )}
          <SectionCard title="Відомості чернетки">
            <TextField
              label="Назва"
              onChange={(event) => setTitle(event.target.value)}
              value={title}
              slotProps={{ htmlInput: { maxLength: 200 } }}
            />
            <TextField
              label="Нотатка"
              multiline
              minRows={2}
              onChange={(event) => setNote(event.target.value)}
              value={note}
              slotProps={{ htmlInput: { maxLength: 2000 } }}
            />
            <CustomerPicker label="Клієнт" value={customerId} onChange={setCustomerId} />
            {customerId && (
              <CustomerPriceTypes counterpartyId={customerId} usage={priceTypeUsage(pricing)} />
            )}
          </SectionCard>
          <OrderLineEditor
            hasCustomer={Boolean(customerId)}
            lines={lines}
            onChange={setLines}
            warehouseStock={warehouseStock}
            pricing={pricing}
          />
          {totals.totals.length > 0 && (
            <SectionCard title="Підсумок">
              <CurrencyTotals preliminary={totals.preliminary} totals={totals.totals} />
            </SectionCard>
          )}
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            <Button component={RouterLink} to={pickerPath} variant="outlined">
              Додати з каталогу
            </Button>
            <CanEdit>
              <Button
                disabled={!title.trim() || !customerId || !lines.length || !quote.quote || saving}
                onClick={() => void save()}
                variant="contained"
              >
                Зберегти зміни
              </Button>
            </CanEdit>
          </Stack>
          {customerId && lines.length > 0 && quote.loading && (
            <Alert severity="info">Розраховуємо актуальну суму…</Alert>
          )}
        </>
      ) : null}
    </Stack>
  );
}
export default DraftEditPage;
