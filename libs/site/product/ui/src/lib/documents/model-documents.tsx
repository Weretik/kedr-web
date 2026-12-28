import { Button } from '@site/shared/ui';
import { DownloadIcon, FileTextIcon } from 'lucide-react';

import { documentSize } from './document-size';
import { MODEL_DOCUMENTS_ID } from './model-documents-id';
import { getProductDictionary } from '../i18n/product-dictionary';
import { ProductSection } from '../model/model-texts';

import type { Locale } from '@site/core/i18n';

export type ModelDocumentView = { id: number; title: string; sizeBytes: number; href: string };

/** «Документи» of the model page: the title opens the PDF, the button downloads it (spec 004 R-03). */
export function ModelDocuments({
  locale,
  documents,
}: {
  locale: Locale;
  documents: readonly ModelDocumentView[];
}) {
  if (documents.length === 0) return null;
  const dictionary = getProductDictionary(locale);
  return (
    <ProductSection id={MODEL_DOCUMENTS_ID} title={dictionary.documents}>
      <ul className="max-w-3xl">
        {documents.map((document) => (
          <li
            key={document.id}
            className="flex min-w-0 items-center gap-3 border-b border-border py-3.5 last:border-0"
          >
            <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand-text">
              <FileTextIcon aria-hidden className="size-5" strokeWidth={1.75} />
            </span>
            <span className="min-w-0 flex-1">
              <a
                href={document.href}
                target="_blank"
                rel="noreferrer"
                className="block text-sm font-medium [overflow-wrap:anywhere] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
              >
                {document.title}
              </a>
              <span className="mt-0.5 block text-xs text-muted-foreground">
                PDF · {documentSize(document.sizeBytes, dictionary)}
              </span>
            </span>
            <Button asChild variant="outline" className="h-11 w-11 shrink-0 px-0 sm:w-auto sm:px-4">
              <a
                href={document.href}
                download
                aria-label={`${dictionary.download}: ${document.title}`}
              >
                <DownloadIcon aria-hidden strokeWidth={1.75} />
                <span className="hidden sm:inline">{dictionary.download}</span>
              </a>
            </Button>
          </li>
        ))}
      </ul>
    </ProductSection>
  );
}
