import { apiClient, apiRequest } from '@admin/shared/api-client';

/**
 * The Excel file of the products (KedrStore spec catalog/015); without categories, of every product. It is a plain
 * call, not an RTK Query endpoint: a file does not belong in the store. Throws the `ApiError`.
 */
export function downloadProductExport(categoryIds: readonly number[]): Promise<Blob> {
  return apiRequest(
    apiClient.GET('/api/admin/products/export', {
      params: { query: categoryIds.length > 0 ? { categoryIds: [...categoryIds] } : {} },
      parseAs: 'blob',
    }),
    (file) => file as unknown as Blob,
  );
}
