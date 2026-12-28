import type { components } from '@shared/api-contracts';

/** Provider-owned wire types stay private to this data-access library. */
export type ApiProductDetails = components['schemas']['ProductBySlugDto'];
/** The site reads the page and its rows; the other result fields of the API wrapper are not used. */
export type ApiProductPage = Pick<
  components['schemas']['PagedResultOfListOfProductListRowDto'],
  'pagedInfo' | 'value'
>;
export type ApiProductListItem = components['schemas']['ProductListRowDto'];
export type ApiProductIdentity = Pick<ApiProductListItem, 'id' | 'name' | 'productSlug'>;
export type ApiCatalogRedirect = components['schemas']['CatalogRedirect'];
/** `documents` came with KedrStore spec catalog/016; a backend released before it does not send them. */
export type ApiSiteModel = Omit<components['schemas']['PublicSiteModelDto'], 'documents'> &
  Partial<Pick<components['schemas']['PublicSiteModelDto'], 'documents'>>;
export type ApiSiteModelProduct = components['schemas']['PublicSiteModelProductDto'];
export type ApiSiteModelAxis = components['schemas']['PublicSiteModelAxisDto'];
export type ApiSiteModelAddress = components['schemas']['PublicSiteModelAddressDto'];
export type ApiSiteModelList = components['schemas']['PublicSiteModelListDto'];
export type ApiMerchantFeed = components['schemas']['PublicMerchantFeedDto'];
