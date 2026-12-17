import type { StockUploadResult } from '../../entities/stock-data/stock-month';

const whole = new Intl.NumberFormat('uk-UA');
const plural = new Intl.PluralRules('uk-UA');
const count = (value: number, one: string, few: string, many: string) => {
  const rule = plural.select(value);
  return `${whole.format(value)} ${rule === 'one' ? one : rule === 'few' ? few : many}`;
};

/**
 * What a finished movement upload stored, in one line, and the remarks worth a look: negative
 * rows and skipped rows (spec admin/reports/003 R-36). No remark means nothing to check.
 */
export function stockUploadText(result: StockUploadResult): { title: string; remarks: string[] } {
  const partial = result.months.find((month) => month.isPartial);
  const title = [
    `Завантажено ${count(result.months.length, 'вкладку', 'вкладки', 'вкладок')}`,
    count(result.rows, 'рядок', 'рядки', 'рядків'),
    count(result.codes, 'код', 'коди', 'кодів'),
  ].join(', ');
  const remarks: string[] = [];
  if (partial) remarks.push('Останній місяць неповний — його показуємо блідим.');
  if (result.newCodes) remarks.push(`Нових кодів: ${whole.format(result.newCodes)}.`);
  if (result.negativeRows)
    remarks.push(`Рядків з від'ємним приходом або розходом: ${whole.format(result.negativeRows)}.`);
  if (result.skippedRows)
    remarks.push(
      `Пропущено ${count(result.skippedRows, 'рядок', 'рядки', 'рядків')}: ${result.skippedExamples.join('; ')}`,
    );
  return { title: `${title}.`, remarks };
}
