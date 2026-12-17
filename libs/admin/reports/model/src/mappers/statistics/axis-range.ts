const steps = [1, 2, 2.5, 5, 10];

/** A round step near a tenth of the span: 50 000 for a span of 400 000. */
function roundStep(span: number): number {
  const raw = span / 6;
  const power = 10 ** Math.floor(Math.log10(raw));
  const step = steps.find((item) => item * power >= raw) ?? 10;
  return step * power;
}

/**
 * The y range of a line chart that fits its values (owner 2026-12-17: not from zero, so the swings
 * show), rounded outwards to a round step; never below zero. Bars keep their zero (a cut bar lies).
 */
export function lineAxisRange(values: readonly (number | null | undefined)[]): {
  min: number;
  max: number;
} | null {
  const present = values.filter((value): value is number => typeof value === 'number');
  if (present.length === 0) return null;
  const low = Math.min(...present);
  const high = Math.max(...present);
  if (high <= 0) return null;
  const span = high - low || high;
  const step = roundStep(span);
  return {
    min: Math.max(0, Math.floor((low - step / 2) / step) * step),
    max: Math.ceil((high + step / 4) / step) * step,
  };
}
