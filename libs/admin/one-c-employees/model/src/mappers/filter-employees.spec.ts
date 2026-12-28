import { filterEmployees } from './filter-employees';

const employees = [
  { id: 'АлЛуб', name: 'АлЛуб', email: null, phone: null },
  { id: 'Магазин', name: 'Магазин', email: 'shop@example.com', phone: '0501112233' },
];

describe('filterEmployees', () => {
  it('finds an employee by name, code, phone, and email', () => {
    for (const search of ['магаз', '111', 'SHOP@'])
      expect(filterEmployees(employees, search).map(({ id }) => id)).toEqual(['Магазин']);
  });

  it('keeps everyone without a search', () => {
    expect(filterEmployees(employees, '  ')).toHaveLength(2);
  });
});
