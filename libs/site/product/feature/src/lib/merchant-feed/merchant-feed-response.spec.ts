import { getMerchantFeedResponse } from './merchant-feed-response';

const { getMerchantFeed } = vi.hoisted(() => ({ getMerchantFeed: vi.fn() }));
vi.mock('server-only', () => ({}));
vi.mock('@site/product/data-access', () => ({ getMerchantFeed }));

describe('Google Merchant feed response', () => {
  it('answers the feed as XML', async () => {
    getMerchantFeed.mockResolvedValue({ kind: 'ok', items: [] });

    const response = await getMerchantFeedResponse();

    expect(response.status).toBe(200);
    expect(response.headers.get('content-type')).toBe('application/xml; charset=utf-8');
    expect(await response.text()).toContain('<channel>');
  });

  it('answers 503 with Retry-After when the products cannot be read', async () => {
    getMerchantFeed.mockResolvedValue({ kind: 'unavailable' });

    const response = await getMerchantFeedResponse();

    expect(response.status).toBe(503);
    expect(response.headers.get('retry-after')).toBe('3600');
  });
});
