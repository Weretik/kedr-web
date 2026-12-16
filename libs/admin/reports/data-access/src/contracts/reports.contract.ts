import type { components, operations } from '@shared/api-contracts';

export type SalesMonthDto = components['schemas']['SalesMonthDto'];
export type UploadSalesMonthDto = components['schemas']['UploadSalesMonthResponse'];
export type SalesByMonthDto = components['schemas']['SalesByMonthDto'];
export type SalesBuyerDto = components['schemas']['SalesBuyerDto'];
export type SalesDeviationsDto = components['schemas']['SalesDeviationsDto'];
export type NameLinksPageDto = components['schemas']['NameLinksPageDto'];
export type LinkCandidateDto = components['schemas']['LinkCandidateDto'];
export type LinkNameBody = components['schemas']['LinkAdminNameRequest'];
export type MarkNotInAdminBody = components['schemas']['MarkAdminNameNotInAdminRequest'];
export type SalesByMonthQuery = NonNullable<
  operations['getAdminSalesByMonth']['parameters']['query']
>;
export type NameLinksQuery = NonNullable<operations['getAdminNameLinks']['parameters']['query']>;
