import type { LinePricing } from '@admin/orders/model';

export interface CheckoutBlocker {
  reason: string;
  /** The reason is a running calculation: shown as progress, not as a problem. */
  calculating: boolean;
}

interface CheckoutState {
  hasCustomer: boolean;
  pricing: readonly LinePricing[];
  calculating: boolean;
  /** A confirmed server quote matches the current lines. */
  quoteReady: boolean;
  /** Why the last calculation failed, in the manager's words. */
  quoteError: string | undefined;
  deliveryDateInvalid: boolean;
}

const calculating: CheckoutBlocker = { reason: 'Розраховуємо актуальну суму…', calculating: true };
const problem = (reason: string): CheckoutBlocker => ({ reason, calculating: false });

/** Why «Оформити» is locked, in the order the manager can fix it; null when the order can go. */
export function checkoutBlocker(state: CheckoutState): CheckoutBlocker | null {
  if (state.pricing.length === 0) return problem('Додайте товари з каталогу.');
  if (!state.hasCustomer) return problem('Оберіть клієнта.');
  const noPrice = state.pricing.find((line) => line.noPrice);
  if (noPrice)
    return problem(
      `«${noPrice.productName}»: у клієнта немає ціни на цей товар. Приберіть товар або оберіть іншого клієнта.`,
    );
  const wrong = state.pricing.find((line) => line.issue);
  if (wrong) return problem(`«${wrong.productName}»: ${wrong.issue}`);
  if (state.deliveryDateInvalid) return problem('Перевірте дату доставки.');
  if (state.calculating) return calculating;
  if (state.quoteError) return problem(state.quoteError);
  return state.quoteReady ? null : calculating;
}
