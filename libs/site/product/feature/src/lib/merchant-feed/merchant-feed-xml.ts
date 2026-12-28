import { COMPANY } from '@site/core/config';
import { localizedPath } from '@site/core/i18n';
import { modelGroupCode, modelSelectionQuery, productPath } from '@site/product/model';
import { fallbackProductDescription } from '@site/product/seo';

import type { SiteConfig } from '@site/core/config';
import type { MerchantFeedItem } from '@site/product/model';

/** Google's limits for a title and a description. */
const TITLE_MAX_LENGTH = 150;
const DESCRIPTION_MAX_LENGTH = 5000;

// Control characters are not allowed in XML 1.0; a 1C name with one would break the whole feed.
const XML_INVALID = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFE\uFFFF]/g;

const escapeXml = (value: string) =>
  value
    .replace(XML_INVALID, '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

const oneLine = (value: string, max: number) => value.replace(/\s+/g, ' ').trim().slice(0, max);

/** The Ukrainian page that shows the product: the model with the product's axis values, so no redirect is needed. */
export function merchantItemLink(item: MerchantFeedItem, config: SiteConfig): string {
  const path =
    localizedPath('uk', productPath(item.modelSlug)) + modelSelectionQuery(item.selection);
  return new URL(path, config.siteUrl).toString();
}

function itemDescription(item: MerchantFeedItem): string {
  return oneLine(
    item.description ||
      fallbackProductDescription({
        locale: 'uk',
        name: item.title,
        categoryName: item.categoryPath[item.categoryPath.length - 1] ?? '',
        sku: item.sku,
      }),
    DESCRIPTION_MAX_LENGTH,
  );
}

function itemXml(item: MerchantFeedItem, config: SiteConfig): string {
  const fields: Array<[string, string | null]> = [
    ['g:id', item.sku],
    ['g:title', oneLine(item.title, TITLE_MAX_LENGTH)],
    ['g:description', itemDescription(item)],
    ['g:link', merchantItemLink(item, config)],
    ['g:image_link', item.photoUrl],
    ['g:availability', item.inStock ? 'in_stock' : 'out_of_stock'],
    ['g:price', `${item.price.toFixed(2)} UAH`],
    ['g:condition', 'new'],
    ['g:brand', item.brand],
    // Door hardware has no barcodes in 1C, so Google must not ask for GTIN or MPN.
    ['g:identifier_exists', 'no'],
    ['g:item_group_id', item.groupId && modelGroupCode(item.groupId)],
    ['g:product_type', item.categoryPath.length ? item.categoryPath.join(' > ') : null],
  ];
  const body = fields
    .filter((field): field is [string, string] => Boolean(field[1]))
    .map(([tag, value]) => `<${tag}>${escapeXml(value)}</${tag}>`)
    .join('');
  return `<item>${body}</item>\n`;
}

/** The Google Merchant Center feed (RSS 2.0 with the `g:` namespace) in Ukrainian prices and texts. */
export function buildMerchantFeedXml(
  items: readonly MerchantFeedItem[],
  config: SiteConfig,
): string {
  const home = new URL(localizedPath('uk', '/'), config.siteUrl).toString();
  return (
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">\n<channel>\n' +
    `<title>${escapeXml(COMPANY.name)}</title>\n<link>${escapeXml(home)}</link>\n` +
    `<description>${escapeXml(`Дверна фурнітура ${COMPANY.name}`)}</description>\n` +
    items.map((item) => itemXml(item, config)).join('') +
    '</channel>\n</rss>\n'
  );
}
