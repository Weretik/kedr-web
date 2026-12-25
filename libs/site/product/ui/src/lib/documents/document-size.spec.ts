import { documentSize } from './document-size';
import { getProductDictionary } from '../i18n/product-dictionary';

describe('documentSize', () => {
  it.each([
    [100, '1 КБ'],
    [350 * 1024, '350 КБ'],
    [2.44 * 1024 * 1024, '2,4 МБ'],
    [5 * 1024 * 1024, '5 МБ'],
  ])('%d bytes are %s', (bytes, label) => {
    expect(documentSize(bytes, getProductDictionary('uk'))).toBe(label);
  });
});
