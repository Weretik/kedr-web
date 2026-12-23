import { formatMoney } from '@admin/shared/money';

import type { SiteModelProblem } from './site-model-problem';

export type SiteModelStatus = 'proposed' | 'accepted';
export type SiteModelLanguage = 'uk' | 'ru';
export type SiteModelAxisDisplay = 'swatch' | 'button' | 'checkbox';

/** A switcher of the model page: the attribute that tells its products apart. */
export interface SiteModelAxis {
  attributeId: number;
  code: string;
  name: string;
  display: SiteModelAxisDisplay;
  /** False when automation only offers it to a proposal. */
  isSaved: boolean;
}

export interface SiteModelProductValue {
  attributeId: number;
  valueId: number | null;
  name: string | null;
  isManual: boolean;
}

export interface SiteModelProduct {
  productId: number;
  /** The original 1C name; never changed. */
  name: string;
  slug: string;
  photo: string;
  retailPrice: number | null;
  inStock: boolean;
  /** On the site: the admin's choice, else the 1C flag. */
  exportToSite: boolean;
  /** The admin's «Показувати на сайті» choice (products spec 002). */
  siteVisibility: 'asOneC' | 'shown' | 'hidden';
  isMain: boolean;
  /** One per axis, in axis order. */
  values: readonly SiteModelProductValue[];
  problems: readonly SiteModelProblem[];
}

export interface SiteModelText {
  language: SiteModelLanguage;
  shortDescription: string;
  /** Formatted full description, sanitized by the backend. */
  descriptionHtml: string;
  seoTitle: string;
  seoDescription: string;
  /** Row version the next save sends back (0 until first saved); a newer save answers 409. */
  version: number;
}

export type SiteModelTextInput = Omit<SiteModelText, 'language' | 'version'>;

/** Text limits of the backend contract. */
export const siteModelTextLimits: Record<keyof SiteModelTextInput, number> = {
  shortDescription: 500,
  descriptionHtml: 20000,
  seoTitle: 120,
  seoDescription: 320,
};

/** A value shared by all on-site products of a model, shown as a characteristic. */
export interface SiteModelCharacteristic {
  attributeId: number;
  name: string;
  values: readonly string[];
}

/** The model card. */
export interface SiteModel {
  id: number;
  categoryId: number;
  categoryName: string;
  name: string;
  slug: string;
  status: SiteModelStatus;
  acceptedAt: string | null;
  acceptedBy: string | null;
  mainProductId: number | null;
  axes: readonly SiteModelAxis[];
  products: readonly SiteModelProduct[];
  texts: readonly SiteModelText[];
  characteristics: readonly SiteModelCharacteristic[];
  problems: readonly SiteModelProblem[];
  /** 1C categories of its products that differ from the site category; not shown in the admin. */
  oneCCategories: readonly string[];
}

/** The texts of one language; empty texts when nothing is saved. */
export function siteModelText(model: SiteModel, language: SiteModelLanguage): SiteModelTextInput {
  const text = model.texts.find((item) => item.language === language);
  return {
    shortDescription: text?.shortDescription ?? '',
    descriptionHtml: text?.descriptionHtml ?? '',
    seoTitle: text?.seoTitle ?? '',
    seoDescription: text?.seoDescription ?? '',
  };
}

/** Every problem of the card: the model's own and those of its products, each once. */
export function siteModelAllProblems(model: SiteModel): SiteModelProblem[] {
  return [
    ...new Set([...model.problems, ...model.products.flatMap((product) => product.problems)]),
  ];
}

/** A retail price for a table cell; «—» without one. Site retail prices are always in hryvnias. */
export function formatSitePrice(price: number | null): string {
  return price === null ? '—' : formatMoney(price, 'UAH');
}

/** The site mark of a model product row: a manual choice is named (products spec 002 R-004). */
export function siteVisibilityNote(product: SiteModelProduct): string {
  if (product.siteVisibility === 'shown') return ' · на сайті вручну';
  if (product.siteVisibility === 'hidden') return ' · прибрано з сайту вручну';
  return product.exportToSite ? '' : ' · не на сайті';
}
