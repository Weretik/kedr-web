import { currencyGroups, isSplitCheckout, orderCommentMaxLength } from '@admin/orders/model';
import { useEffect, useState } from 'react';

import { useSaveDraft } from './use-save-draft';
import { useSubmitOrder } from './use-submit-order';
import { checkoutBlocker } from '../../model/checkout-blocker';
import { checkoutTotals } from '../../model/checkout-totals';
import { setCurrentOrderCustomer } from '../../state/current-order-customer';
import { useCurrentOrderSet } from '../../state/current-order-set';
import { useLinePricing } from '../pricing/use-line-pricing';
import { useOrderQuote } from '../pricing/use-order-quote';

/**
 * Controller of the checkout page: the order set, customer, prices and quote, the lines priced and
 * grouped by currency, the summary totals, why the order cannot be sent, and the two actions.
 */
export function useCheckout(initialCustomerId: string) {
  const current = useCurrentOrderSet();
  const [customerId, setCustomerId] = useState(initialCustomerId);
  useEffect(() => {
    setCurrentOrderCustomer(customerId);
  }, [customerId]);
  const [draftOpen, setDraftOpen] = useState(false);
  const quoted = useOrderQuote(customerId, current.lines);
  const order = useSubmitOrder(customerId, current.lines, quoted.key, quoted.quote, quoted.loading);
  const draft = useSaveDraft(customerId, current.lines, order.ready);
  const hasCustomer = Boolean(customerId);
  const { pricing, catalogFailed } = useLinePricing({
    customerId,
    lines: current.lines,
    quote: order.quote,
    previewQuote: quoted.previewQuote,
  });
  const quoting = hasCustomer && current.lines.length > 0;
  const quoteError = quoting && !quoted.loading && quoted.error ? quoted.errorMessage : undefined;
  return {
    current,
    customerId,
    setCustomerId,
    pricing,
    hasCustomer,
    catalogFailed,
    issues: [order.error, draft.error, quoteError],
    revealKey: order.error || draft.error,
    summary: {
      ...checkoutTotals(order.quote, pricing),
      split: isSplitCheckout(currencyGroups(pricing)),
      blocker: checkoutBlocker({
        hasCustomer,
        pricing,
        calculating: quoting && quoted.loading,
        quoteReady: order.ready,
        quoteError,
        deliveryDateInvalid: order.deliveryDateInvalid,
      }),
      commentMaxLength: orderCommentMaxLength,
    },
    order,
    draft,
    draftOpen,
    setDraftOpen,
  };
}
