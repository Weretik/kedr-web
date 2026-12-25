import { renderToStaticMarkup } from 'react-dom/server';

import { ModelDocuments } from './model-documents';
import { ModelDocumentsLink } from './model-documents-link';

const documents = [
  {
    id: 7,
    title: 'Інструкція з монтажу',
    sizeBytes: 2.4 * 1024 * 1024,
    href: '/uk/product/zamok/documents/7',
  },
];

describe('model documents', () => {
  it('lists a file with its size, an opening title and a download button (R-03)', () => {
    const html = renderToStaticMarkup(<ModelDocuments locale="uk" documents={documents} />);
    expect(html).toContain('id="documents"');
    expect(html).toContain('PDF · 2,4 МБ');
    expect(html).toMatch(/<a href="\/uk\/product\/zamok\/documents\/7" target="_blank"/);
    expect(html).toContain('download=""');
    expect(html).toContain('aria-label="Завантажити: Інструкція з монтажу"');
  });

  it('links to the block with the number of files, in the page language (R-02)', () => {
    const html = renderToStaticMarkup(<ModelDocumentsLink locale="ru" count={2} />);
    expect(html).toContain('href="#documents"');
    expect(html).toContain('Инструкции и документы (2)');
  });

  it('shows nothing without files (R-01)', () => {
    expect(renderToStaticMarkup(<ModelDocuments locale="uk" documents={[]} />)).toBe('');
    expect(renderToStaticMarkup(<ModelDocumentsLink locale="uk" count={0} />)).toBe('');
  });
});
