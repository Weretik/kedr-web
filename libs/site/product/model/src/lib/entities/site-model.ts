/** One switch value of a model axis; `key` is the value slug used in the page query. */
export type SiteModelAxisValue = {
  key: string;
  name: string;
  hex: string | null;
  textureUrl: string | null;
};

/** A switcher of the model page (color, size, side). */
export type SiteModelAxis = {
  /** Attribute code (`color`, `size`, `side`); slugs can be renamed, codes cannot. */
  code: string;
  slug: string;
  name: string;
  display: 'swatch' | 'button';
  values: SiteModelAxisValue[];
};

/** Axis slug → value key. */
export type SiteModelSelection = Readonly<Record<string, string>>;

/** One on-site product of the model with its axis values. */
export type SiteModelProduct = {
  sku: string;
  name: string;
  slug: string;
  photoUrl: string | null;
  price: number | null;
  inStock: boolean;
  isMain: boolean;
  selection: SiteModelSelection;
};

export type SiteModelTexts = {
  shortDescription: string;
  /** Plain text of `descriptionHtml`, for the meta description. */
  description: string;
  descriptionHtml: string;
  seoTitle: string;
  seoDescription: string;
};

export type SiteModelCharacteristic = { name: string; values: string[] };

/** A PDF the visitor downloads; `id` stays when the admin replaces the file (spec site/product/004). */
export type SiteModelDocument = { id: number; title: string; sizeBytes: number };

/** One document with the CDN address its file is read from; only the server sees it. */
export type SiteModelDocumentFile = SiteModelDocument & { url: string };

export type SiteModelDocumentResult =
  | { kind: 'ok'; document: SiteModelDocumentFile; isClosedFromSearch: boolean }
  /** The model has a new address: permanent redirect to the same document there. */
  | { kind: 'moved'; modelSlug: string }
  | { kind: 'not-found' }
  | { kind: 'unavailable' };

/**
 * A site page that joins 1C products (spec site/product/002). `isAccepted` false is a product shown as a model of
 * its own: the page stays the product page.
 */
export type SiteModel = {
  slug: string;
  name: string;
  isAccepted: boolean;
  categorySlug: string;
  texts: SiteModelTexts;
  mainProductSlug: string | null;
  axes: SiteModelAxis[];
  /** In stock first, then by name. */
  products: SiteModelProduct[];
  characteristics: SiteModelCharacteristic[];
  /** In the admin's order; empty when the model has no files. */
  documents: SiteModelDocument[];
  /** The category is closed from search in the admin: the page is `noindex` and out of the sitemap. */
  isClosedFromSearch: boolean;
};

export type SiteModelResult =
  | { kind: 'ok'; model: SiteModel }
  /** A former model slug or a product inside an accepted model: permanent redirect to the model. */
  | { kind: 'moved'; modelSlug: string; selection: SiteModelSelection }
  | { kind: 'not-found' }
  | { kind: 'unavailable' };
