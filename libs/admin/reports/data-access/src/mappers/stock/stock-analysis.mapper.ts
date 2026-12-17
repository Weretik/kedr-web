import { toAmount } from './stock-checks.mapper';
import {
  stockSummarySchema,
  stockTurnoverSchema,
  turnoverGroupSchema,
} from '../../validators/stock/stock-analysis.schemas';
import { stockForecastSchema } from '../../validators/stock/stock-lists.schemas';

import type {
  StockForecast,
  StockSummary,
  StockTurnover,
  TurnoverGroup,
} from '@admin/reports/model';
import type { z } from 'zod';

/** A percent of the backend as the page's fraction: 8 → 0.08. */
const fraction = (percent: number | null) => (percent === null ? null : percent / 100);

/** `YYYY-MM-01` moved by whole months. */
export function shiftMonth(month: string, by: number): string {
  const [year = 0, number = 1] = month.split('-').map(Number);
  const index = year * 12 + number - 1 + by;
  return `${Math.floor(index / 12)}-${String((index % 12) + 1).padStart(2, '0')}-01`;
}

/** «Склад: підсумок» (KedrStore reports/003 S-20). */
export const mapStockSummary = (value: unknown): StockSummary => {
  const dto = stockSummarySchema.parse(value);
  const { stock, slow } = dto.tiles;
  return {
    month: dto.month,
    from: dto.windowMonths[0] ?? dto.month,
    stock: {
      quantity: stock.pieces,
      dollars: stock.dollars,
      change: fraction(stock.changeFromPrevious),
      changeFromFirst: fraction(stock.changeFromFirst),
    },
    slow: {
      count: slow.count,
      dollars: slow.dollars,
      change: fraction(slow.change),
      highestOfWindow: slow.isWindowHighest,
    },
    lost: toAmount(dto.tiles.underbought),
    overbought: toAmount(dto.tiles.overbought),
    series: dto.series,
    storeCoverMonths: dto.storeMonthsOfCover,
    groups: dto.groups.map((group) => ({
      group: group.group,
      stockDollars: group.stockDollars,
      coverMonths: group.monthsOfCover,
    })),
    actions: dto.actions,
    top: dto.top,
  };
};

const toGroup = ({
  monthsOfCover,
  ...group
}: z.infer<typeof turnoverGroupSchema>): TurnoverGroup => ({
  ...group,
  coverMonths: monthsOfCover,
});

/** «Оборотність» (S-18). */
export const mapStockTurnover = (value: unknown): StockTurnover => {
  const dto = stockTurnoverSchema.parse(value);
  return {
    month: dto.month,
    from: dto.windowMonths[0] ?? dto.month,
    store: dto.store,
    longGroups: { count: dto.slowGroups.count, dollars: dto.slowGroups.stockDollars },
    slowest: dto.slowest ? toGroup(dto.slowest) : null,
    groups: dto.groups.map(toGroup),
    page: dto.page,
    pageSize: dto.pageSize,
    total: dto.total,
  };
};

/** The dollars of every stored sales month by year as the chart's months. */
const seasonSales = (years: z.infer<typeof stockForecastSchema>['seasonality']['years']) =>
  years.flatMap(({ year, dollars }) =>
    dollars.flatMap((amount, index) =>
      amount === null
        ? []
        : [
            {
              month: `${year}-${String(index + 1).padStart(2, '0')}-01`,
              dollars: amount,
              isPartial: false,
            },
          ],
    ),
  );

/** «Що закупити» for the target month (S-16, S-17): averages over the 12 months up to the base. */
export const mapStockForecast = (value: unknown): StockForecast => {
  const dto = stockForecastSchema.parse(value);
  const index = dto.seasonality.index;
  const target = Number(dto.targetMonth.slice(5, 7)) - 1;
  return {
    month: dto.targetMonth,
    basedFrom: shiftMonth(dto.baseMonth, -11),
    basedTo: dto.baseMonth,
    buy: { count: dto.cards.count, quantity: dto.cards.pieces, dollars: dto.cards.dollars },
    seasonIndex: 1 + dto.cards.targetChange / 100,
    nextIndexes: [1, 2].map((step) => index[(target + step) % 12] ?? 1),
    skipped: { toOrder: dto.cards.toOrderLeftOut, slow: dto.cards.slowLeftOut },
    season: index,
    sales: seasonSales(dto.seasonality.years),
    items: dto.rows.map((row) => ({
      code: row.code,
      name: row.name,
      group: row.group,
      stock: row.stockNow,
      average: row.averagePerMonth,
      median: row.medianPerMonth,
      sameMonthLastYear: row.soldSameMonthLastYear,
      forecast: row.forecast,
      daysOfStock: row.daysOfStock,
      buy: row.buy,
      dollars: row.buyDollars,
    })),
    page: dto.page,
    pageSize: dto.pageSize,
    total: dto.total,
  };
};
