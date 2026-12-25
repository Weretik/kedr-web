/** A PDF visitors download on the model page (spec admin/site-models/002). */
export interface SiteModelDocument {
  id: number;
  fileId: number;
  titleUk: string;
  /** Empty when only the Ukrainian title is written; the site then shows that one. */
  titleRu: string;
  fileName: string;
  sizeBytes: number;
  url: string;
}

/** The documents in site order; `version` goes back with the save, so an older form cannot overwrite a newer one. */
export interface SiteModelDocuments {
  version: number;
  items: SiteModelDocument[];
}

/** An uploaded PDF that no document names yet. */
export interface SiteModelDocumentFile {
  fileId: number;
  fileName: string;
  sizeBytes: number;
}

/** A line of the list to save; `id` is null for a new document. */
export interface SiteModelDocumentInput {
  id: number | null;
  fileId: number;
  titleUk: string;
  titleRu: string;
}
