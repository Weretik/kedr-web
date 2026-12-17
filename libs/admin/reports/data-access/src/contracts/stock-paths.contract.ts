/**
 * The stock operations of KedrStore spec reports/003 (branch `feat/stock-purchase-analysis`) in the
 * shape of the generated `paths`, until the OpenAPI snapshot has them. Only `api/stock/stock-client.ts`
 * uses this file: `npm run contracts:sync` brings the generated operations, and then the client
 * becomes `apiClient` and this file is removed. Bodies stay `unknown`: the zod schemas check them.
 */
type Json = { headers: Record<string, unknown>; content: { 'application/json': unknown } };
type QueryPart<Query> = [Query] extends [never]
  ? { query?: never }
  : object extends Query
    ? { query?: Query }
    : { query: Query };
type PathPart<Path> = [Path] extends [never] ? { path?: never } : { path: Path };
type BodyPart<Body> = [Body] extends [never]
  ? { requestBody?: never }
  : { requestBody: { content: Body } };
type Operation<Query = never, Path = never, Body = never> = {
  parameters: QueryPart<Query> & PathPart<Path> & { header?: never; cookie?: never };
  responses: { 200: Json };
} & BodyPart<Body>;
type Get<Query = never, Path = never> = {
  parameters: { query?: never; header?: never; path?: never; cookie?: never };
  get: Operation<Query, Path>;
  put?: never;
  post?: never;
  delete?: never;
  options?: never;
  head?: never;
  patch?: never;
  trace?: never;
};

export interface StockListQuery {
  month: string;
  group?: string;
  search?: string;
  page: number;
  pageSize: number;
}
export interface StockPageQuery {
  search?: string;
  page: number;
  pageSize: number;
}
export type SlowQuery = StockListQuery & {
  mode: 'noSales' | 'overYear';
  minMonths: 3 | 6 | 12;
};
export type PurchasesQuery = StockListQuery & { kind: 'over' | 'under' | 'toOrder' };
export type DiscrepanciesQuery = StockListQuery & { direction: 'more' | 'less' };
export type StockAbcQuery = StockListQuery & {
  class: 'A' | 'B' | 'C';
  stability: 'even' | 'jumpy' | 'rare';
};
export interface CodeLinkBody {
  name: string;
  code: string | null;
}

export interface StockPaths {
  '/api/admin/reports/stock/months': Get;
  '/api/admin/reports/stock/groups': Get;
  '/api/admin/reports/stock/uploads': Omit<Get, 'post'> & {
    post: Operation<never, never, { 'multipart/form-data': { file: string } }>;
  };
  '/api/admin/reports/stock/summary': Get<{ month: string }>;
  '/api/admin/reports/stock/slow': Get<SlowQuery>;
  '/api/admin/reports/stock/purchases': Get<PurchasesQuery>;
  '/api/admin/reports/stock/forecast': Get<StockListQuery>;
  '/api/admin/reports/stock/turnover': Get<{ month: string }>;
  '/api/admin/reports/stock/discrepancies': Get<DiscrepanciesQuery>;
  '/api/admin/reports/stock/abc': Get<StockAbcQuery>;
  '/api/admin/reports/stock/products/{code}': Get<{ month?: string }, { code: string }>;
  '/api/admin/reports/stock/codes-without-product': Get<StockPageQuery>;
  '/api/admin/reports/stock/code-links': Omit<Get<StockPageQuery>, 'put'> & {
    put: Operation<never, never, { 'application/json': CodeLinkBody }>;
  };
}
