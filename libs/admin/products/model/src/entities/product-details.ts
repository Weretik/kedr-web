import type { ProductSiteVisibility } from './product-site-visibility';

export interface ProductDetails {
  id: number;
  nameUk: string;
  nameRu: string;
  productSlug: string;
  photo: string;
  scheme: string;
  stock: number;
  categoryId: number | null;
  categoryName: string;
  quantityInPack: number;
  price: number | null;
  inStock: boolean;
  isSale: boolean;
  isNew: boolean;
  /** Shown on the site: the admin's choice, else the 1C flag. */
  exportToSite: boolean;
  exportToSiteOneC: boolean;
  siteVisibility: ProductSiteVisibility;
}
