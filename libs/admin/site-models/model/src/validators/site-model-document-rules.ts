const kilobyte = 1024;
const megabyte = kilobyte * kilobyte;

/** Limits of the Catalog backend (KedrStore spec catalog/016). */
export const siteModelDocumentType = 'application/pdf';
export const siteModelDocumentMaxBytes = 20 * megabyte;
export const siteModelDocumentTitleMaxLength = 150;
export const siteModelDocumentsMax = 10;

/** A message when the file cannot be a document, or `undefined`; the server also checks the content. */
export function siteModelDocumentFileError(file: {
  type: string;
  size: number;
}): string | undefined {
  if (file.type !== siteModelDocumentType) return 'Оберіть файл PDF.';
  if (file.size === 0) return 'Файл порожній.';
  if (file.size > siteModelDocumentMaxBytes) return 'Файл більший за 20 МБ.';
  return undefined;
}

/** «2,4 МБ», «350 КБ»; never «0 КБ». */
export function siteModelDocumentSize(sizeBytes: number): string {
  if (sizeBytes < megabyte) return `${Math.max(1, Math.round(sizeBytes / kilobyte))} КБ`;
  return `${String(Math.round((sizeBytes / megabyte) * 10) / 10).replace('.', ',')} МБ`;
}
