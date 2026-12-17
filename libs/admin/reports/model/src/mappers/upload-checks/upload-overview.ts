import { monthGenitive, shortMonth } from '../stock-month/stock-month-text';

/** Where a card or a check leads: «Зіставлення», its codes list, «Розбіжності», «Звʼязати назви». */
export type UploadLinkTarget = 'matching' | 'codes' | 'discrepancies' | 'nameLinks';

/** The address of every link target, given by the page. */
export type UploadHrefs = Record<UploadLinkTarget, string>;

export interface UploadLink {
  to: UploadLinkTarget;
  label: string;
}

/** A card of «Завантаження даних»: red only when it needs an action (spec admin/reports/003 R-36). */
export interface UploadFigure {
  label: string;
  value: string;
  note: string;
  tone: 'bad' | 'neutral';
  link: UploadLink | null;
}

/** A line of «Що перевірити»: a problem (red) or a warning (amber) with a short reason. */
export interface UploadCheck {
  tone: 'bad' | 'warn';
  title: string;
  text: string;
  link: UploadLink | null;
}

const whole = new Intl.NumberFormat('uk-UA');
const plural = new Intl.PluralRules('uk-UA');

/** «24 місяці», «1 вкладка», «18 599 рядків». */
export const countOf = (value: number, one: string, few: string, many: string) => {
  const rule = plural.select(value);
  return `${whole.format(value)} ${rule === 'one' ? one : rule === 'few' ? few : many}`;
};

/** «у 2 місяцях», «в 1 місяці». */
export const inMonths = (value: number) =>
  value === 1 ? 'в 1 місяці' : `у ${whole.format(value)} місяцях`;

export const formatCount = (value: number) => whole.format(value);

const longNames = [
  'січень',
  'лютий',
  'березень',
  'квітень',
  'травень',
  'червень',
  'липень',
  'серпень',
  'вересень',
  'жовтень',
  'листопад',
  'грудень',
];

/** «грудень» for `2026-12-01`. */
export const longMonth = (month: string) => longNames[Number(month.slice(5, 7)) - 1] ?? '';

/** «16 грудня» for `2026-12-16`. */
export function formatDayMonth(date: string): string {
  return `${Number(date.slice(8, 10))} ${monthGenitive(date)}`;
}

const range = (first: string, last: string, name: (month: string) => string) => {
  const [from, to] = [first.slice(0, 4), last.slice(0, 4)];
  if (first === last) return `${name(first)} ${from}`;
  return from === to
    ? `${name(first)} – ${name(last)} ${to}`
    : `${name(first)} ${from} – ${name(last)} ${to}`;
};

/** «січень 2025 – грудень 2026», or «січень – грудень 2026» inside one year. */
export const monthsPeriod = (first: string, last: string) => range(first, last, longMonth);

export interface UploadedMonths {
  count: number;
  /** The green plate: «24 місяці · січ 2025 – гру 2026». */
  plate: string;
  /** «січень 2025 – грудень 2026». */
  period: string;
}

/** How many months are stored and which (spec admin/reports/003 R-36). */
export function uploadedMonths(months: readonly string[]): UploadedMonths | null {
  if (months.length === 0) return null;
  const sorted = [...months].sort();
  const first = sorted[0] ?? '';
  const last = sorted[sorted.length - 1] ?? '';
  return {
    count: sorted.length,
    plate: `${countOf(sorted.length, 'місяць', 'місяці', 'місяців')} · ${range(first, last, shortMonth)}`,
    period: monthsPeriod(first, last),
  };
}

/** «Завантажено: 24 міс». */
export function loadedFigure(months: readonly string[]): UploadFigure {
  const stored = uploadedMonths(months);
  return {
    label: 'Завантажено',
    value: `${stored?.count ?? 0} міс`,
    note: stored?.period ?? '',
    tone: 'neutral',
    link: null,
  };
}

/** «Неповний місяць: грудень», or the newest month when every month is whole. */
export function runningFigure(
  months: readonly { month: string; periodTo: string; running: boolean }[],
): UploadFigure {
  const sorted = [...months].sort((a, b) => b.month.localeCompare(a.month));
  const running = sorted.find((item) => item.running);
  const shown = running ?? sorted[0];
  return {
    label: running ? 'Неповний місяць' : 'Останній місяць',
    value: shown ? longMonth(shown.month) : '—',
    note: !shown
      ? ''
      : running
        ? `по ${formatDayMonth(shown.periodTo)}, в аналізі блідий`
        : `повний, по ${formatDayMonth(shown.periodTo)}`,
    tone: 'neutral',
    link: null,
  };
}
