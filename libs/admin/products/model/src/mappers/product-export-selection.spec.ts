import { describe, expect, it } from 'vitest';

import {
  chosenExportNodes,
  countProducts,
  hasChosenInside,
  toggleExportNode,
} from './product-export-selection';

import type { ProductExportNode } from '../entities/product-export';

const node = (
  id: number,
  productCount: number,
  children: ProductExportNode[] = [],
): ProductExportNode => ({ id, name: `К${id}`, productCount, children });

// Category 4 has five products of its own besides those of its subcategory 5.
const tree = [node(1, 40, [node(2, 30, [node(21, 10), node(22, 20)]), node(4, 10, [node(5, 5)])])];
const choose = (...ids: number[]) =>
  ids.reduce<ReadonlySet<number>>(
    (selected, id) => toggleExportNode(tree, selected, id),
    new Set(),
  );
const chosenIds = (selected: ReadonlySet<number>) =>
  chosenExportNodes(tree, selected).map((item) => item.id);

describe('product export selection', () => {
  it('takes a category with its subcategories and sends only the category', () => {
    const selected = choose(2);

    expect([...selected].sort()).toEqual([2, 21, 22]);
    expect(chosenIds(selected)).toEqual([2]);
    expect(countProducts(chosenExportNodes(tree, selected))).toBe(30);
  });

  it('joins all subcategories into their category', () => {
    expect(chosenIds(choose(21, 22))).toEqual([2]);
  });

  it('does not add the own products of a category when only its subcategories are chosen', () => {
    const selected = choose(5);

    expect(chosenIds(selected)).toEqual([5]);
    expect(hasChosenInside(tree[0].children[1], selected)).toBe(true);
  });

  it('leaves the other subcategories when one is cleared', () => {
    const selected = choose(1, 21);

    expect(chosenIds(selected)).toEqual([22, 4]);
    expect(countProducts(chosenExportNodes(tree, selected))).toBe(30);
  });

  it('clears a whole branch and ignores an unknown category', () => {
    expect(choose(2, 2).size).toBe(0);
    expect(choose(404).size).toBe(0);
  });
});
