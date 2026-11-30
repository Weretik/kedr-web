export type ProductStatusOption = 'inStock' | 'outOfStock' | 'isSale' | 'isNew';

export interface ProductStatusFlags {
  inStock?: boolean;
  isSale?: boolean;
  isNew?: boolean;
}

/** Flags set together by the «Статус» filter; `undefined` means «not filtered». */
export interface ProductStatusFilterChange {
  inStock: boolean | undefined;
  isSale: boolean | undefined;
  isNew: boolean | undefined;
}

export const productStatusOptions: readonly { value: ProductStatusOption; label: string }[] = [
  { value: 'inStock', label: 'В наявності' },
  { value: 'outOfStock', label: 'Немає в наявності' },
  { value: 'isSale', label: 'Акція' },
  { value: 'isNew', label: 'Новинка' },
];

/** Options ticked for the current query: «В наявності» is `inStock=true`, «Немає» is `inStock=false`. */
export function toStatusOptions(flags: ProductStatusFlags): ProductStatusOption[] {
  const selected: ProductStatusOption[] = [];
  if (flags.inStock === true) selected.push('inStock');
  if (flags.inStock === false) selected.push('outOfStock');
  if (flags.isSale === true) selected.push('isSale');
  if (flags.isNew === true) selected.push('isNew');
  return selected;
}

/**
 * Query flags for ticked options; every ticked option must hold (a combination narrows the list).
 * Availability options exclude each other: the one ticked last wins.
 */
export function fromStatusOptions(
  selected: readonly ProductStatusOption[],
  previous: readonly ProductStatusOption[] = [],
): ProductStatusFilterChange {
  let stock = selected.filter((option) => option === 'inStock' || option === 'outOfStock');
  if (stock.length > 1) {
    const added = stock.find((option) => !previous.includes(option));
    stock = [added ?? stock[stock.length - 1]];
  }
  return {
    inStock: stock[0] === 'inStock' ? true : stock[0] === 'outOfStock' ? false : undefined,
    isSale: selected.includes('isSale') ? true : undefined,
    isNew: selected.includes('isNew') ? true : undefined,
  };
}
