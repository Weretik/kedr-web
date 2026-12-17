import { formatSalesMonth } from '../texts/report-format';

import type { SalesUploadResult, UploadedSalesMonth } from '../../entities/sales/sales-month';

const whole = new Intl.NumberFormat('uk-UA');
const plural = new Intl.PluralRules('uk-UA');
const count = (value: number, one: string, few: string, many: string) => {
  const rule = plural.select(value);
  return `${whole.format(value)} ${rule === 'one' ? one : rule === 'few' ? few : many}`;
};

/** A month whose period does not run from the 1st to its last day, such as 1–16 December. */
const isRunning = (month: UploadedSalesMonth) => {
  const year = Number(month.month.slice(0, 4));
  const number = Number(month.month.slice(5, 7));
  const lastDay = new Date(Date.UTC(year, number, 0)).getUTCDate();
  return !month.periodFrom.endsWith('-01') || Number(month.periodTo.slice(8, 10)) !== lastDay;
};

/** «4 назви без пари»: sales names without a 1C code (spec admin/reports/003 R-36). */
export function namesWithoutCodeText(names: number): string {
  return `${count(names, 'назва', 'назви', 'назв')} без пари`;
}

/**
 * What a finished sales upload stored, in one line, and the remarks worth a look: a running
 * month, names not linked to the directory and skipped rows (spec admin/reports/003 R-36).
 */
export function salesUploadText(result: SalesUploadResult): { title: string; remarks: string[] } {
  const title = [
    `Завантажено ${count(result.months.length, 'вкладку', 'вкладки', 'вкладок')}`,
    count(result.lines, 'рядок', 'рядки', 'рядків'),
    count(result.buyers, 'покупець', 'покупці', 'покупців'),
  ].join(', ');
  const remarks: string[] = [];
  const running = result.months.find(isRunning);
  if (running)
    remarks.push(
      `${formatSalesMonth(running.month)} неповний (по ${running.periodTo.slice(8, 10)}.${running.periodTo.slice(5, 7)}) — його показуємо блідим.`,
    );
  if (result.unlinkedProducts + result.unlinkedBuyers > 0)
    remarks.push(
      `Не звʼязано з довідником: товарів ${result.unlinkedProducts}, покупців ${result.unlinkedBuyers}.`,
    );
  if (result.skippedRows)
    remarks.push(
      `Пропущено ${count(result.skippedRows, 'рядок', 'рядки', 'рядків')}: ${result.skippedExamples.join('; ')}`,
    );
  return { title: `${title}.`, remarks };
}

/**
 * The warning above the month table when stored months have names without a pair: each month
 * counts its own names, so a name sold in two months counts twice (KedrStore reports/001 R-17).
 */
export function namesWithoutCodeNote(
  months: readonly { namesWithoutCode: number }[],
): string | null {
  const affected = months.filter((month) => month.namesWithoutCode > 0);
  if (affected.length === 0) return null;
  const names = affected.reduce((sum, month) => sum + month.namesWithoutCode, 0);
  const where = affected.length === 1 ? 'в 1 місяці' : `у ${whole.format(affected.length)} місяцях`;
  return `${namesWithoutCodeText(names)} ${where}: їх немає ні в русі товарів, ні в довіднику, тож їхні продажі не потраплять у прогноз, доки не зіставите.`;
}
