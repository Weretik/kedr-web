export type ShareOutcome = 'shared' | 'copied' | 'cancelled' | 'failed';

export interface ShareCapabilities {
  share?: (data: { url: string; title: string }) => Promise<void>;
  clipboard?: { writeText: (text: string) => Promise<void> };
}

/** The system share sheet where the browser has one (phones), otherwise the link goes to the clipboard. */
export async function shareCalculation(
  data: { url: string; title: string },
  capabilities: ShareCapabilities,
): Promise<ShareOutcome> {
  if (capabilities.share) {
    try {
      await capabilities.share(data);
      return 'shared';
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') return 'cancelled';
    }
  }
  try {
    if (!capabilities.clipboard) return 'failed';
    await capabilities.clipboard.writeText(data.url);
    return 'copied';
  } catch {
    return 'failed';
  }
}
