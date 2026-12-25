import { requestSiteModelDocument } from './site-model-document-request';

const { siteApiGet } = vi.hoisted(() => ({ siteApiGet: vi.fn() }));
vi.mock('server-only', () => ({}));
vi.mock('@site/shared/api-client', () => ({ siteApiGet }));

const document = {
  id: 7,
  title: 'Інструкція',
  sizeBytes: 2048,
  url: 'https://images-kedr.cdn.express/model-documents/a.pdf',
};
const answer = (documents: unknown[]) => ({
  kind: 'ok',
  data: { isClosedFromSearch: true, documents },
});

describe('requestSiteModelDocument', () => {
  it('gives the document of the model with its CDN file (R-05)', async () => {
    siteApiGet.mockResolvedValue(answer([document]));
    expect(await requestSiteModelDocument('uk', 'zamok', 7)).toEqual({
      kind: 'ok',
      document,
      isClosedFromSearch: true,
    });
  });

  it.each([
    ['an unknown document', answer([document]), 8],
    ['a file outside our CDN', answer([{ ...document, url: 'https://evil.example/a.pdf' }]), 7],
    ['a missing model', { kind: 'not-found' }, 7],
  ])('answers not found for %s', async (_name, result, id) => {
    siteApiGet.mockResolvedValue(result);
    expect(await requestSiteModelDocument('uk', 'zamok', id)).toEqual({ kind: 'not-found' });
  });

  it('gives the new address of a renamed model, and tells a failure from a missing file', async () => {
    siteApiGet.mockResolvedValue({
      kind: 'not-found',
      body: { modelSlug: 'novyi', selection: {} },
    });
    expect(await requestSiteModelDocument('uk', 'staryi', 7)).toEqual({
      kind: 'moved',
      modelSlug: 'novyi',
    });
    siteApiGet.mockResolvedValue({ kind: 'unavailable' });
    expect(await requestSiteModelDocument('uk', 'zamok', 7)).toEqual({ kind: 'unavailable' });
  });
});
