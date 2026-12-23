import type { ProductExportNode } from '@admin/products/model';
import type { ApiError } from '@admin/shared/api-client';

const plural = new Intl.PluralRules('uk-UA');
const productWords: Partial<Record<Intl.LDMLPluralRule, string>> = {
  one: 'товар',
  few: 'товари',
};
const shownNames = 5;

/** «454 товари» by the Ukrainian plural rule. */
export function productCountText(count: number): string {
  return `${count.toLocaleString('uk-UA')} ${productWords[plural.select(count)] ?? 'товарів'}`;
}

/** «Вибрано: Завіси, Доводчики»; a long choice ends with «і ще N». */
export function chosenCategoriesText(nodes: readonly ProductExportNode[]): string | null {
  if (nodes.length === 0) return null;
  const names = nodes
    .slice(0, shownNames)
    .map((node) => node.name)
    .join(', ');
  const rest = nodes.length - shownNames;
  return rest > 0 ? `Вибрано: ${names} і ще ${rest}` : `Вибрано: ${names}`;
}

/** 400 carries the server's Ukrainian reason: a category was deleted meanwhile. */
export function exportErrorMessage(error: unknown): string {
  const { fieldErrors, status } = (error ?? {}) as Partial<ApiError>;
  const reason = fieldErrors?.['categoryIds']?.[0];
  if (status === 400 && reason) return reason;
  if (status === 429) return 'Забагато завантажень поспіль. Спробуйте за хвилину.';
  return 'Не вдалося завантажити файл. Спробуйте ще раз.';
}
