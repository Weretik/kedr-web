import { getMerchantFeed } from './merchant-feed-loader';

const { siteApiGet, cacheLife, cacheTag } = vi.hoisted(() => ({
  siteApiGet: vi.fn(),
  cacheLife: vi.fn(),
  cacheTag: vi.fn(),
}));
vi.mock('server-only', () => ({}));
vi.mock('next/cache', () => ({ cacheLife, cacheTag }));
vi.mock('@site/shared/api-client', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@site/shared/api-client')>()),
  siteApiGet,
}));

describe('getMerchantFeed', () => {
  beforeEach(() => vi.spyOn(console, 'error').mockImplementation(() => undefined));
  afterEach(() => vi.restoreAllMocks());

  it('reads the Ukrainian feed and caches it for hours', async () => {
    siteApiGet.mockResolvedValue({ kind: 'ok', data: { items: [] } });

    expect(await getMerchantFeed()).toEqual({ kind: 'ok', items: [] });
    expect(siteApiGet).toHaveBeenCalledWith('/api/catalog/{lang}/merchant-feed', {
      path: { lang: 'uk' },
    });
    expect(cacheLife).toHaveBeenCalledWith('hours');
  });

  it('answers unavailable when the API fails', async () => {
    siteApiGet.mockResolvedValue({ kind: 'unavailable' });

    expect(await getMerchantFeed()).toEqual({ kind: 'unavailable' });
  });
});
