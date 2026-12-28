import 'server-only';

import { isLocale, localizedPath } from '@site/core/i18n';
import { requestSiteModelDocument } from '@site/product/data-access';
import { modelDocumentPath } from '@site/product/model';

import { documentDisposition } from './document-disposition';

const plain = (status: number, text: string, headers: Record<string, string> = {}) =>
  new Response(text, {
    status,
    headers: { 'content-type': 'text/plain; charset=utf-8', ...headers },
  });

const unavailable = () => plain(503, 'Temporarily unavailable', { 'retry-after': '60' });

/**
 * The PDF of a model at `/{locale}/product/{slug}/documents/{id}`: streamed from the CDN under the title the admin
 * wrote (spec site/product/004 R-04…R-06). The CDN is another domain, where a browser ignores the `download` name.
 */
export async function getModelDocumentResponse(
  locale: string,
  slug: string,
  id: string,
): Promise<Response> {
  if (!isLocale(locale) || !/^[1-9]\d{0,9}$/.test(id)) return plain(404, 'Not found');
  const documentId = Number(id);
  const result = await requestSiteModelDocument(locale, slug, documentId);
  if (result.kind === 'not-found') return plain(404, 'Not found');
  if (result.kind === 'unavailable') return unavailable();
  if (result.kind === 'moved')
    return new Response(null, {
      status: 308,
      headers: {
        location: localizedPath(locale, modelDocumentPath(result.modelSlug, documentId)),
      },
    });

  const file = await fetch(result.document.url, { cache: 'no-store' }).catch(() => null);
  if (!file?.ok || !file.body) {
    console.error('Model document file is unavailable', { documentId, status: file?.status });
    return unavailable();
  }
  return new Response(file.body, {
    headers: {
      'content-type': 'application/pdf',
      'content-disposition': documentDisposition(result.document.title),
      'cache-control': 'public, max-age=300',
      'x-content-type-options': 'nosniff',
      ...(result.isClosedFromSearch ? { 'x-robots-tag': 'noindex' } : {}),
    },
  });
}
