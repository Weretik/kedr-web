import type { components, operations } from '@shared/api-contracts';

export type SalesPeriodDto = components['schemas']['SalesPeriodDto'];
export type YearOverYearDto = components['schemas']['YearOverYearDto'];
export type BuyerFlowDto = components['schemas']['BuyerFlowDto'];
export type YearOverYearQuery = NonNullable<
  operations['getAdminSalesYearOverYear']['parameters']['query']
>;
export type BuyerFlowQuery = NonNullable<
  operations['getAdminSalesBuyerFlow']['parameters']['query']
>;
