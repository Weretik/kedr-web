import { priceTypeUsage } from '@admin/orders/model';
import { CheckoutSummary, OrderLineEditor } from '@admin/orders/ui';
import { AdminPageHeader, PageIssues, SectionCard } from '@admin/shared/ui';
import { Alert, Box, Button, Stack } from '@mui/material';
import { Link as RouterLink, useSearchParams } from 'react-router-dom';

import { CurrentOrderSetAlert } from '../components/current-order-set-alert';
import { SaveDraftDialog } from '../dialogs/save-draft-dialog';
import { SubmitOrderDialog } from '../dialogs/submit-order-dialog';
import { useCheckout } from '../hooks/editor/use-checkout';
import { getCurrentOrderCustomer } from '../state/current-order-customer';
import { setCurrentOrderLines } from '../state/current-order-set';

import type { OrderSlots } from '../orders.routes';

/**
 * Checkout: client (with the customer's price types) and products on the left, a sticky «Підсумок»
 * on the right from xl (1536 px); below xl the summary goes under the products so the names get the width.
 */
export function NewOrderPage({
  CustomerPicker,
  CustomerPriceTypes,
  useWarehouseStock,
}: OrderSlots) {
  const [params] = useSearchParams();
  const checkout = useCheckout(params.get('customerId') ?? getCurrentOrderCustomer());
  const { order, draft, summary } = checkout;
  const warehouseStock = useWarehouseStock(checkout.pricing.map((line) => line.productId));
  return (
    <Stack component="section" spacing={3}>
      <AdminPageHeader
        actions={
          <Button component={RouterLink} to="/orders/pick-products" variant="contained">
            Додати з каталогу
          </Button>
        }
        title="Оформлення замовлення"
      />
      <PageIssues
        messages={checkout.issues}
        revealKey={checkout.revealKey}
        title="Замовлення не можна оформити"
      />
      <CurrentOrderSetAlert warning={checkout.current.warning} />
      <Box
        sx={{
          alignItems: 'start',
          display: 'grid',
          gap: 3,
          gridTemplateColumns: { xs: 'minmax(0, 1fr)', xl: 'minmax(0, 1fr) 340px' },
        }}
      >
        <Stack spacing={3} sx={{ minWidth: 0 }}>
          <SectionCard title="Клієнт">
            <CustomerPicker
              label="Клієнт для замовлення"
              onChange={checkout.setCustomerId}
              value={checkout.customerId}
            />
            {checkout.hasCustomer && (
              <CustomerPriceTypes
                counterpartyId={checkout.customerId}
                usage={priceTypeUsage(checkout.pricing)}
              />
            )}
            {params.get('fromDraft') && (
              <Alert severity="info">
                Товари додані з чернетки. Джерельна чернетка залишається доступною.
              </Alert>
            )}
          </SectionCard>
          <OrderLineEditor
            disabled={order.submitting}
            hasCustomer={checkout.hasCustomer}
            lines={checkout.current.lines}
            onChange={setCurrentOrderLines}
            warehouseStock={warehouseStock}
            pricing={checkout.pricing}
          />
          {checkout.catalogFailed && (
            <Alert severity="warning">
              Не вдалося завантажити назви, залишки й базові ціни товарів. Повторіть завантаження.
            </Alert>
          )}
        </Stack>
        <Box sx={{ position: { xl: 'sticky' }, top: { xl: 80 } }}>
          <CheckoutSummary
            blocker={summary.blocker?.reason ?? null}
            calculating={summary.blocker?.calculating ?? false}
            comment={order.comment}
            commentMaxLength={summary.commentMaxLength}
            onCommentChange={order.setComment}
            onDeliveryDateChange={order.setDeliveryDate}
            onSaveDraft={() => checkout.setDraftOpen(true)}
            onSubmit={() => order.setConfirm(true)}
            preliminary={summary.preliminary}
            savingDraft={draft.saving}
            split={summary.split}
            submitting={order.submitting}
            totals={summary.totals}
          />
        </Box>
      </Box>
      <SaveDraftDialog
        note={draft.note}
        onClose={() => checkout.setDraftOpen(false)}
        onNoteChange={draft.setNote}
        onSave={() => void draft.save()}
        onTitleChange={draft.setTitle}
        open={checkout.draftOpen}
        ready={order.ready}
        saving={draft.saving}
        title={draft.title}
      />
      <SubmitOrderDialog
        onClose={() => order.setConfirm(false)}
        onSubmit={() => void order.submit()}
        open={order.confirm}
        ready={order.ready}
        submitting={order.submitting}
        totals={summary.preliminary ? [] : summary.totals}
      />
    </Stack>
  );
}
export default NewOrderPage;
