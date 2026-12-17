import type { AbcClass, AbcClassSummary, AbcParetoPoint } from '../../entities/insights/sales-abc';

/** «Хто робить оборот»: the curve of the cumulative share over the share of rows, with class zones. */
export interface ParetoChartData {
  /** x: share of rows from the biggest one, 0–100; y: share of the turnover they make, 0–100. */
  curve: { x: number; y: number }[];
  /** Where each class lies on the x axis, 0–100. */
  zones: { name: AbcClass; from: number; to: number }[];
  /** «9 %»: the share of rows class A takes. */
  aRowShare: number;
}

const round = (value: number) => Math.round(value * 10) / 10;

/**
 * The backend samples up to 200 points of the curve (backend R-19); the rows count is the sum of
 * the classes. Bars of single rows were almost zero after the first rows (owner 2026-12-17: «the
 * bars fill a third of the width»), so the chart draws the curve and the A/B/C zones instead.
 */
export function paretoChartData(
  points: readonly AbcParetoPoint[],
  classes: readonly AbcClassSummary[],
): ParetoChartData {
  const count = (name: AbcClass) => classes.find((item) => item.class === name)?.count ?? 0;
  const total = count('A') + count('B') + count('C');
  if (total === 0) return { curve: [], zones: [], aRowShare: 0 };
  const a = (count('A') / total) * 100;
  const b = a + (count('B') / total) * 100;

  return {
    curve: [
      { x: 0, y: 0 },
      ...points.map((point) => ({
        x: round((point.rank / total) * 100),
        y: point.cumulativeShare,
      })),
    ],
    zones: [
      { name: 'A', from: 0, to: round(a) },
      { name: 'B', from: round(a), to: round(b) },
      { name: 'C', from: round(b), to: 100 },
    ],
    aRowShare: Math.round(a),
  };
}
