/**
 * The first search of the link panel: the report name without the unit in brackets at the end,
 * since admin product names have no «(шт.)» and every word of the search must match.
 */
export function initialLinkSearch(name: string): string {
  return name
    .replace(/\s*\([^()]*\)\s*$/, '')
    .replace(/\s+/g, ' ')
    .trim();
}
