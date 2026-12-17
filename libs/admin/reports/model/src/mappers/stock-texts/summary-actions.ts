import { formatProducts } from '../insights/insight-text';
import { formatDollars } from '../texts/report-format';

import type { StockTone } from './slow-reason';
import type { SummaryAction } from '../../entities/stock-analysis/stock-summary';

/** The page a decision opens: «Залежі», «Закупки» (over or under) or «Розбіжності». */
export type SummaryTarget = 'slow' | 'over' | 'under' | 'discrepancies';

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

/** «Що вирішити»: the title, one line and the money of a decision (spec admin/reports/003 R-28). */
export function summaryActionText(action: SummaryAction): SummaryActionText {
  switch (action.kind) {
    case 'stopBuying':
      return {
        title: `Не закуповувати ${action.example ?? ''}`.trim(),
        text: `Запасу на ${words(action.months ?? 0, 'місяць', 'місяці', 'місяців')} продажів.`,
        figure: money(action),
        tone: 'bad',
        target: 'slow',
      };
    case 'smallerBatches':
      return {
        title: `Зменшити партії: перекупили ${formatProducts(action.count)}`,
        text: `${action.example ? `Найбільше — ${action.example}. ` : ''}Наступні партії — не більше 3 міс продажів.`,
        figure: money(action),
        tone: 'warn',
        target: 'over',
      };
    case 'sellSlow': {
      const year = action.months ?? 0;
      return {
        title: 'Розпродати або запропонувати залежі',
        text: `${formatProducts(year)} не продавались рік і більше, ще ${action.count - year} — 3–12 міс. Запропонуйте тим, хто брав.`,
        figure: money(action),
        tone: 'bad',
        target: 'slow',
      };
    }
    case 'keepMinimum':
      return {
        title: `Тримати мінімум для ${ofProducts(action.count)}, що закінчувались`,
        text: action.example
          ? `Наприклад, ${action.example} — беруть ${action.quantity ?? 0} шт на місяць.`
          : 'На складі був нуль, а товар беруть щомісяця.',
        figure: money(action, true),
        tone: 'warn',
        target: 'under',
      };
    case 'checkData': {
      const names = action.quantity ?? 0;
      return {
        title: 'Доручити перевірити дані',
        text: `У ${ofProducts(action.count)} розхід не дорівнює продажам.${names ? ` ${words(names, 'назва', 'назви', 'назв')} з продажів не зіставлені.` : ''}`,
        figure: names ? `${action.count} + ${names}` : String(action.count),
        tone: 'info',
        target: 'discrepancies',
      };
    }
  }
}
