import { periodParamNames } from '@admin/reports/model';

import { reportsPaths } from '../reports.paths';

export interface ReportTab {
  label: string;
  path: string;
}

export interface ReportSection {
  title: string;
  /** Shown in this order; the menu item of the section opens the first one. */
  tabs: readonly ReportTab[];
}

/** The three pages of the menu block «Звіти» and their tabs (spec admin/reports/003 R-38). */
export const reportSections = {
  sales: {
    title: 'Аналіз продажів',
    tabs: [
      { label: 'Огляд', path: reportsPaths.overview },
      { label: 'По місяцях', path: reportsPaths.salesByMonth },
      { label: 'Провисання та понаднорма', path: reportsPaths.deviations },
      { label: 'Нові й втрачені', path: reportsPaths.buyerFlow },
      { label: 'ABC і великі покупці', path: reportsPaths.abc },
      { label: 'Сезонність', path: reportsPaths.seasonality },
      { label: 'Що запропонувати', path: reportsPaths.buyerSuggestions },
    ],
  },
  stock: {
    title: 'Аналіз складу',
    tabs: [
      { label: 'Підсумок', path: reportsPaths.stockSummary },
      { label: 'Залежі', path: reportsPaths.stockSlow },
      { label: 'Закупки', path: reportsPaths.stockPurchases },
      { label: 'Що закупити', path: reportsPaths.stockForecast },
      { label: 'Оборотність', path: reportsPaths.stockTurnover },
      { label: 'Розбіжності', path: reportsPaths.stockDiscrepancies },
    ],
  },
  data: {
    title: 'Дані',
    tabs: [
      { label: 'Завантаження', path: reportsPaths.uploads },
      { label: 'Зіставлення', path: reportsPaths.matching },
      { label: 'Звʼязки назв', path: reportsPaths.nameLinks },
    ],
  },
} as const satisfies Record<string, ReportSection>;

/** The address of another tab: the chosen period stays, the filters of the open tab do not. */
export function tabAddress(path: string, search: string): string {
  const current = new URLSearchParams(search);
  const kept = new URLSearchParams();
  periodParamNames.forEach((name) => {
    const value = current.get(name);
    if (value) kept.set(name, value);
  });
  const query = kept.toString();
  return query ? `${path}?${query}` : path;
}
