import 'server-only';

import { isValidProductSlug } from '@site/product/model';
import { siteApiGet } from '@site/shared/api-client';

import { mapSiteModelDocumentFile, parseModelAddress } from '../mappers/site-model.mapper';

import type { Locale } from '@site/core/i18n';
import type { SiteModelDocumentResult } from '@site/product/model';

/**
 * One document of a model with its CDN file. Not cached: a cached page may be hours old, while a replaced file is
 * already gone from the CDN, so the address is asked for at the moment of the download (spec 004 R-05).
 */
export async function requestSiteModelDocument(
  locale: Locale,
  modelSlug: string,
  documentId: number,
): Promise<SiteModelDocumentResult> {
  if (!isValidProductSlug(modelSlug)) return { kind: 'not-found' };
  const result = await siteApiGet('/api/catalog/{lang}/model/{modelSlug}', {
    path: { lang: locale, modelSlug },
  });
  if (result.kind === 'ok') {
    const document = mapSiteModelDocumentFile(result.data, documentId);
    return document
      ? { kind: 'ok', document, isClosedFromSearch: result.data.isClosedFromSearch }
      : { kind: 'not-found' };
  }
  if (result.kind !== 'not-found') return { kind: 'unavailable' };
  const address = parseModelAddress(result.body);
  return address ? { kind: 'moved', modelSlug: address.modelSlug } : { kind: 'not-found' };
}
