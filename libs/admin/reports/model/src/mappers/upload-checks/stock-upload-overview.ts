import {
  countOf,
  formatCount,
  inMonths,
  loadedFigure,
  longMonth,
  runningFigure,
} from './upload-overview';
import { monthGenitive, monthYearGenitive } from '../stock-month/stock-month-text';
import { formatMonthTitle, formatSalesMonth } from '../texts/report-format';

import type { UploadCheck, UploadFigure } from './upload-overview';
import type { StockMonth } from '../../entities/stock-data/stock-month';

const oldestFirst = (months: readonly StockMonth[]) =>
  [...months].sort((a, b) => a.month.localeCompare(b.month));

const yearsOf = (months: readonly StockMonth[]) => new Set(months.map((m) => m.month.slice(0, 4)));

/** New codes of every month after the first: in the first month every code is new. */
const newCodesFigure = (sorted: readonly StockMonth[]): UploadFigure => {
  const [first, ...rest] = sorted;
  const codes = rest.reduce((sum, item) => sum + item.newCodes, 0);
  const sameYear = first && yearsOf(sorted).size === 1;
  return {
    label: 'Нових кодів',
    value: formatCount(codes),
    note:
      !first || rest.length === 0
        ? 'порахуємо з другого місяця'
        : `з’явились після ${sameYear ? monthGenitive(first.month) : monthYearGenitive(first.month)}`,
    tone: 'neutral',
    link: codes ? { to: 'codes', label: 'Коди без товару' } : null,
  };
};

/**
 * The four cards of «Завантаження даних → Рух товарів» (spec admin/reports/003 R-36): stored
 * months, the running month, negative rows (red when any) and the codes that appeared later.
 */
export function stockUploadFigures(months: readonly StockMonth[]): UploadFigure[] {
  if (months.length === 0) return [];
  const sorted = oldestFirst(months);
  const negative = sorted.reduce((sum, item) => sum + item.negativeRows, 0);
  return [
    loadedFigure(sorted.map((item) => item.month)),
    runningFigure(sorted.map((item) => ({ ...item, running: item.isPartial }))),
    {
      label: 'Від’ємні рядки',
      value: formatCount(negative),
      note: negative ? 'повернення або виправлення документів' : 'немає',
      tone: negative ? 'bad' : 'neutral',
      link: null,
    },
    newCodesFigure(sorted),
  ];
}

/**
 * «Що перевірити» of «Рух товарів»: negative rows, months whose start is not the end of the month
 * before, and the movement of last year when only one year is stored.
 */
export function stockUploadChecks(months: readonly StockMonth[]): UploadCheck[] {
  if (months.length === 0) return [];
  const sorted = oldestFirst(months);
  const years = yearsOf(sorted);
  const checks: UploadCheck[] = [];
  const negative = sorted.filter((item) => item.negativeRows > 0);
  const rows = negative.reduce((sum, item) => sum + item.negativeRows, 0);
  if (rows) {
    const where =
      negative.length === sorted.length && sorted.length > 1
        ? `У всіх ${formatCount(sorted.length)} місяцях`
        : `${inMonths(negative.length)[0]?.toUpperCase()}${inMonths(negative.length).slice(1)}`;
    checks.push({
      tone: 'bad',
      title: `${countOf(rows, 'рядок', 'рядки', 'рядків')} з від’ємним приходом чи розходом`,
      text: `${where}. Беруться як є, видно в «Розбіжностях».`,
      link: { to: 'discrepancies', label: 'Розбіжності' },
    });
  }
  sorted.forEach((item, index) => {
    const previous = sorted[index - 1];
    if (!previous || !item.startMismatches) return;
    const name = years.size === 1 ? formatMonthTitle(item.month) : formatSalesMonth(item.month);
    checks.push({
      tone: 'bad',
      title: `${name}: ${countOf(item.startMismatches, 'код', 'коди', 'кодів')}, у яких початок ≠ кінцю ${monthGenitive(previous.month)}`,
      text: `Перевірте документи за ${longMonth(item.month)} в 1С.`,
      link: null,
    });
  });
  if (years.size === 1)
    checks.push({
      tone: 'warn',
      title: `Рух за ${Number([...years][0]) - 1} не завантажено`,
      text: 'З ним точніші залежі за 12 міс і прогноз.',
      link: null,
    });
  return checks;
}
