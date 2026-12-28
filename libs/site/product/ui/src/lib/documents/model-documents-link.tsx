import { FileTextIcon } from 'lucide-react';

import { MODEL_DOCUMENTS_ID } from './model-documents-id';
import { getProductDictionary } from '../i18n/product-dictionary';

import type { Locale } from '@site/core/i18n';

/** «Інструкції та документи (N)» under the cart button: jumps to the documents of the page (spec 004 R-02). */
export function ModelDocumentsLink({ locale, count }: { locale: Locale; count: number }) {
  if (count === 0) return null;
  return (
    <a
      href={`#${MODEL_DOCUMENTS_ID}`}
      className="mt-2 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-brand-text underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
    >
      <FileTextIcon aria-hidden className="size-4 shrink-0" strokeWidth={1.75} />
      {getProductDictionary(locale).documentsLink} ({count})
    </a>
  );
}
