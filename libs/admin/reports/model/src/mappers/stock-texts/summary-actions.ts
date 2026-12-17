import { formatProducts } from '../insights/insight-text';
import { formatCover, formatPieces } from '../stock-month/stock-format';
import { monthIn } from '../stock-month/stock-month-text';
import { formatDollars } from '../texts/report-format';

import type { StockTone } from './slow-reason';
import type { SummaryAction } from '../../entities/stock-analysis/stock-summary';

/** The page a decision opens: «Залежі», «Закупки» (over or under), «Розбіжності» or «Зіставлення». */
export type SummaryTarget = 'slow' | 'over' | 'under' | 'discrepancies' | 'matching';

export interface SummaryActionText {
  title: string;
  text: string;
  figure: string;
  tone: StockTone;
  target: SummaryTarget;
}

const plural = new Intl.PluralRules('uk-UA');
const words = (count: number, one: string, few: string, many: string) =>
  `${count} ${{ one, few, many }[plural.select(count) as 'one' | 'few' | 'many'] ?? many}`;
/** After «у», «для»: «1 товару», «30 товарів». */
const ofProducts = (count: number) => words(count, 'товару', 'товарів', 'товарів');
const money = (action: SummaryAction, approx = false) =>
  action.dollars === null
    ? String(action.count)
    : `${approx ? '≈ ' : ''}${formatDollars(action.dollars)}`;
const biggest = (action: SummaryAction) =>
  action.example ? ` Найбільше — ${action.example}.` : '';

/** «Що вирішити»: the title, one line and the money of a decision (spec admin/reports/003 R-28). */
export function summaryActionText(action: SummaryAction): SummaryActionText {
  switch (action.kind) {
    case 'slowGroup':
      return {
        title: `Не закуповувати ${action.example ?? ''}`.trim(),
        text:
          action.monthsOfCover === null
            ? 'Група лежить без продажів.'
            : `Запасу на ${formatCover(action.monthsOfCover)} продажів.`,
        figure: money(action),
        tone: 'bad',
        target: 'slow',
      };
    case 'overbought':
      return {
        title: `Зменшити партії: перекупили ${formatProducts(action.count)}`,
        text: `${biggest(action).trim()} Наступні партії — не більше 3 міс продажів.`.trim(),
        figure: money(action),
        tone: 'warn',
        target: 'over',
      };
    case 'slowOverYear':
      return {
        title: 'Розпродати залежі',
        text: `${formatProducts(action.count)} не продавались рік і більше.${biggest(action)}`,
        figure: money(action),
        tone: 'bad',
        target: 'slow',
      };
    case 'slowMonths':
      return {
        title: 'Запропонувати залежі покупцям',
        text: `${formatProducts(action.count)} не продавались 3–12 міс. Запропонуйте тим, хто брав.`,
        figure: money(action),
        tone: 'warn',
        target: 'slow',
      };
    case 'underbought':
      return {
        title: `Тримати мінімум для ${ofProducts(action.count)}, що закінчувались`,
        text: `Через нуль не продали ≈ ${formatPieces(action.pieces ?? 0)}.${biggest(action)}`,
        figure: money(action, true),
        tone: 'warn',
        target: 'under',
      };
    case 'discrepancies':
      return {
        title: 'Доручити перевірити дані',
        text: `${action.month ? `У ${monthIn(action.month)} у` : 'У'} ${ofProducts(action.count)} розхід не дорівнює продажам.`,
        figure: String(action.count),
        tone: 'info',
        target: 'discrepancies',
      };
    case 'namesWithoutCode':
      return {
        title: 'Зіставити назви з продажів',
        text: `${words(action.count, 'назва', 'назви', 'назв')} з продажів без коду 1С.${biggest(action)}`,
        figure: money(action),
        tone: 'info',
        target: 'matching',
      };
  }
}
