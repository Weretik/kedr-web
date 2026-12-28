import { documentDisposition } from './document-disposition';

const fileName = (title: string) =>
  decodeURIComponent(documentDisposition(title).split("filename*=UTF-8''")[1]);

describe('documentDisposition', () => {
  it('names the file by its Ukrainian title, with an ASCII name for old browsers', () => {
    expect(fileName('Інструкція (TTLock)')).toBe('Інструкція (TTLock).pdf');
    expect(documentDisposition('Інструкція')).toMatch(/^inline; filename="document.pdf"; [ -~]+$/);
  });

  it('drops characters a header or a file name cannot carry', () => {
    expect(fileName('Замок 1/2\r\nX: "y"')).toBe('Замок 1 2 X y.pdf');
    expect(fileName('Замок \ud800')).toBe('Замок.pdf');
    expect(fileName('???')).toBe('document.pdf');
  });
});
