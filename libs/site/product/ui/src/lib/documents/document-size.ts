import type { ProductDictionary } from '../i18n/product-dictionary';

const KILOBYTE = 1024;
const MEGABYTE = KILOBYTE * KILOBYTE;

/** «2,4 МБ», «350 КБ»; never «0 КБ». */
export function documentSize(sizeBytes: number, dictionary: ProductDictionary): string {
  if (sizeBytes < MEGABYTE)
    return `${Math.max(1, Math.round(sizeBytes / KILOBYTE))} ${dictionary.kilobytes}`;
  const megabytes = Math.round((sizeBytes / MEGABYTE) * 10) / 10;
  return `${String(megabytes).replace('.', ',')} ${dictionary.megabytes}`;
}
