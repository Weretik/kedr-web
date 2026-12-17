import type { DeviationRow } from '../../entities/sales/sales-deviations';

/** Rows whose name or code holds every word of the search, case ignored (owner 2026-12-17). */
export function searchDeviationRows(rows: readonly DeviationRow[], text: string): DeviationRow[] {
  const words = text.toLowerCase().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [...rows];
  return rows.filter((row) => {
    const haystack = `${row.name} ${row.code ?? ''}`.toLowerCase();
    return words.every((word) => haystack.includes(word));
  });
}
