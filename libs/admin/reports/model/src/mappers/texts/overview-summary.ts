import { formatDollars, formatSalesMonth, formatSignedDollars } from './report-format';

import type { ComparisonBase } from '../../entities/sales/sales-deviations';
import type { OverviewFigure, SalesOverview } from '../../entities/sales/sales-overview';

/** One line of «Головне за місяць»: a short tag and a sentence; good is green, bad is red. */
export interface SummaryLine {
  tag: string;
  text: string;
  tone: 'good' | 'bad';
}

const percent = (current: number, base: number) => Math.round(((current - base) / base) * 100);
const signed = (value: number) =>
  value > 0 ? `+${value}` : value < 0 ? `−${Math.abs(value)}` : '0';

/** 3–5 sentences about the month from the overview numbers (owner 2026-12-16, «Огляд»). */
export function overviewSummary(overview: SalesOverview): SummaryLine[] {
  const lines: SummaryLine[] = [];
  const { turnover } = overview;
  const part = overview.isWholeMonth ? '' : ' (місяць ще не повний, порівнюємо ті самі дні)';
  if (turnover.usual > 0) {
    const change = percent(turnover.current, turnover.usual);
    const diff = turnover.current - turnover.usual;
    lines.push({
      tag: `${signed(change)} %`,
      text: `Оборот ${formatDollars(turnover.current)} — ${diff >= 0 ? 'вище' : 'нижче'} звичайного на ${formatDollars(Math.abs(diff))}${part}.`,
      tone: diff >= 0 ? 'good' : 'bad',
    });
  }
  const decline = overview.productDrivers.decline[0];
  if (decline)
    lines.push({
      tag: formatSignedDollars(decline.difference),
      text: `Найбільше просів товар ${decline.name}.`,
      tone: 'bad',
    });
  const growth = overview.productDrivers.growth[0];
  if (growth)
    lines.push({
      tag: formatSignedDollars(growth.difference),
      text: `Найбільше зріс товар ${growth.name}.`,
      tone: 'good',
    });
  if (overview.lostBuyersTotal > 0) {
    const usual = overview.lostBuyers.reduce((total, buyer) => total + buyer.usual, 0);
    lines.push({
      tag: String(overview.lostBuyersTotal),
      text: `постійних покупців нічого не взяли — зазвичай це ${formatDollars(usual)} на місяць.`,
      tone: 'bad',
    });
  }
  if (turnover.lastYear !== null && turnover.lastYear > 0 && overview.lastYearMonth) {
    const change = percent(turnover.current, turnover.lastYear);
    lines.push({
      tag: `${signed(change)} %`,
      text: `до ${formatSalesMonth(overview.lastYearMonth).toLowerCase()}: тоді ${formatDollars(turnover.lastYear)}.`,
      tone: change >= 0 ? 'good' : 'bad',
    });
  }
  return lines.slice(0, 5);
}

/** «+6 % до звичайного», «−4 рік до року»: money in percent, counts in pieces; null with nothing to compare. */
export function figureDelta(
  figure: OverviewFigure,
  base: ComparisonBase,
  kind: 'money' | 'count',
): { text: string; good: boolean } | null {
  const against = base === 'lastYear' ? figure.lastYear : figure.usual;
  if (against === null || against === 0) return null;
  const diff = figure.current - against;
  const value = kind === 'money' ? Math.round((diff / against) * 100) : Math.round(diff);
  const tail = base === 'lastYear' ? 'рік до року' : 'до звичайного';
  return { text: `${signed(value)}${kind === 'money' ? ' %' : ''} ${tail}`, good: diff >= 0 };
}
