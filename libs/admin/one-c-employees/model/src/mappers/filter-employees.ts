import type { OneCEmployee } from '../entities/one-c-employee';

/** Employees whose name, code, phone, or email contains the search text. */
export function filterEmployees(
  employees: readonly OneCEmployee[],
  search: string,
): OneCEmployee[] {
  const needle = search.trim().toLocaleLowerCase('uk-UA');
  return employees.filter(({ id, name, email, phone }) =>
    [id, name, email ?? '', phone ?? ''].some((text) =>
      text.toLocaleLowerCase('uk-UA').includes(needle),
    ),
  );
}
