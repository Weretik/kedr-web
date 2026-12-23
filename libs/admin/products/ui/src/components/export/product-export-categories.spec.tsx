import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { ProductExportCategories } from './product-export-categories';

import type { ProductExportNode } from '@admin/products/model';

const hidden: ProductExportNode = { id: 3, name: 'Приховані', productCount: 42, children: [] };
const visible: ProductExportNode = { id: 2, name: 'Врізні', productCount: 74, children: [] };
const root: ProductExportNode = {
  id: 1,
  name: 'Завіси',
  productCount: 116,
  children: [visible, hidden],
};

function renderCategories(
  props: Partial<React.ComponentProps<typeof ProductExportCategories>> = {},
) {
  const callbacks = { onToggle: vi.fn(), onExpandedChange: vi.fn(), onClear: vi.fn() };
  render(
    <ProductExportCategories
      allNodes={new Map([root, visible, hidden].map((node) => [node.id, node]))}
      chosenText={null}
      disabled={false}
      expandedIds={[1]}
      nodes={[root]}
      onSearchChange={vi.fn()}
      search=""
      selected={new Set()}
      {...callbacks}
      {...props}
    />,
  );
  return callbacks;
}

const checkbox = (name: RegExp) =>
  within(screen.getByRole('treeitem', { name })).getAllByRole('checkbox', {
    hidden: true,
  })[0] as HTMLInputElement;

describe('ProductExportCategories', () => {
  it('ticks a category by its checkbox and a final one also by its name, once', () => {
    const { onToggle } = renderCategories();

    fireEvent.click(checkbox(/Завіси/));
    fireEvent.click(screen.getByText('Врізні'));

    expect(onToggle.mock.calls).toEqual([[1], [2]]);
  });

  it('opens and closes a category by its name without ticking it', () => {
    const { onExpandedChange, onToggle } = renderCategories();

    fireEvent.click(screen.getByText('Завіси'));

    expect(onExpandedChange).toHaveBeenCalledWith([]);
    expect(onToggle).not.toHaveBeenCalled();
  });

  it('marks a parent as partly chosen even when the search hides the chosen subcategory', () => {
    renderCategories({ nodes: [{ ...root, children: [visible] }], selected: new Set([3]) });

    expect(checkbox(/Завіси/).dataset['indeterminate']).toBe('true');
  });

  it('shows what is chosen and clears it', () => {
    const { onClear } = renderCategories({ chosenText: 'Вибрано: Врізні', selected: new Set([2]) });

    expect(screen.getByText('Вибрано: Врізні')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Зняти вибір' }));
    expect(onClear).toHaveBeenCalled();
  });

  it('says when the search finds nothing', () => {
    renderCategories({ nodes: [] });

    expect(screen.getByText('Категорій не знайдено')).toBeTruthy();
  });
});
