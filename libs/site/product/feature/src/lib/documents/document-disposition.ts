/** `inline` under the document's title; older browsers get the plain `document.pdf` (RFC 6266). */
export function documentDisposition(title: string): string {
  const name = title
    .replace(/[\p{Cc}\p{Cs}\\/:*?"<>|]/gu, ' ')
    .replace(/\s+/gu, ' ')
    .trim();
  const encoded = encodeURIComponent(`${name || 'document'}.pdf`).replace(
    /['()*]/g,
    (character) => `%${character.charCodeAt(0).toString(16).toUpperCase()}`,
  );
  return `inline; filename="document.pdf"; filename*=UTF-8''${encoded}`;
}
