import { requestSiteModelDocument } from '@site/product/data-access';

import { getModelDocumentResponse } from './document-response';

vi.mock('server-only', () => ({}));
vi.mock('@site/product/data-access', () => ({ requestSiteModelDocument: vi.fn() }));

const url = 'https://images-kedr.cdn.express/model-documents/a.pdf';
const found = (isClosedFromSearch = false) => ({
  kind: 'ok' as const,
  document: { id: 7, title: 'Інструкція', sizeBytes: 3, url },
  isClosedFromSearch,
});
const cdn = vi.fn();

beforeEach(() => {
  vi.stubGlobal('fetch', cdn);
  vi.spyOn(console, 'error').mockImplementation(() => undefined);
  cdn.mockReset().mockImplementation(async () => new Response('PDF', { status: 200 }));
  vi.mocked(requestSiteModelDocument).mockReset().mockResolvedValue(found());
});
afterEach(() => vi.unstubAllGlobals());

describe('getModelDocumentResponse', () => {
  it('streams the CDN file as a PDF under its title (R-04)', async () => {
    const response = await getModelDocumentResponse('uk', 'zamok', '7');
    expect(cdn).toHaveBeenCalledWith(url, { cache: 'no-store' });
    expect(await response.text()).toBe('PDF');
    expect(response.headers.get('content-type')).toBe('application/pdf');
    expect(response.headers.get('content-disposition')).toContain(encodeURIComponent('Інструкція'));
    expect(response.headers.get('x-robots-tag')).toBeNull();
  });

  it('keeps a file of a closed category out of search (R-06)', async () => {
    vi.mocked(requestSiteModelDocument).mockResolvedValue(found(true));
    const response = await getModelDocumentResponse('uk', 'zamok', '7');
    expect(response.headers.get('x-robots-tag')).toBe('noindex');
  });

  it.each([
    ['en', '7'],
    ['uk', '0'],
    ['uk', '7x'],
  ])('answers 404 for %s/%s without asking the API', async (locale, id) => {
    expect((await getModelDocumentResponse(locale, 'zamok', id)).status).toBe(404);
    expect(requestSiteModelDocument).not.toHaveBeenCalled();
  });

  it('answers 404 for a missing document and 308 for a renamed model', async () => {
    vi.mocked(requestSiteModelDocument).mockResolvedValue({ kind: 'not-found' });
    expect((await getModelDocumentResponse('uk', 'zamok', '7')).status).toBe(404);
    vi.mocked(requestSiteModelDocument).mockResolvedValue({ kind: 'moved', modelSlug: 'novyi' });
    const moved = await getModelDocumentResponse('ru', 'zamok', '7');
    expect([moved.status, moved.headers.get('location')]).toEqual([
      308,
      '/ru/product/novyi/documents/7',
    ]);
  });

  it.each([
    [
      'the API',
      () => vi.mocked(requestSiteModelDocument).mockResolvedValue({ kind: 'unavailable' }),
    ],
    ['the CDN', () => cdn.mockRejectedValue(new Error('down'))],
    ['the file', () => cdn.mockResolvedValue(new Response('x', { status: 404 }))],
  ])('answers 503 when %s is unavailable', async (_name, arrange) => {
    arrange();
    const response = await getModelDocumentResponse('uk', 'zamok', '7');
    expect([response.status, response.headers.get('retry-after')]).toEqual([503, '60']);
  });
});
