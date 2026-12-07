import 'server-only';

import {
  SiteApiUnavailableError,
  readWithoutCachingFailure,
  siteApiGet,
} from '@site/shared/api-client';
import { cacheLife, cacheTag } from 'next/cache';

import { mapMerchantFeed } from './merchant-feed.mapper';
import { PRODUCT_CACHE_TAGS } from '../cache-tags';

import type { MerchantFeedResult } from '@site/product/model';

const FEED_PATH = '/api/catalog/{lang}/merchant-feed';

/**
 * Products of the Google Merchant feed in Ukrainian (spec site/product/003), cached for hours: Google reads the feed
 * once a day. An API failure is not cached, so the next request reads the API again.
 */
export async function getMerchantFeed(): Promise<MerchantFeedResult> {
  return readWithoutCachingFailure(readMerchantFeed, { kind: 'unavailable' });
}

async function readMerchantFeed(): Promise<MerchantFeedResult> {
  'use cache';
  cacheTag(PRODUCT_CACHE_TAGS.all, PRODUCT_CACHE_TAGS.merchantFeed);
  const result = await siteApiGet(FEED_PATH, { path: { lang: 'uk' } });
  const items = result.kind === 'ok' ? mapMerchantFeed(result.data) : null;
  if (!items) throw new SiteApiUnavailableError(FEED_PATH);
  cacheLife('hours');
  return { kind: 'ok', items };
}
