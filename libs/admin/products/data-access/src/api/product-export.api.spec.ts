import { afterEach, describe, expect, it, vi } from 'vitest';

import { downloadProductExport } from './product-export.api';

vi.mock('@admin/shared/config', async () => ({
  appConfig: (await import('@admin/shared/api-client/testing')).testApiConfig,
}));

afterEach(() => vi.unstubAllGlobals());

function stubFile(response: () => Response) {
  const urls: string[] = [];
  vi.stubGlobal(
    'fetch',
    vi.fn(async (request: Request) => {
      const url = new URL(request.url);
      urls.push(`${request.method} ${url.pathname}${url.search}`);
      return response();
    }),
  );
  return urls;
}

describe('downloadProductExport', () => {
  it('repeats the category parameter and returns the file as it is', async () => {
    const urls = stubFile(() => new Response('xlsx-bytes'));

    const file = await downloadProductExport([10, 20]);

    expect(urls).toEqual(['GET /api/admin/products/export?categoryIds=10&categoryIds=20']);
    expect(await file.text()).toBe('xlsx-bytes');
  });

  it('asks for every product without the parameter', async () => {
    const urls = stubFile(() => new Response('xlsx-bytes'));

    await downloadProductExport([]);

    expect(urls).toEqual(['GET /api/admin/products/export']);
  });

  it('throws the reason the server gives', async () => {
    stubFile(() =>
      Response.json(
        { title: 'Помилка', errors: { categoryIds: ['Категорії вже немає.'] } },
        { status: 400, headers: { 'content-type': 'application/problem+json' } },
      ),
    );

    await expect(downloadProductExport([404])).rejects.toMatchObject({ status: 400 });
  });
});
