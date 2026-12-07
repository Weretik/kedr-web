import { isValidProductSlug } from '@site/product/model';

import { mapProductMedia } from '../mappers/product-media';

import type { ApiMerchantFeed } from '../contracts/product.dto';
import type { MerchantFeedItem } from '@site/product/model';

type ApiMerchantFeedItem = ApiMerchantFeed['items'][number];

const text = (value: unknown): string => (typeof value === 'string' ? value.trim() : '');

function mapSelection(value: unknown): Record<string, string> {
  if (!value || typeof value !== 'object') return {};
  return Object.fromEntries(
    Object.entries(value).filter(
      (entry): entry is [string, string] =>
        typeof entry[1] === 'string' && entry[0].length > 0 && entry[1].length > 0,
    ),
  );
}

/** One item, or `null` when it cannot make a valid feed item (no name, address, photo, or price). */
function mapItem(item: ApiMerchantFeedItem): MerchantFeedItem | null {
  const title = text(item?.title);
  const photoUrl = mapProductMedia([item?.photo], null, null)[0]?.url;
  const price = Number(item?.price);
  if (!title || !isValidProductSlug(item?.modelSlug) || !photoUrl) return null;
  if (!Number.isFinite(price) || price <= 0 || !Number.isSafeInteger(Number(item.id))) return null;
  return {
    sku: String(item.id),
    title,
    description: text(item.description),
    modelSlug: item.modelSlug,
    selection: mapSelection(item.selection),
    groupId: isValidProductSlug(item.groupId) ? item.groupId : null,
    photoUrl,
    price,
    inStock: item.inStock === true,
    categoryPath: Array.isArray(item.categoryPath)
      ? item.categoryPath.map(text).filter(Boolean)
      : [],
    brand: text(item.brand) || null,
  };
}

/** The feed items; `null` when the answer is not a feed at all. A broken item is skipped, not the whole feed. */
export function mapMerchantFeed(value: ApiMerchantFeed | undefined): MerchantFeedItem[] | null {
  if (!value || !Array.isArray(value.items)) return null;
  return value.items.map(mapItem).filter((item): item is MerchantFeedItem => item !== null);
}
