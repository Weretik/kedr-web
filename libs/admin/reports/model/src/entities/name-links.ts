/** A product name or a buyer name from the 1C report. */
export type NameLinkKind = 'product' | 'buyer';

/** A report name and the admin product or client it is linked to. */
export interface NameLinkRow {
  key: string;
  name: string;
  /** How many report lines carry this name. */
  lines: number;
  targetCode: string | null;
  targetName: string | null;
  isManual: boolean;
  /** A buyer marked as missing from the admin: 1C does not send it to the site (spec reports/001 R-10). */
  notInAdmin: boolean;
}

export interface NameLinksPage {
  items: NameLinkRow[];
  page: number;
  pageSize: number;
  total: number;
}

export interface NameLinksFilter {
  kind: NameLinkKind;
  onlyUnlinked: boolean;
  search: string;
  page: number;
  pageSize: number;
}

/** An admin product (by code) or client (by 1C code) a name can be linked to. */
export interface LinkCandidate {
  code: string;
  name: string;
}

export interface LinkNameInput {
  kind: NameLinkKind;
  name: string;
  targetCode: string;
}

export interface MarkNotInAdminInput {
  name: string;
}

/** How a buyer marked as missing from the admin reads in the link list. */
export const notInAdminLabel = 'Немає на сайті — 1С не передає';

export const nameLinkKindLabels: Record<NameLinkKind, string> = {
  product: 'Товари',
  buyer: 'Покупці',
};
