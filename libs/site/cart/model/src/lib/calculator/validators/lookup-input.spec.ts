import { parseLookupInput, parseSearchInput } from './lookup-input';

describe('calculator lookup input', () => {
  it('accepts a search of 2 to 100 characters in a site locale', () => {
    expect(parseSearchInput({ locale: 'uk', term: '  10234 ' })).toEqual({
      locale: 'uk',
      term: '10234',
    });
    expect(parseSearchInput({ locale: 'ru', term: 'a' })).toBeNull();
    expect(parseSearchInput({ locale: 'en', term: 'ручка' })).toBeNull();
    expect(parseSearchInput({ locale: 'uk', term: 'x'.repeat(101) })).toBeNull();
    expect(parseSearchInput(null)).toBeNull();
  });

  it('accepts up to 100 distinct codes and names', () => {
    expect(
      parseLookupInput({ locale: 'uk', codes: [5, 5, 7], names: ['ручка Cali', 'ручка Cali'] }),
    ).toEqual({
      locale: 'uk',
      codes: [5, 7],
      names: ['ручка Cali'],
    });
  });

  it('rejects anything else', () => {
    expect(parseLookupInput({ locale: 'uk', codes: [0], names: [] })).toBeNull();
    expect(
      parseLookupInput({
        locale: 'uk',
        codes: Array.from({ length: 101 }, (_, i) => i + 1),
        names: [],
      }),
    ).toBeNull();
    expect(parseLookupInput({ locale: 'uk', codes: [], names: ['ab'] })).toBeNull();
    expect(parseLookupInput({ locale: 'uk', codes: 'x', names: [] })).toBeNull();
  });
});
