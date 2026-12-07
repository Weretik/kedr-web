import type { SiteModelSelection } from './site-model';

/** One product of the Google Merchant feed (spec site/product/003), as the backend selects it. */
export type MerchantFeedItem = {
  /** 1C code: the feed item id. */
  sku: string;
  title: string;
  /** The model text the admin wrote; empty when none is written. */
  description: string;
  /** The page that shows the product: its model, or the product's own slug. */
  modelSlug: string;
  /** Axis slug → value key that chooses the product on the model page. */
  selection: SiteModelSelection;
  /** The model slug when a model has several products. */
  groupId: string | null;
  photoUrl: string;
  /** Retail price in UAH. */
  price: number;
  inStock: boolean;
  /** Shown category names, the root first. */
  categoryPath: readonly string[];
  /** 1C «Производитель»; `null` when 1C has none. */
  brand: string | null;
};

export type MerchantFeedResult =
  { kind: 'ok'; items: MerchantFeedItem[] } | { kind: 'unavailable' };
