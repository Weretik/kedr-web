import type { AbcConcentration } from '../../entities/insights/sales-abc';

export interface ConcentrationPart {
  id: 'top' | 'next' | 'rest';
  label: string;
  share: number;
}

/** The donut of «Залежність від великих покупців»: top 10, the next 40 and the rest. */
export function concentrationParts(value: AbcConcentration): ConcentrationPart[] {
  return [
    { id: 'top', label: 'Топ-10', share: value.top10Share },
    { id: 'next', label: 'Наступні 40', share: value.next40Share },
    { id: 'rest', label: `Решта ${value.restCount}`, share: value.restShare },
  ];
}

/** The chip «торік N %» turns to the warning color when the biggest buyers weigh more now. */
export function top10Grew(value: AbcConcentration): boolean {
  return value.lastYearTop10Share !== null && value.top10Share > value.lastYearTop10Share;
}
