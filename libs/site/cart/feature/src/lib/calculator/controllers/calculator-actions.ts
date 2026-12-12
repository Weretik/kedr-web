import { getProductPurchaseMode } from '@site/product/model';

import type { CalculatorSubmitAction } from '../state/calculator-order';
import type { CalculatorSearchResult } from '@site/cart/data-access';
import type { CalculatorProduct, CalculatorPurchaseMode, PasteLookups } from '@site/cart/model';

/** Server Functions the page hands to the client island; tests pass fakes. */
export interface CalculatorActions {
  search: (input: unknown) => Promise<CalculatorSearchResult>;
  lookup: (input: unknown) => Promise<PasteLookups | null>;
  submit: CalculatorSubmitAction;
}

/** The product domain's purchase policy decides whether a found product can be ordered now. */
export const calculatorPurchaseMode = (product: CalculatorProduct): CalculatorPurchaseMode =>
  getProductPurchaseMode({ price: product.unitPrice, inStock: product.inStock });
