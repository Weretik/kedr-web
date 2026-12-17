const monthNames = [
  'Січень',
  'Лютий',
  'Березень',
  'Квітень',
  'Травень',
  'Червень',
  'Липень',
  'Серпень',
  'Вересень',
  'Жовтень',
  'Листопад',
  'Грудень',
];
const shortMonthNames = [
  'січ',
  'лют',
  'бер',
  'кві',
  'тра',
  'чер',
  'лип',
  'сер',
  'вер',
  'жов',
  'лис',
  'гру',
];

const toMonthNames = [
  'січня',
  'лютого',
  'березня',
  'квітня',
  'травня',
  'червня',
  'липня',
  'серпня',
  'вересня',
  'жовтня',
  'листопада',
  'грудня',
];

const partsOf = (date: string) => {
  const [year = '', month = '1', day = '1'] = date.slice(0, 10).split('-');
  return { day, month: Number(month), year };
};

const quantityFormat = new Intl.NumberFormat('uk-UA', { maximumFractionDigits: 3 });
const percentFormat = new Intl.NumberFormat('uk-UA', { maximumFractionDigits: 1 });

/** «Грудень 2026» for `2026-12-01`. */
export function formatSalesMonth(month: string): string {
  const { month: number, year } = partsOf(month);
  return `${monthNames[number - 1] ?? ''} ${year}`;
}

/** «до листопада 2025»: what a figure is compared with. */
export function formatToMonth(month: string): string {
  const { month: number, year } = partsOf(month);
  return `до ${toMonthNames[number - 1] ?? ''} ${year}`;
}

/** «Листопад»: the chosen month as a column or card title. */
export function formatMonthTitle(month: string): string {
  return monthNames[partsOf(month).month - 1] ?? '';
}

/** «гру»: a column heading when the year is chosen above the table. */
export function formatMonthName(month: string): string {
  return shortMonthNames[partsOf(month).month - 1] ?? '';
}

/** «гру 26»: a narrow column heading. */
export function formatShortMonth(month: string): string {
  const { month: number, year } = partsOf(month);
  return `${shortMonthNames[number - 1] ?? ''} ${year.slice(2)}`;
}

const formatDay = (date: string) => {
  const { day, month, year } = partsOf(date);
  return `${day}.${String(month).padStart(2, '0')}.${year}`;
};

/** «01.12.2026 – 16.12.2026». */
export function formatReportPeriod(from: string, to: string): string {
  return `${formatDay(from)} – ${formatDay(to)}`;
}

export function formatQuantity(value: number): string {
  return quantityFormat.format(value);
}

/** «+35 %», «−40,5 %»; a dash when there is no usual amount to compare with. */
export function formatPercent(value: number | null): string {
  if (value === null) return '—';
  const sign = value > 0 ? '+' : value < 0 ? '−' : '';
  return `${sign}${percentFormat.format(Math.abs(value))} %`;
}

const uploadedFormat = new Intl.DateTimeFormat('uk-UA', {
  dateStyle: 'short',
  timeStyle: 'short',
  timeZone: 'Europe/Kyiv',
});

/** Upload time in Kyiv, «16.12.26, 12:00». */
export function formatUploadedAt(value: string): string {
  return uploadedFormat.format(new Date(value));
}

const dollarFormat = new Intl.NumberFormat('uk-UA', { maximumFractionDigits: 0 });

/** «41 200 $»: whole dollars, thousands split by a narrow no-break space (spec 002 R-24). */
export function formatDollars(value: number): string {
  const rounded = Math.round(value);
  const digits = dollarFormat.format(Math.abs(rounded)).replace(/\s/g, '\u202f');
  return `${rounded < 0 ? '−' : ''}${digits} $`;
}

/** A chart axis: «300 тис $», «1,2 млн $», «800 $». */
export function formatDollarsAxis(value: number): string {
  const size = Math.abs(value);
  if (size >= 1_000_000) return `${(value / 1_000_000).toFixed(1).replace('.', ',')} млн $`;
  if (size >= 1_000) return `${Math.round(value / 1_000)} тис $`;
  return `${Math.round(value)} $`;
}

/** «+1 200 $», «−1 910 $», «0 $». */
export function formatSignedDollars(value: number): string {
  const rounded = Math.round(value);
  const text = formatDollars(Math.abs(rounded));
  if (rounded > 0) return `+${text}`;
  return rounded < 0 ? `−${text}` : text;
}
