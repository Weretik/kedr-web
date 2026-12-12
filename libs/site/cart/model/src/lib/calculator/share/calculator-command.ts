import { buildCheckoutCommand } from '../../checkout/checkout-command';

import type { CartLine } from '../../cart/cart-types';
import type { CheckoutCommandParseResult, CheckoutDraft } from '../../checkout/checkout-types';
import type { CalculatorLine } from '../lines/calculator-types';

/** The existing quick-order command from the orderable lines only, with their current prices. */
export function buildCalculatorCommand(
  draft: CheckoutDraft,
  lines: readonly CalculatorLine[],
): CheckoutCommandParseResult {
  const cartLines: CartLine[] = lines.flatMap((line) =>
    line.status === 'orderable' && line.product?.unitPrice
      ? [
          {
            variantId: String(line.entry.code),
            quantity: line.entry.quantity,
            snapshot: {
              title: line.product.title,
              unitPrice: line.product.unitPrice,
              currency: 'UAH',
              slug: line.product.slug,
            },
          },
        ]
      : [],
  );
  return buildCheckoutCommand(draft, cartLines);
}
