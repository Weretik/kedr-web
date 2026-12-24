/** Google's limit for `item_group_id` and `productGroupID`. */
const MAX_LENGTH = 50;
const HASH_LENGTH = 8;

/** 32-bit FNV-1a: short and the same on every render, not for security. */
function hash(value: string): string {
  let result = 0x811c9dc5;
  for (let index = 0; index < value.length; index += 1) {
    result = Math.imul(result ^ value.charCodeAt(index), 0x01000193);
  }
  return (result >>> 0).toString(16).padStart(HASH_LENGTH, '0');
}

/**
 * The model's group code for Google, shared by the page markup and the Merchant feed: the slug itself while it
 * fits, otherwise its beginning plus a hash of the whole slug, so that long slugs stay distinct.
 */
export function modelGroupCode(slug: string): string {
  if (slug.length <= MAX_LENGTH) return slug;
  return `${slug.slice(0, MAX_LENGTH - HASH_LENGTH - 1)}-${hash(slug)}`;
}
