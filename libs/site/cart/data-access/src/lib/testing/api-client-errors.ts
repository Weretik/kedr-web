/** Test double of the API client's unavailable error, without the server-only transport. */
export class SiteApiUnavailableError extends Error {
  constructor(path: string) {
    super(`Site API unavailable: ${path}`);
    this.name = 'SiteApiUnavailableError';
  }
}
