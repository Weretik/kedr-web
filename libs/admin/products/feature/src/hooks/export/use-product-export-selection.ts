import {
  buildExportTree,
  chosenExportNodes,
  countProducts,
  exportAncestorIds,
  filterExportTree,
  toggleExportNode,
} from '@admin/products/model';
import { useMemo, useState } from 'react';

import { chosenCategoriesText } from '../../model/product-export-text';

import type {
  ProductCategoryOption,
  ProductExportNode,
  ProductExportScope,
} from '@admin/products/model';

interface SelectionState {
  scope: ProductExportScope;
  selected: ReadonlySet<number>;
  search: string;
  expandedIds: readonly number[];
}

const everything: SelectionState = {
  scope: 'all',
  selected: new Set(),
  search: '',
  expandedIds: [],
};

const flatten = (nodes: readonly ProductExportNode[]): ProductExportNode[] =>
  nodes.flatMap((node) => [node, ...flatten(node.children)]);

/** What the export panel has chosen: every product, or categories ticked in the searchable tree. */
export function useProductExportSelection(categories: readonly ProductCategoryOption[]) {
  const [state, setState] = useState(everything);
  const tree = useMemo(() => buildExportTree(categories), [categories]);
  const all = useMemo(() => flatten(tree), [tree]);
  const allNodes = useMemo(() => new Map(all.map((node) => [node.id, node])), [all]);
  const patch = (change: Partial<SelectionState>) =>
    setState((previous) => ({ ...previous, ...change }));

  const nodes = filterExportTree(tree, state.search);
  const chosen = chosenExportNodes(tree, state.selected);

  return {
    scope: state.scope,
    changeScope: (scope: ProductExportScope) => patch({ scope }),
    /** Opens with the category the list is filtered by, or with every product. */
    reset: (categoryId: number | undefined) => {
      const roots = tree.map((node) => node.id);
      setState(
        categoryId !== undefined && allNodes.has(categoryId)
          ? {
              scope: 'categories',
              selected: toggleExportNode(tree, new Set(), categoryId),
              search: '',
              expandedIds: [...new Set([...roots, ...exportAncestorIds(tree, categoryId)])],
            }
          : { ...everything, expandedIds: roots },
      );
    },
    /** Sent to the server: empty for every product. */
    categoryIds: state.scope === 'all' ? [] : chosen.map((node) => node.id),
    productCount: countProducts(state.scope === 'all' ? tree : chosen),
    categories: {
      nodes,
      allNodes,
      selected: state.selected,
      chosenText: chosenCategoriesText(chosen),
      search: state.search,
      // A search opens everything it found; the person's own open branches come back after it.
      expandedIds: state.search.trim() ? flatten(nodes).map((node) => node.id) : state.expandedIds,
      onSearchChange: (search: string) => patch({ search }),
      onToggle: (id: number) =>
        setState((previous) => ({
          ...previous,
          selected: toggleExportNode(tree, previous.selected, id),
        })),
      onExpandedChange: (expandedIds: number[]) => {
        if (!state.search.trim()) patch({ expandedIds });
      },
      onClear: () => patch({ selected: new Set() }),
    },
  };
}
