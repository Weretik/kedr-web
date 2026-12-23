import type { ProductCategoryOption } from '../entities/product-category-option';
import type { ProductExportNode } from '../entities/product-export';

/** Nests the flat category list; a category whose parent is not in the list becomes a root. */
export function buildExportTree(options: readonly ProductCategoryOption[]): ProductExportNode[] {
  const known = new Set(options.map((option) => option.id));
  const byParent = new Map<number | null, ProductCategoryOption[]>();
  for (const option of options) {
    const parentId =
      option.parentId !== null && known.has(option.parentId) ? option.parentId : null;
    byParent.set(parentId, [...(byParent.get(parentId) ?? []), option]);
  }

  const nest = (parentId: number | null): ProductExportNode[] =>
    (byParent.get(parentId) ?? []).map((option) => ({
      id: option.id,
      name: option.nameUk,
      productCount: option.productCount,
      children: nest(option.id),
    }));

  return nest(null);
}

/** Categories whose name has the text: each with its parents and its whole branch. */
export function filterExportTree(
  nodes: readonly ProductExportNode[],
  search: string,
): readonly ProductExportNode[] {
  const text = search.trim().toLocaleLowerCase('uk');
  if (!text) return nodes;

  return nodes.flatMap((node) => {
    if (node.name.toLocaleLowerCase('uk').includes(text)) return [node];
    const children = filterExportTree(node.children, text);
    return children.length > 0 ? [{ ...node, children }] : [];
  });
}

/** IDs of the parents of a category from the root down; empty for a root or an unknown category. */
export function exportAncestorIds(nodes: readonly ProductExportNode[], id: number): number[] {
  for (const node of nodes) {
    if (node.children.some((child) => child.id === id)) return [node.id];
    const inside = exportAncestorIds(node.children, id);
    if (inside.length > 0) return [node.id, ...inside];
  }
  return [];
}
