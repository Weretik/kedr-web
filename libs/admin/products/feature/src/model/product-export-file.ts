const kyivDay = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Kyiv' });

/** «kedr-tovary-2026-12-23.xlsx», by the Kyiv day. */
export const productExportFileName = (now: Date) => `kedr-tovary-${kyivDay.format(now)}.xlsx`;

/** Gives the file to the browser as an ordinary download. */
export function saveProductExport(file: Blob, fileName: string) {
  const url = URL.createObjectURL(file);
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  document.body.append(link);
  link.click();
  link.remove();
  // The browser reads the address after the click returns, so it is released a moment later.
  setTimeout(() => URL.revokeObjectURL(url), 60_000);
}
