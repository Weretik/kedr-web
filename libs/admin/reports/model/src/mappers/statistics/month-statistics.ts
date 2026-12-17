/** The middle value; the mean of the two middle ones for an even count; null for none. */
export function median(values: readonly number[]): number | null {
  if (values.length === 0) return null;
  const sorted = [...values].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  return sorted.length % 2 === 1
    ? (sorted[middle] ?? null)
    : ((sorted[middle - 1] ?? 0) + (sorted[middle] ?? 0)) / 2;
}

/** The average; null for none. */
export function mean(values: readonly number[]): number | null {
  return values.length === 0 ? null : values.reduce((sum, value) => sum + value, 0) / values.length;
}

/** The mean and the median of the given months (owner 2026-12-17: both, the median in its own color). */
export interface MeanAndMedian {
  mean: number;
  median: number;
}

/** Both for at least two values; null otherwise (one month has nothing to compare). */
export function meanAndMedian(values: readonly (number | null)[]): MeanAndMedian | null {
  const present = values.filter((value): value is number => value !== null);
  if (present.length < 2) return null;
  return { mean: mean(present) ?? 0, median: median(present) ?? 0 };
}
