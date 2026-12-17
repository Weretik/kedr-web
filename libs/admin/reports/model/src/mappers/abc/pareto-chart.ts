import type { AbcClass, AbcParetoPoint } from '../../entities/insights/sales-abc';

/** «Хто робить оборот»: one bar per point colored by class, and the cumulative line. */
export interface ParetoChartData {
  labels: string[];
  /** One series per class, so each bar takes its class color; null where another class is. */
  bars: Record<AbcClass, (number | null)[]>;
  cumulative: number[];
}

const classBefore = (share: number): AbcClass => (share < 80 ? 'A' : share < 95 ? 'B' : 'C');
const round = (value: number) => Math.round(value * 10) / 10;

/**
 * The backend samples up to 200 points of the curve; the bar of a point is the average share of
 * the rows since the previous point, and its class follows the share before it (backend R-19).
 */
export function paretoChartData(points: readonly AbcParetoPoint[]): ParetoChartData {
  const bars: ParetoChartData['bars'] = { A: [], B: [], C: [] };
  points.forEach((point, index) => {
    const previous = points[index - 1];
    const before = previous?.cumulativeShare ?? 0;
    const rows = point.rank - (previous?.rank ?? 0) || 1;
    const value = round((point.cumulativeShare - before) / rows);
    const owner = classBefore(before);
    for (const name of ['A', 'B', 'C'] as const) bars[name].push(name === owner ? value : null);
  });
  return {
    labels: points.map((point) => String(point.rank)),
    bars,
    cumulative: points.map((point) => point.cumulativeShare),
  };
}
