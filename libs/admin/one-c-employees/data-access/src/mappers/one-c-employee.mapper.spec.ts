import { mapOneCEmployeeList } from './one-c-employee.mapper';

describe('mapOneCEmployeeList', () => {
  it('keeps the code and the name exactly as 1C sends them', () => {
    const list = {
      syncedAt: '2026-12-28T02:30:00Z',
      items: [{ id: 'АндрПрих', name: 'АндрПРИХ', email: null, phone: null }],
    };
    expect(mapOneCEmployeeList(list)).toEqual(list);
  });

  it('refuses an employee without a code', () => {
    expect(() =>
      mapOneCEmployeeList({ syncedAt: null, items: [{ name: 'А', email: null, phone: null }] }),
    ).toThrow();
  });
});
