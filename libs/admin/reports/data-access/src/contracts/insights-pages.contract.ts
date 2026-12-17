import type { operations } from '@shared/api-contracts';

/** Queries of «ABC», «Сезонність» and «Що запропонувати» (KedrStore spec reports/002, R-19…R-21). */
export type SalesAbcQuery = NonNullable<operations['getAdminSalesAbc']['parameters']['query']>;
export type SeasonalityQuery = NonNullable<
  operations['getAdminSalesSeasonality']['parameters']['query']
>;
export type BuyerSuggestionsQuery = NonNullable<
  operations['getAdminSalesBuyerSuggestions']['parameters']['query']
>;
