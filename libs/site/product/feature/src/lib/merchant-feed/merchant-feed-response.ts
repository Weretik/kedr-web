import 'server-only';

import { siteConfig } from '@site/core/config';
import { getMerchantFeed } from '@site/product/data-access';

import { buildMerchantFeedXml } from './merchant-feed-xml';

/**
 * The feed XML at `/feeds/google-merchant.xml`. When the products cannot be read it answers 503 with Retry-After, so Google keeps the previous
 * items instead of seeing every product disappear.
 */
export async function getMerchantFeedResponse(): Promise<Response> {
  const feed = await getMerchantFeed();
  if (feed.kind !== 'ok') {
    return new Response('Merchant feed is temporarily unavailable', {
      status: 503,
      headers: { 'retry-after': '3600', 'content-type': 'text/plain; charset=utf-8' },
    });
  }
  return new Response(buildMerchantFeedXml(feed.items, siteConfig), {
    headers: { 'content-type': 'application/xml; charset=utf-8' },
  });
}
