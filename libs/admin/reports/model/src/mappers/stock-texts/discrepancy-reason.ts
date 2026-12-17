import type { DiscrepancyRow } from '../../entities/stock-data/stock-discrepancies';

/** «Можлива причина» of «Розбіжності» (spec admin/reports/003 R-33). */
export function discrepancyReason(
  row: Pick<DiscrepancyRow, 'outgoing' | 'sold' | 'difference' | 'months'>,
): string {
  if (row.difference < 0)
    return row.outgoing === 0
      ? 'Продано, а розходу немає — можливо, продається під іншим кодом'
      : 'Продано більше, ніж розхід — можливо, частина під іншим кодом';
  if (row.months.length === 1 && row.outgoing >= 100)
    return 'Великий розхід без продажу — повернення постачальнику або переміщення';
  return 'Розхід більший за продаж — списання або виправлення документа';
}
