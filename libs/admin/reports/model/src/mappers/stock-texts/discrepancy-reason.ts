import type { DiscrepancyReason } from '../../entities/stock-data/stock-discrepancies';

const reasonTexts: Record<DiscrepancyReason, string> = {
  soldWithoutOut: 'Продано, а розходу немає — можливо, продається під іншим кодом',
  moreSold: 'Продано більше, ніж розхід — можливо, частина під іншим кодом',
  bigOutWithoutSale: 'Великий розхід без продажу — повернення постачальнику або переміщення',
  moreOut: 'Розхід більший за продаж — списання або виправлення документа',
};

/** «Можлива причина» of «Розбіжності» from the backend's reason (spec admin/reports/003 R-33). */
export function discrepancyReason(row: { reason: DiscrepancyReason }): string {
  return reasonTexts[row.reason];
}
