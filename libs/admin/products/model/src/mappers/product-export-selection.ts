import type { ProductExportNode } from '../entities/product-export';

const branchIds = (node: ProductExportNode): number[] => [
  node.id,
  ...node.children.flatMap(branchIds),
];

/** The nodes from the root to the category, itself last; empty when the category is not in the tree. */
function pathTo(nodes: readonly ProductExportNode[], id: number): ProductExportNode[] {
  for (const node of nodes) {
    if (node.id === id) return [node];
    const inside = pathTo(node.children, id);
    if (inside.length > 0) return [node, ...inside];
  }
  return [];
}

export function countProducts(nodes: readonly ProductExportNode[]): number {
  return nodes.reduce((sum, node) => sum + node.productCount, 0);
}

/**
 * Ticks or clears a category together with its subcategories. A parent is ticked by its children only when it has no
 * products of its own, so the file never gets products nobody chose.
 */
export function toggleExportNode(
  tree: readonly ProductExportNode[],
  selected: ReadonlySet<number>,
  id: number,
): ReadonlySet<number> {
  const path = pathTo(tree, id);
  const node = path[path.length - 1];
  if (!node) return selected;

  const next = new Set(selected);
  const parents = path.slice(0, -1).reverse();
  if (selected.has(id)) {
    for (const cleared of [...branchIds(node), ...parents.map((parent) => parent.id)]) {
      next.delete(cleared);
    }
    return next;
  }

  for (const added of branchIds(node)) next.add(added);
  for (const parent of parents) {
    const complete = parent.children.every((child) => next.has(child.id));
    if (!complete || parent.productCount > countProducts(parent.children)) break;
    next.add(parent.id);
  }
  return next;
}

/** The highest ticked categories: each stands for its whole branch. */
export function chosenExportNodes(
  tree: readonly ProductExportNode[],
  selected: ReadonlySet<number>,
): ProductExportNode[] {
  return tree.flatMap((node) =>
    selected.has(node.id) ? [node] : chosenExportNodes(node.children, selected),
  );
}

/** Whether something below the category is ticked, for its «partly chosen» mark. */
export function hasChosenInside(node: ProductExportNode, selected: ReadonlySet<number>): boolean {
  return chosenExportNodes(node.children, selected).length > 0;
}
