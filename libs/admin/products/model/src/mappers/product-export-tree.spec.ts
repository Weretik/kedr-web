import { describe, expect, it } from 'vitest';

import { buildExportTree, exportAncestorIds, filterExportTree } from './product-export-tree';

import type { ProductCategoryOption } from '../entities/product-category-option';

const option = (id: number, parentId: number | null, nameUk: string): ProductCategoryOption => ({
  id,
  parentId,
  nameUk,
  pathUk: nameUk,
  depth: 0,
  hasChildren: false,
  productCount: id,
});

const options = [
  option(1, null, 'Фурнітура'),
  option(2, 1, 'Завіси'),
  option(3, 2, 'Накладні'),
  option(4, 1, 'Замки'),
];

describe('product export tree', () => {
  it('nests categories and keeps one with a missing parent as a root', () => {
    const tree = buildExportTree([...options, option(9, 777, 'Інше')]);

    expect(tree.map((node) => node.id)).toEqual([1, 9]);
    expect(tree[0].children.map((node) => node.id)).toEqual([2, 4]);
    expect(tree[0].children[0].children[0]).toMatchObject({ id: 3, name: 'Накладні' });
  });

  it('search keeps a match with its parents and its whole branch', () => {
    const tree = buildExportTree(options);

    const byParent = filterExportTree(tree, ' ЗАВІС ');
    expect(byParent[0].children.map((node) => node.id)).toEqual([2]);
    expect(byParent[0].children[0].children.map((node) => node.id)).toEqual([3]);
    expect(filterExportTree(tree, 'немає')).toEqual([]);
    expect(filterExportTree(tree, '  ')).toBe(tree);
  });

  it('finds the parents of a category', () => {
    expect(exportAncestorIds(buildExportTree(options), 3)).toEqual([1, 2]);
    expect(exportAncestorIds(buildExportTree(options), 404)).toEqual([]);
  });
});
