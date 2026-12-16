/** The key of the upload script (KedrStore spec reports/001 R-12); the key itself is never read back. */
export interface UploadKeyState {
  active: boolean;
  /** «kedr_rep_AbCd», to recognise the key. */
  prefix: string | null;
  createdAt: string | null;
  lastUsedAt: string | null;
}

/** A key just made: the only moment its whole text is known. */
export interface CreatedUploadKey {
  key: string;
  prefix: string;
  createdAt: string;
}

/** Where the script sends the file. */
export const uploadByKeyUrl = 'https://api.classkedr.com.ua/api/reports/sales/months';
