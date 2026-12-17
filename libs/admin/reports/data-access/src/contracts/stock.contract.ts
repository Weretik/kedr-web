import type { operations } from '@shared/api-contracts';

type Query<Name extends keyof operations> = NonNullable<operations[Name]['parameters']['query']>;

export type StockSlowQuery = Query<'getAdminSlowStock'>;
export type StockPurchasesQuery = Query<'getAdminStockPurchases'>;
export type StockForecastQuery = Query<'getAdminStockForecast'>;
export type StockTurnoverQuery = Query<'getAdminStockTurnover'>;
export type StockDiscrepanciesQuery = Query<'getAdminStockDiscrepancies'>;
export type StockAbcQuery = Query<'getAdminStockAbc'>;
export type StockPageQuery = Query<'getAdminStockCodeLinks'>;
export type StockListQuery = StockForecastQuery;
