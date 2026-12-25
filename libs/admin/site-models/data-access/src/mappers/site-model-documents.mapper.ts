import {
  siteModelDocumentFileSchema,
  siteModelDocumentsSchema,
} from '../validators/site-model-documents.schemas';

import type { SiteModelDocumentFile, SiteModelDocuments } from '@admin/site-models/model';

export const mapSiteModelDocuments = (response: unknown): SiteModelDocuments =>
  siteModelDocumentsSchema.parse(response);

export function mapSiteModelDocumentFile(response: unknown): SiteModelDocumentFile {
  const { fileId, fileName, sizeBytes } = siteModelDocumentFileSchema.parse(response);
  return { fileId, fileName, sizeBytes };
}
