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

export const nameLinkKindLabels: Record<NameLinkKind, string> = {
  product: 'Товари',
  buyer: 'Покупці',
};
