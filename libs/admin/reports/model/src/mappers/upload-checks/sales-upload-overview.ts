import {
  formatCount,
  formatDayMonth,
  inMonths,
  loadedFigure,
  monthsPeriod,
  runningFigure,
} from './upload-overview';
import { formatDollars, formatSalesMonth } from '../texts/report-format';
import { namesWithoutCodeText } from '../uploads/sales-upload-text';

import type { UploadCheck, UploadFigure } from './upload-overview';
import type { SalesMonth } from '../../entities/sales/sales-month';

const lastDay = (month: string) => {
  const date = new Date(Date.UTC(Number(month.slice(0, 4)), Number(month.slice(5, 7)), 0));
  return date.toISOString().slice(0, 10);
};

/** The months with names without a pair: how many names, «у 2 місяцях 2025». */
const namesWithoutPair = (months: readonly SalesMonth[]) => {
  const affected = months.filter((item) => item.namesWithoutCode > 0);
  const names = affected.reduce((sum, item) => sum + item.namesWithoutCode, 0);
  const years = [...new Set(affected.map((item) => item.month.slice(0, 4)))];
  const where = `${inMonths(affected.length)}${years.length === 1 ? ` ${years[0]}` : ''}`;
  return { names, where };
};

/** The last twelve whole months (or fewer) and their USD turnover. */
const turnoverFigure = (months: readonly SalesMonth[]): UploadFigure => {
  const recent = months
    .filter((item) => item.isWholeMonth)
    .sort((a, b) => a.month.localeCompare(b.month))
    .slice(-12);
  const first = recent[0]?.month;
  const last = recent[recent.length - 1]?.month;
  return {
    label: `Оборот за ${recent.length} міс`,
    value: recent.length ? formatDollars(recent.reduce((sum, item) => sum + item.dollars, 0)) : '—',
    note: first && last ? monthsPeriod(first, last) : 'ще немає повного місяця',
    tone: 'neutral',
    link: null,
  };
};

/**
 * The four cards of «Завантаження даних → Продажі» (spec admin/reports/003 R-36): stored months,
 * the running month, names without a pair (red with a way to «Зіставлення») and USD turnover.
 */
export function salesUploadFigures(months: readonly SalesMonth[]): UploadFigure[] {
  if (months.length === 0) return [];
  const { names, where } = namesWithoutPair(months);
  return [
    loadedFigure(months.map((item) => item.month)),
    runningFigure(months.map((item) => ({ ...item, running: !item.isWholeMonth }))),
    {
      label: 'Назв без пари',
      value: formatCount(names),
      note: names ? `${where} — не потраплять у прогноз` : 'усі назви знайдені',
      tone: names ? 'bad' : 'neutral',
      link: names ? { to: 'matching', label: 'Зіставити' } : null,
    },
    turnoverFigure(months),
  ];
}

/** «Що перевірити» of «Продажі»: only what needs an action, problems first. */
export function salesUploadChecks(months: readonly SalesMonth[]): UploadCheck[] {
  const checks: UploadCheck[] = [];
  const { names, where } = namesWithoutPair(months);
  if (names)
    checks.push({
      tone: 'bad',
      title: namesWithoutCodeText(names),
      text: `${where[0]?.toUpperCase()}${where.slice(1)}. Їх продажі не йдуть у прогноз, доки не зіставите.`,
      link: { to: 'matching', label: 'Зіставити' },
    });
  for (const item of [...months].sort((a, b) => b.month.localeCompare(a.month)))
    if (!item.isWholeMonth)
      checks.push({
        tone: 'warn',
        title: `${formatSalesMonth(item.month)} неповний`,
        text: `Дозавантажте після ${formatDayMonth(lastDay(item.month))} — місяць заміниться.`,
        link: null,
      });
  return checks;
}
