import { buyerSuggestionsSchema } from '../../validators/insights/buyer-suggestions.schemas';

import type { BuyerSuggestions } from '@admin/reports/model';

export const mapBuyerSuggestions = (value: unknown): BuyerSuggestions =>
  buyerSuggestionsSchema.parse(value);
